<?php
/**
 * Odczyt treści ze starej strony (rolmax.net.pl, system Kodigo): tylko pobieranie i rozbiór HTML.
 * Wynik to zwykła tablica, którą zapisuje inc/tresci.php (także jako migawka data/tresci.json).
 */
if ( ! defined( 'ABSPATH' ) ) exit;

function rx_old_base() { return untrailingslashit( apply_filters( 'rx_old_base', 'https://rolmax.net.pl' ) ); }

/** Pobiera stronę; stary serwer potrafi zrywać połączenia, stąd powtórki. */
function rx_old_get( $path ) {
	$url = rx_old_base() . '/' . ltrim( $path, '/' );
	for ( $i = 1; $i <= 6; $i++ ) {
		$r = wp_remote_get( $url, array( 'timeout' => 30, 'user-agent' => 'RolmaxSiteMigration/2.0 (+site owner migration)' ) );
		if ( ! is_wp_error( $r ) ) {
			$code = wp_remote_retrieve_response_code( $r );
			if ( $code === 200 ) return wp_remote_retrieve_body( $r );
			if ( $code === 404 ) return new WP_Error( 'rx404', '404: ' . $url );
		}
		sleep( min( $i * 2, 8 ) );
	}
	return new WP_Error( 'rx_fetch', 'Nie udało się pobrać: ' . $url );
}

/** Adres z treści starej strony (działa tam <base href="/">) → pełny adres. */
function rx_old_abs( $u ) {
	$u = trim( $u );
	if ( $u === '' || preg_match( '#^(mailto:|tel:|\#|data:|javascript:)#i', $u ) ) return $u;
	/* Błędny link ze starego menu: /pl/strony/https://… */
	if ( preg_match( '#(?:^|/)(?:pl|en|de|uk)/strony/(https?):/+(.+)$#', $u, $m ) ) return $m[1] . '://' . $m[2];
	if ( preg_match( '#^https?://#i', $u ) ) return preg_replace( '#^https?://(www\.)?rolmax\.net\.pl#i', rx_old_base(), $u );
	if ( strpos( $u, '//' ) === 0 ) return 'https:' . $u;
	return rx_old_base() . '/' . ltrim( $u, '/' );
}

function rx_old_dom( $html ) {
	$d = new DOMDocument();
	libxml_use_internal_errors( true );
	$d->loadHTML( '<?xml encoding="utf-8"?>' . $html );
	libxml_clear_errors();
	return new DOMXPath( $d );
}
function rx_xcls( $c ) { return "contains(concat(' ',normalize-space(@class),' '),' $c ')"; }
function rx_node_txt( $node ) { return $node ? trim( preg_replace( '/[\s\x{00a0}]+/u', ' ', $node->textContent ) ) : ''; }

/** Czyści HTML z edytora: zostaje struktura i treść, znikają style, klasy, puste akapity i ikonki emoji. */
function rx_old_clean( $node ) {
	$html = '';
	foreach ( $node->childNodes as $c ) $html .= $node->ownerDocument->saveHTML( $c );
	$html = preg_replace( '#<img[^>]*class="[^"]*emoji[^"]*"[^>]*>#i', '', $html );
	$html = preg_replace( array( '#<h1\b#i', '#</h1>#i' ), array( '<h2', '</h2>' ), $html );
	$allowed = array(
		'p' => array(), 'br' => array(), 'strong' => array(), 'b' => array(), 'em' => array(), 'i' => array(), 'u' => array(),
		'h2' => array(), 'h3' => array(), 'h4' => array(), 'h5' => array(), 'h6' => array(), 'ul' => array(), 'ol' => array(), 'li' => array(),
		'blockquote' => array(), 'table' => array(), 'thead' => array(), 'tbody' => array(), 'tr' => array(),
		'th' => array( 'colspan' => 1, 'rowspan' => 1 ), 'td' => array( 'colspan' => 1, 'rowspan' => 1 ),
		'a' => array( 'href' => 1 ), 'img' => array( 'src' => 1, 'alt' => 1, 'width' => 1, 'height' => 1 ),
		'iframe' => array( 'src' => 1, 'width' => 1, 'height' => 1, 'allowfullscreen' => 1, 'title' => 1 ),
		'video' => array( 'src' => 1, 'controls' => 1 ), 'source' => array( 'src' => 1, 'type' => 1 ),
	);
	$html = wp_kses( $html, $allowed, array( 'http', 'https', 'mailto', 'tel' ) );
	$html = preg_replace_callback( '#\b(src|href)="([^"]*)"#', function ( $m ) {
		return $m[1] . '="' . esc_url( rx_old_abs( html_entity_decode( $m[2] ) ) ) . '"';
	}, $html );
	for ( $i = 0; $i < 3; $i++ ) $html = preg_replace( '#<(p|h2|h3|h4|h5|h6|strong|b|em|li)>(\s|&nbsp;|\x{00a0}|<br\s*/?>)*</\1>#u', '', $html );
	return trim( preg_replace( "/\n{2,}/", "\n", $html ) );
}

