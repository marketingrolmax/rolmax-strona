<?php
/**
 * Przekierowania 301 ze starej strony (Kodigo) i porządek SEO.
 * Działa tylko, gdy WordPress zwraca 404 — istniejące strony zawsze mają pierwszeństwo.
 * Te same reguły są w seo/nginx-redirects.conf i seo/redirection-wordpress.csv (na wypadek przekierowań po stronie serwera).
 *
 * 1. /en, /de, /uk → /pl (stare wersje językowe miały polską treść = duplikaty).
 * 2. /pl/galeria/… → /pl/galerie/… (martwe linki starej strony).
 * 3. Stare galerie spoza rx_kept_galleries() → /pl/galerie (lista galerii).
 * 4. /pl/strony/https://… → pełny adres zewnętrzny (błędny link w menu starej strony).
 */
if ( ! defined( 'ABSPATH' ) ) exit;

/** Galerie, które przenosimy na nową stronę (slugi). Pozostałe stare galerie → 301 na listę galerii. */
function rx_kept_galleries() {
	return apply_filters( 'rx_kept_galleries', array(
		'agropark-lublin-2023',
		'dni-otwarte-rolmax-2019',
		'dni-otwarte-rudnik-2023',
		'jagodowe-trendy-2019',
		'pokazy-polowe-widnik-2024',
		'rolmax-na-best-berries-2018',
		'sitno-2022',
		'sitno-2023',
		'targi-agro-park-2019',
		'targi-agrotech-2019',
		'targi-rolnicze-agro-park-2024',
	) );
}

/** Stara ścieżka (bez „/” na początku i końcu) → nowy adres albo null. */
function rx_legacy_target( $path ) {
	$path = trim( $path, '/' );
	if ( $path === '' ) return null;

	/* 4. Błędny link w menu: /xx/strony/https://… (adres zewnętrzny). */
	if ( preg_match( '#^(?:pl|en|de|uk)/strony/(https?):/+(.+)$#', $path, $m ) ) {
		return $m[1] . '://' . $m[2];
	}

	$changed = false;

	/* 1. Wersje językowe → polska. */
	if ( preg_match( '#^(en|de|uk)(/.*)?$#', $path, $m ) ) {
		$path    = 'pl' . ( $m[2] ?? '' );
		$changed = true;
	}

	/* 2. /pl/galeria/… → /pl/galerie/… */
	if ( preg_match( '#^pl/galeria(/.*)?$#', $path, $m ) ) {
		$path    = 'pl/galerie' . ( $m[1] ?? '' );
		$changed = true;
	}

	/* 3. Stara galeria spoza listy → lista galerii. */
	if ( preg_match( '#^pl/galerie/([^/]+)$#', $path, $m ) && ! in_array( $m[1], rx_kept_galleries(), true ) ) {
		$path    = 'pl/galerie';
		$changed = true;
	}

	/* Wycofany model maszyny → następca (od razu, bez drugiego przekierowania). */
	if ( function_exists( 'rx_mb' ) && strpos( $path, rx_mb() . '/' ) === 0 ) {
		$rest = substr( $path, strlen( rx_mb() ) + 1 );
		$map  = rx_retired();
		if ( isset( $map[ $rest ] ) ) return rx_mb_url( $map[ $rest ] );
	}

	return $changed ? home_url( '/' . $path ) : null;
}

/* Priorytet 5: przed regułami maszyn (10), żeby stare adresy /en/maszyny/… szły od razu do celu. */
add_action( 'template_redirect', function () {
	if ( ! is_404() ) return;
	$path   = (string) wp_parse_url( $_SERVER['REQUEST_URI'] ?? '', PHP_URL_PATH );
	$target = rx_legacy_target( $path );
	if ( ! $target ) return;
	$query = (string) wp_parse_url( $_SERVER['REQUEST_URI'] ?? '', PHP_URL_QUERY );
	if ( $query && strpos( $target, rx_host_prefix() ) === 0 ) $target .= '?' . $query;
	wp_redirect( $target, 301, 'Rolmax' ); // wp_redirect, bo cel bywa zewnętrzny (pkt 4).
	exit;
}, 5 );

function rx_host_prefix() { return untrailingslashit( home_url() ); }

/* robots.txt (wirtualny, gdy nie ma pliku na serwerze): bez wyszukiwarki wewnętrznej, z sitemapą. */
add_filter( 'robots_txt', function ( $out, $public ) {
	if ( ! $public ) return $out; // „Proś wyszukiwarki o nieindeksowanie” (staging) – zostawiamy blokadę WP.
	if ( strpos( $out, '/*?s=' ) === false ) $out .= "Disallow: /*?s=\nDisallow: /search/\n";
	if ( stripos( $out, 'Sitemap:' ) === false ) {
		$out .= "\nSitemap: " . ( rx_seo_plugin() && defined( 'WPSEO_VERSION' ) ? home_url( '/sitemap_index.xml' ) : home_url( '/wp-sitemap.xml' ) ) . "\n";
	}
	return $out;
}, 20, 2 );

/* Wyniki wyszukiwarki wewnętrznej i strony 404 – noindex (nie zaśmiecają indeksu Google). */
add_filter( 'wp_robots', function ( $r ) {
	if ( is_search() || is_404() ) { $r['noindex'] = true; $r['follow'] = true; }
	return $r;
} );
