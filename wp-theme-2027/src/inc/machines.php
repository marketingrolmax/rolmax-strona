<?php
/**
 * Maszyny pod prawdziwymi adresami (etap 2).
 *
 * - typ wpisu „maszyna” + taksonomia „kategoria_maszyn” (edycja w kokpicie: Maszyny),
 * - adresy 1:1 ze starej strony: /pl/maszyny, /pl/maszyny/{kategoria}, /pl/maszyny/{kategoria}/{model},
 * - import z data/machines.json (generowany z docs/data.js przez build_wp.py),
 * - dane dla JS (window.RX) budowane z bazy, więc menu i kafelki pokazują to, co jest w kokpicie,
 * - 301 dla modeli wycofanych przez New Holland.
 */
if ( ! defined( 'ABSPATH' ) ) exit;

/** Początek adresu. Jeśli Polylang sam dodaje /pl/, zmień filtrem na 'maszyny'. */
function rx_mb() {
	return trim( apply_filters( 'rx_machines_base', 'pl/maszyny' ), '/' );
}
function rx_mb_url( $path = '' ) {
	$p = rx_mb() . ( $path !== '' ? '/' . trim( $path, '/' ) : '' );
	return home_url( user_trailingslashit( '/' . $p ) );
}

add_action( 'init', function () {
	register_post_type( 'maszyna', array(
		'labels'       => array(
			'name' => 'Maszyny', 'singular_name' => 'Maszyna', 'add_new' => 'Dodaj maszynę', 'add_new_item' => 'Dodaj maszynę',
			'edit_item' => 'Edytuj maszynę', 'all_items' => 'Wszystkie maszyny', 'search_items' => 'Szukaj maszyn', 'menu_name' => 'Maszyny',
		),
		'public'       => true,
		'has_archive'  => true,
		'rewrite'      => false,
		'query_var'    => 'maszyna',
		'show_in_rest' => true,
		'menu_icon'    => 'dashicons-car',
		'menu_position'=> 5,
		'supports'     => array( 'title', 'editor', 'excerpt', 'thumbnail', 'page-attributes', 'custom-fields' ),
	) );
	register_taxonomy( 'kategoria_maszyn', 'maszyna', array(
		'labels'            => array( 'name' => 'Kategorie maszyn', 'singular_name' => 'Kategoria maszyn', 'menu_name' => 'Kategorie' ),
		'hierarchical'      => true,
		'public'            => true,
		'rewrite'           => false,
		'query_var'         => 'kategoria_maszyn',
		'show_in_rest'      => true,
		'show_admin_column' => true,
	) );
	foreach ( array( 'rx_new', 'rx_pw', 'rx_img', 'rx_br', 'rx_man' ) as $k ) {
		register_post_meta( 'maszyna', $k, array( 'type' => 'string', 'single' => true, 'show_in_rest' => true ) );
	}
	foreach ( array( 'rx_photo', 'rx_ask', 'rx_unique' ) as $k ) {
		register_post_meta( 'maszyna', $k, array( 'type' => 'integer', 'single' => true, 'show_in_rest' => true ) );
	}

	$b = preg_quote( rx_mb(), '#' );
	add_rewrite_rule( "^{$b}/?$", 'index.php?post_type=maszyna', 'top' );
	add_rewrite_rule( "^{$b}/page/([0-9]+)/?$", 'index.php?post_type=maszyna&paged=$matches[1]', 'top' );
	add_rewrite_rule( "^{$b}/([^/]+)/?$", 'index.php?kategoria_maszyn=$matches[1]', 'top' );
	add_rewrite_rule( "^{$b}/([^/]+)/([^/]+)/?$", 'index.php?maszyna=$matches[2]&rx_kat=$matches[1]', 'top' );

	if ( get_option( 'rx_flush' ) ) { delete_option( 'rx_flush' ); flush_rewrite_rules( false ); }
} );

add_filter( 'query_vars', function ( $v ) { $v[] = 'rx_kat'; return $v; } );

/** Kategoria główna maszyny (pierwsza wg kolejności). */
function rx_machine_term( $post ) {
	$terms = get_the_terms( $post, 'kategoria_maszyn' );
	if ( ! $terms || is_wp_error( $terms ) ) return null;
	usort( $terms, function ( $a, $b ) { return rx_term_order( $a ) <=> rx_term_order( $b ); } );
	return $terms[0];
}
function rx_term_order( $t ) { return (int) get_term_meta( $t->term_id, 'rx_order', true ); }