/** Rozbiór jednej podstrony: tytuł, opis, data, zdjęcia z góry, treść, kafelki. */
function rx_old_parse( $html ) {
	$x = rx_old_dom( $html );
	$m = $x->query( '//main' )->item( 0 );
	if ( ! $m ) return null;
	$desc = $x->query( '//meta[@name="description"]/@content' )->item( 0 );
	$h1   = $x->query( './/h1', $m )->item( 0 );
	$date = '';
	$sub  = $x->query( './/div[' . rx_xcls( 'section-header-subtitle' ) . ']', $m )->item( 0 );
	if ( $sub && preg_match( '/(\d{2})\.(\d{2})\.(\d{4})/', $sub->textContent, $mm ) ) $date = "$mm[3]-$mm[2]-$mm[1]";

	$lead = array();
	foreach ( $x->query( './/section[' . rx_xcls( 'slider' ) . ']//img/@src', $m ) as $a ) $lead[] = rx_old_abs( $a->value );

	/* Treść w kolejności z dokumentu: bloki edytora i śródtytuły (bez kafelków i formularzy). */
	$body = '';
	$q = './/*[(self::div and ' . rx_xcls( 'tinymce' ) . ') or ((self::h2 or self::h3 or self::h4) and ' . rx_xcls( 'section-header-title' ) . ') or (self::h4 and ' . rx_xcls( 'section-header-subtitle' ) . ')]'
		. '[not(ancestor::form)][not(ancestor::section[' . rx_xcls( 'tiles' ) . '])][not(ancestor::div[' . rx_xcls( 'tinymce' ) . '])]';
	foreach ( $x->query( $q, $m ) as $n ) {
		if ( $n->nodeName === 'div' ) { $body .= rx_old_clean( $n ) . "\n"; }
		elseif ( rx_node_txt( $n ) !== '' ) { $body .= '<h2>' . esc_html( rx_node_txt( $n ) ) . "</h2>\n"; }
	}
	/* Filmy i mapy osadzone poza edytorem (bez mapy kontaktowej). */
	foreach ( $x->query( './/iframe[not(ancestor::div[' . rx_xcls( 'tinymce' ) . '])]/@src', $m ) as $a ) {
		if ( strpos( $a->value, 'youtube' ) !== false ) $body .= '<iframe src="' . esc_url( rx_old_abs( $a->value ) ) . '" title="Film" allowfullscreen="1"></iframe>';
	}

	$tiles = array();
	foreach ( $x->query( './/section[' . rx_xcls( 'tiles' ) . ']//a[' . rx_xcls( 'tiles-tile' ) . ']', $m ) as $a ) {
		$img  = $x->query( './/img[' . rx_xcls( 'lazy' ) . ']', $a )->item( 0 );
		$name = $x->query( './/*[' . rx_xcls( 'tiles-tile-inner-header-title' ) . ']', $a )->item( 0 );
		$s    = $x->query( './/*[' . rx_xcls( 'tiles-tile-inner-header-subtitle' ) . ']', $a )->item( 0 );
		$src  = $img ? ( $img->getAttribute( 'data-src' ) ?: $img->getAttribute( 'src' ) ) : '';
		$tiles[] = array( 'href' => $a->getAttribute( 'href' ), 'title' => rx_node_txt( $name ), 'sub' => rx_node_txt( $s ), 'img' => $src ? rx_old_abs( $src ) : '' );
	}
	$pages = 1;
	foreach ( $x->query( '//a/@href' ) as $a ) if ( preg_match( '/[?&]page=(\d+)/', $a->value, $mm ) ) $pages = max( $pages, (int) $mm[1] );
	$more = array();
	foreach ( $x->query( './/a[contains(@href,"pl/strony/praca/")]/@href', $m ) as $a ) $more[] = trim( $a->value, '/' );

	return array(
		'title' => rx_node_txt( $h1 ), 'desc' => $desc ? trim( preg_replace( '/[\s\x{00a0}]+/u', ' ', $desc->value ) ) : '',
		'date' => $date, 'lead' => array_values( array_unique( $lead ) ), 'body' => trim( $body ),
		'tiles' => $tiles, 'pages' => $pages, 'jobs' => array_values( array_unique( $more ) ),
	);
}

