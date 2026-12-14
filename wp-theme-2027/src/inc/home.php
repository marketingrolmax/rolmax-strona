<?php
/**
 * Strona główna pod /pl — jak na starej stronie (adres z historią w Google).
 * "/" → 301 na /pl. Wirtualne linki WordPressa do strony głównej prowadzą od razu na /pl.
 */
if ( ! defined( 'ABSPATH' ) ) exit;

function rx_home() { return home_url( '/pl' ); }

add_filter( 'page_link', function ( $link, $id ) {
	return (int) $id === (int) get_option( 'page_on_front' ) ? rx_home() : $link;
}, 20, 2 );

/* WordPress sam cofałby /pl na "/" (stronę główną) — wyłączamy to przekierowanie. */
add_filter( 'redirect_canonical', function ( $to ) { return is_front_page() ? false : $to; } );

add_action( 'template_redirect', function () {
	if ( ! is_front_page() || get_option( 'show_on_front' ) !== 'page' ) return;
	$path = (string) wp_parse_url( $_SERVER['REQUEST_URI'] ?? '', PHP_URL_PATH );
	$base = (string) wp_parse_url( home_url( '/' ), PHP_URL_PATH );
	$rel  = substr( $path, strlen( $base ) );
	if ( $rel === 'pl' ) return;
	if ( array_diff( array_keys( $_GET ), array( 'utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'gclid', 'fbclid', 'gad_source', 'x' ) ) ) return; // podgląd, Elementor itp.
	$q = (string) wp_parse_url( $_SERVER['REQUEST_URI'] ?? '', PHP_URL_QUERY );
	wp_safe_redirect( rx_home() . ( $q ? '?' . $q : '' ), 301, 'Rolmax' );
	exit;
}, 1 );