add_filter( 'post_type_link', function ( $link, $post ) {
	if ( $post->post_type !== 'maszyna' || ! $post->post_name ) return $link;
	$t = rx_machine_term( $post );
	return rx_mb_url( ( $t ? $t->slug . '/' : '' ) . $post->post_name );
}, 10, 2 );
add_filter( 'term_link', function ( $link, $term, $tax ) {
	return $tax === 'kategoria_maszyn' ? rx_mb_url( $term->slug ) : $link;
}, 10, 3 );
add_filter( 'post_type_archive_link', function ( $link, $pt ) {
	return $pt === 'maszyna' ? rx_mb_url() : $link;
}, 10, 2 );

/* Archiwum i kategorie: wszystkie maszyny na jednej stronie, w kolejności z kokpitu. */
add_action( 'pre_get_posts', function ( $q ) {
	if ( is_admin() || ! $q->is_main_query() ) return;
	if ( $q->is_post_type_archive( 'maszyna' ) || $q->is_tax( 'kategoria_maszyn' ) ) {
		$q->set( 'posts_per_page', -1 );
		$q->set( 'orderby', array( 'menu_order' => 'ASC', 'title' => 'ASC' ) );
	}
} );

/** Modele wycofane przez New Holland → następca (301). Klucz i wartość: {kategoria}/{model}. */
function rx_retired() {
	return apply_filters( 'rx_retired_machines', array(
		'traktory/t7-heavy-duty-stage-v'                          => 'traktory/t7-heavy-duty-z-plm-intelligence',
		'traktory/t7-heavy-duty'                                  => 'traktory/t7-heavy-duty-z-plm-intelligence',
		'traktory/t6-electro-command-dynamic-command-auto-command' => 'traktory/t6-electro-dynamic-auto-command-stage-v',
		'maszyny-budowlane/miniladowarki-burtowe-kolowe-i-gasienicowe-serii-200' => 'maszyny-budowlane/miniladowarki-burtowe-kolowe-i-gasienicowe-serii-300',
		'kombajny-zbozowe/cr-revelation-stage-v'                  => 'kombajny-zbozowe/seria-cr',
	) );
}

add_action( 'template_redirect', function () {
	/* Maszyna pod złą kategorią w adresie → adres kanoniczny. */
	if ( is_singular( 'maszyna' ) ) {
		$kat = get_query_var( 'rx_kat' );
		$t   = rx_machine_term( get_queried_object() );
		if ( $kat && $t && $kat !== $t->slug ) { wp_safe_redirect( get_permalink(), 301 ); exit; }
		return;
	}
	if ( ! is_404() ) return;
	$path = trim( (string) wp_parse_url( $_SERVER['REQUEST_URI'] ?? '', PHP_URL_PATH ), '/' );
	$base = rx_mb() . '/';
	if ( strpos( $path, $base ) !== 0 ) return;
	$rest = substr( $path, strlen( $base ) );
	$map  = rx_retired();
	if ( isset( $map[ $rest ] ) ) { wp_safe_redirect( rx_mb_url( $map[ $rest ] ), 301 ); exit; }
	/* Model istnieje, ale w innej kategorii. */
	$parts = explode( '/', $rest );
	if ( count( $parts ) === 2 ) {
		$p = get_page_by_path( $parts[1], OBJECT, 'maszyna' );
		if ( $p && $p->post_status === 'publish' ) { wp_safe_redirect( get_permalink( $p ), 301 ); exit; }
	}
} );

/* ---------- Dane maszyny ---------- */

/** Ścieżka w motywie ('assets/…') albo pełny adres → pełny adres. */
function rx_asset_url( $p ) {
	if ( ! $p ) return '';
	return preg_match( '#^(https?:)?//#', $p ) ? $p : RX_URI . '/' . ltrim( $p, '/' );
}

function rx_machine_specs( $slug ) {
	static $cache = array();
	if ( array_key_exists( $slug, $cache ) ) return $cache[ $slug ];
	$f = get_template_directory() . '/assets/specs/' . sanitize_file_name( $slug ) . '.json';
	$cache[ $slug ] = is_readable( $f ) ? json_decode( file_get_contents( $f ), true ) : null;
	return $cache[ $slug ];
}

function rx_txt( $html ) {
	return trim( preg_replace( '/\s+/u', ' ', wp_strip_all_tags( (string) $html ) ) );
}