/** Lista adresów do przeniesienia: [ [typ, ścieżka, dane z kafelka] ]. */
function rx_old_discover( $log = null ) {
	$items = array(); $err = array();
	foreach ( array( 'aktualnosci' => 'news', 'galerie' => 'gallery' ) as $list => $type ) {
		$n = 1;
		for ( $p = 1; $p <= $n; $p++ ) {
			$html = rx_old_get( "pl/$list?page=$p" );
			if ( is_wp_error( $html ) ) { $err[] = $html->get_error_message(); continue; }
			$d = rx_old_parse( $html );
			$n = max( $n, $d['pages'] );
			foreach ( $d['tiles'] as $t ) {
				$path = trim( $t['href'], '/' );
				if ( preg_match( "#^pl/$list/[^/?]+$#", $path ) && ! isset( $items[ $path ] ) ) $items[ $path ] = array( $type, $path, $t );
			}
			if ( $log ) $log( "lista $list $p/$n" );
		}
	}
	foreach ( array( 'uslugi', 'uslugi/czesci', 'uslugi/serwis', 'uslugi/finansowanie', 'uslugi/likwidacja-szkod', 'uslugi/rolnictwo-precyzyjne', 'strony/o-nas', 'strony/praca', 'kontakt', 'kontakt/order', 'kontakt/support' ) as $p ) {
		$items[ "pl/$p" ] = array( 'page', "pl/$p", array() );
	}
	$html = rx_old_get( 'pl/strony/praca' );
	if ( ! is_wp_error( $html ) ) {
		foreach ( rx_old_parse( $html )['jobs'] as $p ) $items[ $p ] = array( 'page', $p, array() );
	}
	return array( array_values( $items ), $err );
}

/** Jedna pozycja do tablicy gotowej do zapisu. */
function rx_old_item( $type, $path, $tile = array() ) {
	$html = rx_old_get( $path );
	if ( is_wp_error( $html ) ) return $html;
	$d = rx_old_parse( $html );
	if ( ! $d ) return new WP_Error( 'rx_parse', 'Brak treści: ' . $path );
	$item = array(
		'type' => $type, 'path' => $path, 'slug' => basename( $path ),
		'title' => $d['title'] ?: ( $tile['title'] ?? basename( $path ) ), 'desc' => $d['desc'], 'date' => $d['date'],
		'lead' => $d['lead'], 'body' => $d['body'], 'images' => array(),
	);
	if ( $type === 'news' ) {
		if ( ! $item['date'] && preg_match( '/(\d{2})\.(\d{2})\.(\d{4})/', $tile['sub'] ?? '', $m ) ) $item['date'] = "$m[3]-$m[2]-$m[1]";
		if ( ! $item['lead'] && ! empty( $tile['img'] ) ) $item['lead'] = array( $tile['img'] );
	}
	if ( $type === 'gallery' ) {
		foreach ( $d['tiles'] as $t ) {
			$u = rx_old_abs( $t['href'] );
			if ( preg_match( '#/images/galleries/#', $u ) ) $item['images'][] = $u;
		}
		$item['images'] = array_values( array_unique( $item['images'] ) );
		$item['cover']  = $tile['img'] ?? ( $item['images'][0] ?? '' );
	}
	return $item;
}
