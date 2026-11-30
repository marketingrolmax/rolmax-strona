<?php
/** Fragmenty HTML kart maszyn — ten sam markup co w SPA (docs/index.html), renderowany po stronie serwera. */
if ( ! defined( 'ABSPATH' ) ) exit;

function rx_badge( $it ) { return ! empty( $it['new'] ) ? '<em class="badge">' . esc_html( $it['new'] ) . '</em>' : ''; }
function rx_ph( $it ) { return ! empty( $it['photo'] ) ? ' class="ph"' : ''; }

/** „KOSIARKI CZOŁOWE” → „Kosiarki czołowe” (jak cap() w SPA). */
function rx_cap( $t ) { return mb_substr( $t, 0, 1 ) . mb_strtolower( mb_substr( $t, 1 ) ); }

function rx_pcard( $it, $sub = true, $delay = null ) {
	$small = '';
	if ( $sub ) {
		$t = ( ! empty( $it['new'] ) || ! empty( $it['own'] ) ) ? $it['t'] : rx_cap( (string) $it['t'] );
		$small = '<small>' . esc_html( ( ! empty( $it['pw'] ) ? $it['pw'] . ' · ' : '' ) . $t ) . '</small>';
	}
	return sprintf( '<a class="pcard%s" %shref="%s">%s<img loading="lazy"%s src="%s" alt="New Holland %s"><b>%s</b>%s</a>',
		$sub ? ' reveal' : '', $delay !== null ? 'style="transition-delay:' . (int) $delay . 'ms" ' : '',
		esc_url( $it['u'] ), rx_badge( $it ), rx_ph( $it ), esc_url( $it['img'] ), esc_attr( $it['n'] ), esc_html( $it['n'] ), $small );
}

function rx_crumbs( $items ) {
	$out = array();
	foreach ( $items as $i ) $out[] = isset( $i[1] ) ? '<a href="' . esc_url( $i[1] ) . '">' . esc_html( $i[0] ) . '</a>' : esc_html( $i[0] );
	return '<nav class="crumbs" aria-label="Ścieżka">' . implode( '<i>/</i>', $out ) . '</nav>';
}

/** Obraz z biblioteki New Holland ('id:v') → adres CDN (jak NHI() w SPA). */
function rx_nhi( $ref, $sz = 500 ) {
	if ( ! $ref ) return '';
	$p = explode( ':', $ref );
	return isset( $p[1] ) ? 'https://cnhi-p-001-delivery.sitecorecontenthub.cloud/api/public/content/' . $p[0] . '?v=' . $p[1] . '&t=size' . $sz : $ref;
}

function rx_plm( $n ) { return $n === 1 ? 'model' : ( ( $n % 10 >= 2 && $n % 10 <= 4 && ( $n % 100 < 12 || $n % 100 > 14 ) ) ? 'modele' : 'modeli' ); }

/**
 * Dane techniczne New Holland w wersji statycznej (dla Google i bez JS).
 * Skrypt mountNhx() zamienia ten blok na interaktywne zakładki.
 */
function rx_nhx_static( $d, $name ) {
	$h = '';
	$M = $d['models'] ?? array();
	if ( $M ) {
		$h .= '<section class="nhx-sec" id="nhModels"><div class="wrap"><div class="nhx-head"><div><div class="eyebrow">Modele</div><h2 class="display chrome nhx-h">Przegląd dostępnych modeli</h2></div><span class="nhx-count">' . count( $M ) . ' ' . rx_plm( count( $M ) ) . '</span></div><div class="nhx-models">';
		foreach ( $M as $m ) {
			$h .= '<div class="nhx-model"><div class="nhx-mimg">' . ( ! empty( $m['img'] ) ? '<img loading="lazy" src="' . esc_url( rx_nhi( $m['img'] ) ) . '" alt="New Holland ' . esc_attr( $m['t'] ) . '">' : '' ) . '</div><b class="chrome">' . esc_html( $m['t'] ) . '</b><dl>';
			foreach ( array_slice( $m['ss'] ?? array(), 0, 4 ) as $kv ) $h .= '<div><dt>' . esc_html( $kv[0] ) . '</dt><dd>' . esc_html( $kv[1] ) . '</dd></div>';
			$h .= '</dl></div>';
		}
		$h .= '</div></div></section>';
	}
	$S = $d['spec'] ?? null;
	if ( $S && ! empty( $S['g'] ) ) {
		$h .= '<section class="nhx-sec" id="nhSpec"><div class="wrap"><div class="nhx-head"><div><div class="eyebrow">Dane techniczne</div><h2 class="display chrome nhx-h">Specyfikacje ' . esc_html( $name ) . '</h2></div></div>';
		foreach ( $S['g'] as $gi => $g ) {
			$h .= '<details class="nhx-grp"' . ( $gi ? '' : ' open' ) . '><summary class="nhx-gh"><span>' . esc_html( rtrim( $g[0], '*' ) ) . '</span></summary><table class="nhx-tbl"><thead><tr><th></th>';
			foreach ( $S['cols'] as $c ) $h .= '<th scope="col">' . esc_html( $c ) . '</th>';
			$h .= '</tr></thead><tbody>';
			foreach ( $g[1] as $r ) {
				$h .= '<tr><th scope="row">' . esc_html( $r[0] ) . '</th>';
				for ( $i = 1; $i <= count( $S['cols'] ); $i++ ) $h .= '<td>' . esc_html( ( $r[ $i ] ?? '' ) !== '' ? $r[ $i ] : '—' ) . '</td>';
				$h .= '</tr>';
			}
			$h .= '</tbody></table></details>';
		}
		$h .= '</div></section>';
	}
	$B = array_filter( $d['br'] ?? array(), function ( $b ) { return ! empty( $b[1] ); } );
	if ( $B ) {
		$h .= '<section class="nhx-sec" id="nhBr"><div class="wrap"><div class="nhx-brs">';
		foreach ( $B as $b ) $h .= '<a class="nhx-br chrome-frame" href="' . esc_url( $b[1] ) . '" target="_blank" rel="noopener"><span>' . esc_html( $b[0] ) . '</span></a>';
		$h .= '</div></div></section>';
	}
	return $h;
}
