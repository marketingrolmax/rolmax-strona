<?php
/**
 * Linki z projektu (#usluga-…, #kontakt, #galeria…) → prawdziwe adresy, żeby Google widział je w HTML.
 * Podstrony, które nie mają jeszcze własnych adresów (blog, promocje, używane, CNH), zostają z #.
 */
if ( ! defined( 'ABSPATH' ) ) exit;

/** Mapa kotwica → adres; używa jej PHP i JavaScript. */
function rx_url_map() {
	static $m = null;
	if ( $m !== null ) return $m;
	$m = array(
		'home' => rx_home(), 'oferta' => rx_mb_url(), 'kontakt' => home_url( '/pl/kontakt' ), 'oddzialy' => home_url( '/pl/kontakt' ),
		'aktualnosci' => home_url( '/pl/aktualnosci' ), 'galeria' => home_url( '/pl/galerie' ),
	);
	foreach ( array( 'serwis', 'czesci', 'finansowanie', 'likwidacja-szkod', 'rolnictwo-precyzyjne' ) as $s ) $m[ 'usluga-' . $s ] = home_url( '/pl/uslugi/' . $s );
	foreach ( (array) rx_machines_rx() as $c ) {
		$m[ 'oferta-' . $c['s'] ] = $c['u'] ?? rx_mb_url( $c['s'] );
		foreach ( $c['items'] as $it ) if ( ! empty( $it['u'] ) ) $m[ 'maszyna-' . $it['s'] ] = $it['u'];
	}
	return $m;
}
function rx_real( $href ) {
	if ( strpos( $href, '#' ) !== 0 ) return $href;
	$m = rx_url_map();
	return $m[ substr( $href, 1 ) ] ?? ( is_front_page() ? $href : rx_home() . $href );
}
function rx_links( $html ) {
	return preg_replace_callback( '/href="#([a-z0-9-]+)"/', function ( $x ) {
		if ( $x[1] === 'top' ) return $x[0];
		$m = rx_url_map();
		return isset( $m[ $x[1] ] ) ? 'href="' . esc_url( $m[ $x[1] ] ) . '"' : $x[0];
	}, $html );
}
/** Gotowy widok z projektu (serwis, części, kontakt) wstawiony po stronie serwera. */
function rx_view( $name ) {
	$f = get_template_directory() . "/widoki/$name.html";
	if ( ! file_exists( $f ) ) return false;
	$h = file_get_contents( $f );
	$h = preg_replace( '#\b(src|href|srcset|poster)="assets/#', '$1="' . RX_URI . '/assets/', $h );
	echo '<div data-rx-view="' . esc_attr( $name ) . '">' . rx_links( $h ) . '</div>';
	return true;
}