/** Opis do karty i meta description: własny tekst Rolmax albo skrót opisu New Holland (jak w SPA). */
function rx_machine_desc( $post, $max = 340 ) {
	$ex = trim( $post->post_excerpt );
	if ( $ex && ( get_post_meta( $post->ID, 'rx_unique', true ) || ! preg_match( '/^[A-ZĄĆĘŁŃÓŚŹŻ0-9™®&\-–.,:!?%\/ ]{12,}/u', $ex ) ) ) return $ex;
	$d   = rx_machine_specs( $post->post_name );
	$src = $d ? rx_txt( $d['hero']['d'] ?? ( $d['ov'][0]['d'] ?? '' ) ) : '';
	if ( mb_strlen( $src ) <= 60 ) $src = $ex;
	$src = preg_replace( '/^[A-ZĄĆĘŁŃÓŚŹŻ0-9™®&\-–.,:!?%\/ ]{6,}?\s(?=[A-ZĄĆĘŁŃÓŚŹŻ][a-ząćęłńóśźż])/u', '', $src );
	$t = mb_substr( $src, 0, $max );
	$k = max( mb_strrpos( $t, '. ' ) ?: 0, mb_strrpos( $t, '! ' ) ?: 0 );
	return $k > 120 ? mb_substr( $t, 0, $k + 1 ) : ( mb_strlen( $src ) > $max ? preg_replace( '/\s+\S*$/u', '', $t ) . '…' : $t );
}

/** Element w formacie window.RX (jak docs/data.js). */
function rx_machine_item( $post ) {
	$m   = function ( $k ) use ( $post ) { return get_post_meta( $post->ID, $k, true ); };
	$img = has_post_thumbnail( $post ) ? get_the_post_thumbnail_url( $post, 'large' ) : rx_asset_url( $m( 'rx_img' ) ?: 'assets/img/p_' . $post->post_name . '.webp' );
	$it  = array( 'n' => get_the_title( $post ), 's' => $post->post_name, 't' => $post->post_excerpt, 'img' => $img, 'u' => get_permalink( $post ) );
	foreach ( array( 'new' => 'rx_new', 'pw' => 'rx_pw', 'br' => 'rx_br', 'man' => 'rx_man' ) as $k => $mk ) { if ( $v = $m( $mk ) ) $it[ $k ] = $v; }
	if ( $m( 'rx_photo' ) || has_post_thumbnail( $post ) ) $it['photo'] = 1;
	if ( $m( 'rx_ask' ) ) $it['ask'] = 1;
	if ( $m( 'rx_unique' ) && empty( $it['new'] ) ) $it['own'] = 1;
	return $it;
}

function rx_machine_cats() {
	$terms = get_terms( array( 'taxonomy' => 'kategoria_maszyn', 'hide_empty' => false ) );
	if ( is_wp_error( $terms ) ) return array();
	usort( $terms, function ( $a, $b ) { return rx_term_order( $a ) <=> rx_term_order( $b ); } );
	return $terms;
}

/** Cała oferta dla JS (window.RX), z pamięci podręcznej. */
function rx_machines_rx() {
	$rx = get_transient( 'rx_rx_data' );
	if ( is_array( $rx ) ) return $rx;
	$rx = array();
	foreach ( rx_machine_cats() as $t ) {
		$posts = get_posts( array( 'post_type' => 'maszyna', 'numberposts' => -1, 'orderby' => array( 'menu_order' => 'ASC', 'title' => 'ASC' ),
			'tax_query' => array( array( 'taxonomy' => 'kategoria_maszyn', 'terms' => $t->term_id, 'include_children' => false ) ) ) );
		$items = array();
		foreach ( $posts as $p ) { $tm = rx_machine_term( $p ); if ( $tm && $tm->term_id === $t->term_id ) $items[] = rx_machine_item( $p ); }
		$rx[] = array( 'c' => $t->name, 's' => $t->slug, 'u' => get_term_link( $t ), 'items' => $items );
	}
	set_transient( 'rx_rx_data', $rx, DAY_IN_SECONDS );
	return $rx;
}
function rx_machines_flush() { delete_transient( 'rx_rx_data' ); }
add_action( 'save_post_maszyna', 'rx_machines_flush' );
add_action( 'deleted_post', 'rx_machines_flush' );
add_action( 'trashed_post', 'rx_machines_flush' );
add_action( 'set_object_terms', 'rx_machines_flush' );
foreach ( array( 'created', 'edited', 'delete' ) as $a ) add_action( "{$a}_kategoria_maszyn", 'rx_machines_flush' );

/* ---------- Import ---------- */

/**
 * Import maszyn i kategorii z data/machines.json motywu.
 * Bez $update: dodaje tylko brakujące (nie nadpisuje zmian z kokpitu). Z $update: nadpisuje dane z pliku.
 */
function rx_import_machines( $update = false ) {
	$f = get_template_directory() . '/data/machines.json';
	if ( ! is_readable( $f ) ) return new WP_Error( 'rx', 'Brak pliku data/machines.json w motywie.' );
	$data = json_decode( file_get_contents( $f ), true );
	$n = array( 'new' => 0, 'upd' => 0, 'skip' => 0 );
	foreach ( $data as $ci => $c ) {
		$term = get_term_by( 'slug', $c['s'], 'kategoria_maszyn' );
		if ( ! $term ) {
			$r = wp_insert_term( $c['c'], 'kategoria_maszyn', array( 'slug' => $c['s'] ) );
			if ( is_wp_error( $r ) ) continue;
			$term = get_term( $r['term_id'] );
		} elseif ( $update && $term->name !== $c['c'] ) {
			wp_update_term( $term->term_id, 'kategoria_maszyn', array( 'name' => $c['c'] ) ); /* zmiana nazwy, adres (slug) bez zmian */
		}
		if ( $update || get_term_meta( $term->term_id, 'rx_order', true ) === '' ) update_term_meta( $term->term_id, 'rx_order', $ci );
		foreach ( $c['items'] as $ii => $it ) {
			$p = get_page_by_path( $it['s'], OBJECT, 'maszyna' );
			if ( $p && ! $update ) { $n['skip']++; continue; }
			$arr = array(
				'post_type' => 'maszyna', 'post_status' => 'publish', 'post_title' => $it['n'], 'post_name' => $it['s'],
				'post_excerpt' => $it['t'] ?? '', 'menu_order' => $ii,
			);
			if ( $p ) { $arr['ID'] = $p->ID; $id = wp_update_post( wp_slash( $arr ) ); $n['upd']++; }
			else { $arr['post_content'] = ''; $id = wp_insert_post( wp_slash( $arr ) ); $n['new']++; }
			if ( ! $id || is_wp_error( $id ) ) continue;
			wp_set_object_terms( $id, (int) $term->term_id, 'kategoria_maszyn' );
			update_post_meta( $id, 'rx_new', $it['new'] ?? '' );
			update_post_meta( $id, 'rx_pw', $it['pw'] ?? '' );
			update_post_meta( $id, 'rx_img', $it['img'] ?? '' );
			update_post_meta( $id, 'rx_br', $it['br'] ?? '' );
			update_post_meta( $id, 'rx_man', $it['man'] ?? '' );
			update_post_meta( $id, 'rx_photo', empty( $it['photo'] ) ? 0 : 1 );
			update_post_meta( $id, 'rx_ask', empty( $it['ask'] ) ? 0 : 1 );
			update_post_meta( $id, 'rx_unique', ( empty( $it['new'] ) && empty( $it['own'] ) ) ? 0 : 1 );
		}
	}
	rx_machines_flush();
	update_option( 'rx_flush', 1 );
	return $n;
}

add_action( 'after_switch_theme', function () {
	if ( ! get_posts( array( 'post_type' => 'maszyna', 'numberposts' => 1, 'post_status' => 'any', 'fields' => 'ids' ) ) ) rx_import_machines();
	update_option( 'rx_flush', 1 );
} );

add_action( 'admin_post_rx_import', function () {
	if ( ! current_user_can( 'manage_options' ) || ! check_admin_referer( 'rx_import' ) ) wp_die( 'Brak uprawnień.' );
	$r = rx_import_machines( ! empty( $_POST['rx_update'] ) );
	$q = is_wp_error( $r ) ? array( 'rx_err' => 1 ) : array( 'rx_imp' => $r['new'] . '-' . $r['upd'] . '-' . $r['skip'] );
	wp_safe_redirect( add_query_arg( $q, admin_url( 'themes.php?page=rolmax' ) ) );
	exit;
} );

if ( defined( 'WP_CLI' ) && WP_CLI ) {
	WP_CLI::add_command( 'rolmax maszyny', function ( $args, $assoc ) {
		$r = rx_import_machines( ! empty( $assoc['update'] ) );
		if ( is_wp_error( $r ) ) WP_CLI::error( $r->get_error_message() );
		flush_rewrite_rules( false );
		WP_CLI::success( sprintf( 'Nowe: %d, zaktualizowane: %d, pominięte: %d', $r['new'], $r['upd'], $r['skip'] ) );
	}, array( 'shortdesc' => 'Import maszyn z data/machines.json (--update nadpisuje dane z kokpitu).' ) );
}
