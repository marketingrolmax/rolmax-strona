<?php
/**
 * Treści przeniesione ze starej strony, pod tymi samymi adresami:
 *   /pl/aktualnosci[/slug]  – typ wpisu rx_news
 *   /pl/galerie[/slug]      – typ wpisu rx_gal
 *   /pl/uslugi/…, /pl/strony/…, /pl/kontakt/…  – zwykłe strony WordPressa (podstrony strony głównej "pl")
 * Import: migawka data/tresci.json albo świeży odczyt starej strony (inc/tresci-parser.php).
 */
if ( ! defined( 'ABSPATH' ) ) exit;

require_once __DIR__ . '/tresci-parser.php';

add_action( 'init', function () {
	foreach ( array(
		'rx_news' => array( 'pl/aktualnosci', 'Aktualności', 'Aktualność', 'dashicons-megaphone' ),
		'rx_gal'  => array( 'pl/galerie', 'Galerie', 'Galeria', 'dashicons-format-gallery' ),
	) as $type => $c ) {
		register_post_type( $type, array(
			'labels' => array( 'name' => $c[1], 'singular_name' => $c[2], 'add_new_item' => 'Dodaj: ' . $c[2], 'edit_item' => 'Edytuj: ' . $c[2] ),
			'public' => true, 'has_archive' => true, 'rewrite' => false, 'query_var' => $type, 'show_in_rest' => true,
			'menu_icon' => $c[3], 'menu_position' => 6, 'supports' => array( 'title', 'editor', 'excerpt', 'thumbnail', 'custom-fields' ),
		) );
		add_rewrite_rule( "^{$c[0]}/?$", "index.php?post_type=$type", 'top' );
		add_rewrite_rule( "^{$c[0]}/([^/]+)/?$", "index.php?$type=\$matches[1]", 'top' );
	}
} );

function rx_type_base( $type ) { return $type === 'rx_news' ? '/pl/aktualnosci' : '/pl/galerie'; }
add_filter( 'post_type_link', function ( $link, $post ) {
	if ( in_array( $post->post_type, array( 'rx_news', 'rx_gal' ), true ) && $post->post_name ) return home_url( rx_type_base( $post->post_type ) . '/' . $post->post_name );
	return $link;
}, 10, 2 );
add_filter( 'post_type_archive_link', function ( $link, $pt ) {
	return in_array( $pt, array( 'rx_news', 'rx_gal' ), true ) ? home_url( rx_type_base( $pt ) ) : $link;
}, 10, 2 );

add_action( 'pre_get_posts', function ( $q ) {
	if ( is_admin() || ! $q->is_main_query() ) return;
	if ( $q->is_post_type_archive( 'rx_news' ) ) $q->set( 'posts_per_page', 24 );
	if ( $q->is_post_type_archive( 'rx_gal' ) ) $q->set( 'posts_per_page', -1 );
} );
/* Stronicowanie jak na starej stronie: /pl/aktualnosci?page=2 */
add_filter( 'request', function ( $v ) {
	if ( ( $v['post_type'] ?? '' ) === 'rx_news' && isset( $_GET['page'] ) ) { $v['paged'] = max( 1, (int) $_GET['page'] ); unset( $v['page'] ); }
	return $v;
} );
add_filter( 'redirect_canonical', function ( $to ) { return is_post_type_archive( array( 'rx_news', 'rx_gal' ) ) ? false : $to; } );

/* ---------- Zapis ---------- */

function rx_find_old( $path ) {
	$ids = get_posts( array( 'post_type' => array( 'page', 'rx_news', 'rx_gal' ), 'post_status' => 'any', 'meta_key' => 'rx_old', 'meta_value' => $path, 'fields' => 'ids', 'posts_per_page' => 1 ) );
	return $ids ? (int) $ids[0] : 0;
}

/** Strona pod ścieżką pl/…; brakujące poziomy (np. "strony") są tworzone. */
function rx_ensure_page( $path ) {
	$parts  = explode( '/', trim( $path, '/' ) );
	$parent = (int) get_option( 'page_on_front' );
	if ( ! $parent ) $parent = rx_create_home_page();
	array_shift( $parts ); // "pl" = strona główna
	$id = $parent; $so_far = 'pl';
	foreach ( $parts as $slug ) {
		$so_far .= '/' . $slug;
		$found = get_posts( array( 'post_type' => 'page', 'post_status' => 'any', 'name' => $slug, 'post_parent' => $id, 'fields' => 'ids', 'posts_per_page' => 1 ) );
		if ( $found ) { $id = (int) $found[0]; continue; }
		$id = wp_insert_post( array( 'post_type' => 'page', 'post_status' => 'publish', 'post_name' => $slug, 'post_title' => ucfirst( str_replace( '-', ' ', $slug ) ), 'post_parent' => $id ) );
	}
	return $id;
}

function rx_body_html( $it ) {
	$lead = '';
	foreach ( $it['lead'] as $src ) $lead .= '<img src="' . esc_url( $src ) . '" alt="' . esc_attr( $it['title'] ) . '">' . "\n";
	/* Zdjęcia bez opisu dostają tytuł strony jako alt. */
	$alt  = 'alt="' . esc_attr( $it['title'] ) . '"';
	$body = preg_replace_callback( '#<img\b[^>]*>#', function ( $m ) use ( $alt ) {
		if ( strpos( $m[0], 'alt=""' ) !== false ) return str_replace( 'alt=""', $alt, $m[0] );
		return strpos( $m[0], ' alt=' ) === false ? str_replace( '<img ', '<img ' . $alt . ' ', $m[0] ) : $m[0];
	}, $it['body'] );
	return $lead . $body;
}

/** Zapisuje jedną pozycję. $update = nadpisz istniejącą (inaczej ręczne zmiany z kokpitu zostają). */
function rx_save_item( $it, $update = false ) {
	$type = $it['type'] === 'news' ? 'rx_news' : ( $it['type'] === 'gallery' ? 'rx_gal' : 'page' );
	$id   = rx_find_old( $it['path'] );
	if ( $id && ! $update ) return 'skip';
	$new  = ! $id;
	if ( $type === 'page' ) $id = $id ?: rx_ensure_page( $it['path'] );
	$post = array(
		'post_type' => $type, 'post_status' => 'publish', 'post_title' => array( 'pl/uslugi' => 'Usługi', 'pl/kontakt' => 'Kontakt' )[ $it['path'] ] ?? rx_nice_title( $it['title'] ), 'post_name' => $it['slug'],
		'post_content' => rx_body_html( $it ),
	);
	if ( $it['date'] ) { $post['post_date'] = $it['date'] . ' 08:00:00'; $post['post_date_gmt'] = get_gmt_from_date( $post['post_date'] ); $post['edit_date'] = true; }
	if ( $id ) { $post['ID'] = $id; if ( $type === 'page' ) $post['post_parent'] = wp_get_post_parent_id( $id ); }
	remove_filter( 'content_save_pre', 'wp_filter_post_kses' ); // treść jest już oczyszczona w parserze (dozwala filmy)
	$id = $id ? wp_update_post( wp_slash( $post ), true ) : wp_insert_post( wp_slash( $post ), true );
	if ( is_wp_error( $id ) ) return 'error';
	update_post_meta( $id, 'rx_old', $it['path'] );
	if ( $type === 'rx_gal' ) {
		update_post_meta( $id, 'rx_images', $it['images'] );
		update_post_meta( $id, 'rx_cover', $it['cover'] ?? '' );
	}
	return $new ? 'new' : 'upd';
}

/** „AKCJA PROMOCYJNA LIPIEC 2026” → „Akcja promocyjna lipiec 2026” (krzyk w tytułach źle wygląda w Google). */
function rx_nice_title( $t ) {
	$letters = preg_replace( '/[^\p{L}]/u', '', $t );
	if ( mb_strlen( $letters ) < 8 || $letters !== mb_strtoupper( $letters ) ) return $t;
	$t = mb_strtolower( $t );
	$t = mb_strtoupper( mb_substr( $t, 0, 1 ) ) . mb_substr( $t, 1 );
	$names = array( 'new holland' => 'New Holland', 'rolmax' => 'Rolmax', 'agro park' => 'Agro Park', 'agro show' => 'Agro Show', 'świdnik' => 'Świdnik', 'miączyn' => 'Miączyn', 'rudnik' => 'Rudnik', 'białka' => 'Białka', 'lublin' => 'Lublin', 'sitno' => 'Sitno' );
	return str_ireplace( array_keys( $names ), array_values( $names ), $t );
}

function rx_snapshot() {
	$f = get_template_directory() . '/data/tresci.json';
	$d = file_exists( $f ) ? json_decode( file_get_contents( $f ), true ) : null;
	return $d['items'] ?? array();
}

function rx_import_tresci( $update = false ) {
	$r = array( 'new' => 0, 'upd' => 0, 'skip' => 0, 'error' => 0 );
	foreach ( rx_snapshot() as $it ) $r[ rx_save_item( $it, $update ) ]++;
	foreach ( array( 'pl/strony' => 'Informacje' ) as $p => $title ) {
		$id = rx_ensure_page( $p );
		if ( get_the_title( $id ) === 'Strony' ) wp_update_post( array( 'ID' => $id, 'post_title' => $title ) );
	}
	flush_rewrite_rules( false );
	return $r;
}

/* ---------- Zdjęcia: ze starego serwera do biblioteki mediów ---------- */

function rx_is_old_file( $u ) { return strpos( $u, rx_old_base() . '/public/' ) === 0; }

function rx_sideload( $url, $post_id ) {
	$have = get_posts( array( 'post_type' => 'attachment', 'post_status' => 'any', 'meta_key' => 'rx_src', 'meta_value' => rawurldecode( $url ), 'fields' => 'ids', 'posts_per_page' => 1 ) );
	if ( $have ) return (int) $have[0];
	require_once ABSPATH . 'wp-admin/includes/file.php';
	require_once ABSPATH . 'wp-admin/includes/media.php';
	require_once ABSPATH . 'wp-admin/includes/image.php';
	for ( $i = 0; $i < 4; $i++ ) {
		$tmp = download_url( str_replace( ' ', '%20', $url ), 60 );
		if ( ! is_wp_error( $tmp ) ) break;
		sleep( 3 );
	}
	if ( is_wp_error( $tmp ) ) return 0;
	$id = media_handle_sideload( array( 'name' => sanitize_file_name( rawurldecode( basename( wp_parse_url( $url, PHP_URL_PATH ) ) ) ), 'tmp_name' => $tmp ), $post_id );
	if ( is_wp_error( $id ) ) { @unlink( $tmp ); return 0; }
	update_post_meta( $id, 'rx_src', rawurldecode( $url ) );
	return $id;
}

/** Pobiera do $limit plików; zwraca [pobrane, nieudane, pozostałe]. */
function rx_fetch_files( $limit = 10 ) {
	$done = 0; $fail = 0; $left = 0;
	$failed = (array) get_transient( 'rx_failed' );
	$posts  = get_posts( array( 'post_type' => array( 'page', 'rx_news', 'rx_gal' ), 'post_status' => 'publish', 'meta_key' => 'rx_old', 'posts_per_page' => -1 ) );
	foreach ( $posts as $p ) {
		$urls = array();
		preg_match_all( '#(?:src|href)="([^"]+)"#', $p->post_content, $m );
		foreach ( $m[1] as $u ) if ( rx_is_old_file( $u ) ) $urls[] = $u;
		$imgs = (array) get_post_meta( $p->ID, 'rx_images', true );
		foreach ( $imgs as $u ) if ( is_string( $u ) && rx_is_old_file( $u ) ) $urls[] = $u;
		$content = $p->post_content; $changed = false;
		foreach ( array_unique( $urls ) as $u ) {
			if ( in_array( $u, $failed, true ) ) continue;
			if ( $done + $fail >= $limit ) { $left++; continue; }
			$aid = rx_sideload( $u, $p->ID );
			if ( ! $aid ) { $fail++; $failed[] = $u; continue; }
			$done++;
			$content = str_replace( '"' . $u . '"', '"' . wp_get_attachment_url( $aid ) . '"', $content );
			$imgs = array_map( function ( $x ) use ( $u, $aid ) { return $x === $u ? $aid : $x; }, $imgs );
			$changed = true;
		}
		if ( $changed ) {
			remove_filter( 'content_save_pre', 'wp_filter_post_kses' );
			global $wpdb;
			$wpdb->update( $wpdb->posts, array( 'post_content' => $content ), array( 'ID' => $p->ID ) ); // bez zmiany daty modyfikacji
			clean_post_cache( $p->ID );
			if ( $p->post_type === 'rx_gal' ) update_post_meta( $p->ID, 'rx_images', array_values( array_filter( $imgs ) ) );
		}
	}
	set_transient( 'rx_failed', array_filter( $failed ), DAY_IN_SECONDS );
	return array( $done, $fail, $left );
}

/* Stare adresy plików (/public/…, linkowane z zewnątrz i z Google Grafika) → 301 na plik w bibliotece mediów. */
add_action( 'template_redirect', function () {
	if ( ! is_404() ) return;
	$path = rawurldecode( (string) wp_parse_url( $_SERVER['REQUEST_URI'] ?? '', PHP_URL_PATH ) );
	if ( strpos( $path, '/public/' ) !== 0 ) return;
	$path = str_replace( '/thumbs/', '/', $path );
	$have = get_posts( array( 'post_type' => 'attachment', 'post_status' => 'any', 'meta_key' => 'rx_src', 'meta_value' => rx_old_base() . $path, 'fields' => 'ids', 'posts_per_page' => 1 ) );
	if ( $have ) { wp_redirect( wp_get_attachment_url( $have[0] ), 301, 'Rolmax' ); exit; }
}, 4 );

/* /pl/strony to tylko poziom adresu (na starej stronie nie istniał) → "O nas", bez sitemapy. */
add_action( 'template_redirect', function () {
	if ( is_page() && get_page_uri( get_queried_object_id() ) === 'pl/strony' ) { wp_safe_redirect( home_url( '/pl/strony/o-nas' ), 301, 'Rolmax' ); exit; }
} );
add_filter( 'wp_sitemaps_posts_query_args', function ( $a, $type ) {
	if ( $type === 'page' && ( $p = get_page_by_path( 'pl/strony' ) ) ) $a['post__not_in'] = array_merge( $a['post__not_in'] ?? array(), array( $p->ID ) );
	return $a;
}, 10, 2 );

/** Zdjęcie galerii: id załącznika albo (przed pobraniem) adres na starym serwerze. */
function rx_gal_img( $ref, $alt, $size = 'medium_large' ) {
	if ( is_numeric( $ref ) ) return wp_get_attachment_image( (int) $ref, $size, false, array( 'alt' => $alt, 'loading' => 'lazy' ) );
	return '<img src="' . esc_url( $ref ) . '" alt="' . esc_attr( $alt ) . '" loading="lazy">';
}
function rx_gal_full( $ref ) { return is_numeric( $ref ) ? wp_get_attachment_url( (int) $ref ) : $ref; }
function rx_cover( $post_id ) {
	$imgs = (array) get_post_meta( $post_id, 'rx_images', true );
	return $imgs ? reset( $imgs ) : get_post_meta( $post_id, 'rx_cover', true );
}
/** Pierwsze zdjęcie z treści (kafelek aktualności, og:image). */
function rx_first_img( $post ) {
	if ( has_post_thumbnail( $post ) ) return get_the_post_thumbnail_url( $post, 'medium_large' );
	return preg_match( '#<img[^>]+src="([^"]+)"#', get_post_field( 'post_content', $post ), $m ) ? $m[1] : '';
}
function rx_excerpt( $post, $len = 155 ) {
	$t = trim( preg_replace( '/[\s\x{00a0}]+/u', ' ', html_entity_decode( wp_strip_all_tags( str_replace( '<', ' <', get_post_field( 'post_content', $post ) ) ), ENT_QUOTES, 'UTF-8' ) ) );
	if ( mb_strlen( $t ) <= $len ) return $t;
	return preg_replace( '/[\s,;:–-]+\S*$/u', '', mb_substr( $t, 0, $len ) ) . '…';
}

/* ---------- Kokpit i WP-CLI ---------- */

add_action( 'admin_menu', function () {
	add_theme_page( 'Rolmax: stara strona', 'Rolmax: stara strona', 'manage_options', 'rolmax-import', 'rx_import_page' );
} );

function rx_import_page() {
	$n = wp_create_nonce( 'rx_tresci' );
	?>
	<div class="wrap"><h1>Przeniesienie treści ze starej strony</h1>
	<p>Źródło: <code><?php echo esc_html( rx_old_base() ); ?></code>. <b>Wszystkie kroki wykonaj przed przełączeniem domeny</b> — potem stara strona nie będzie dostępna.</p>
	<p><button class="button button-primary" data-rx="fresh">1. Pobierz aktualne treści (aktualności, galerie, strony)</button></p>
	<p><button class="button" data-rx="files">2. Pobierz zdjęcia i pliki do biblioteki mediów</button></p>
	<p><label><input type="checkbox" id="rxUpd"> nadpisz istniejące (zmiany z kokpitu zostaną zastąpione)</label></p>
	<pre id="rxLog" style="max-height:380px;overflow:auto;background:#fff;padding:12px;border:1px solid #ccd0d4"></pre></div>
	<script>
	(function(){ const log=t=>{const l=document.getElementById('rxLog'); l.textContent+=t+"\n"; l.scrollTop=l.scrollHeight;};
	const call=d=>fetch(ajaxurl,{method:'POST',body:new URLSearchParams(Object.assign({action:'rx_tresci',_wpnonce:'<?php echo esc_js( $n ); ?>'},d))}).then(r=>r.json()).then(j=>{ if(!j.success) throw new Error(j.data); return j.data; });
	document.querySelectorAll('[data-rx]').forEach(b=>b.onclick=async()=>{ b.disabled=true; try{
		if(b.dataset.rx==='fresh'){ log('Czytam listy…'); const list=await call({step:'list'}); log('Pozycji: '+list);
			for(let i=0;i<list;i+=5){ const r=await call({step:'items',from:i,update:document.getElementById('rxUpd').checked?1:0}); log(Math.min(i+5,list)+'/'+list+(r.length?' — błędy: '+r.join('; '):'')); } log('Gotowe.'); }
		else { let r; do{ r=await call({step:'files'}); log('pobrane '+r[0]+', nieudane '+r[1]+', zostało ok. '+r[2]); }while(r[2]>0 && r[0]+r[1]>0); log('Gotowe.'); }
	}catch(e){ log('Błąd: '+e.message+' — kliknij ponownie, import dokończy od miejsca przerwania.'); } b.disabled=false; });
	})();
	</script>
	<?php
}

add_action( 'wp_ajax_rx_tresci', function () {
	if ( ! current_user_can( 'manage_options' ) || ! check_ajax_referer( 'rx_tresci', false, false ) ) wp_send_json_error( 'Brak uprawnień' );
	@set_time_limit( 300 );
	$step = sanitize_key( $_POST['step'] ?? '' );
	if ( $step === 'list' ) {
		list( $list, $err ) = rx_old_discover();
		if ( $err ) wp_send_json_error( implode( '; ', $err ) );
		set_transient( 'rx_list', $list, DAY_IN_SECONDS );
		delete_transient( 'rx_failed' );
		wp_send_json_success( count( $list ) );
	}
	if ( $step === 'items' ) {
		$errors = array();
		foreach ( array_slice( (array) get_transient( 'rx_list' ), (int) $_POST['from'], 5 ) as $row ) {
			list( $type, $path, $tile ) = $row;
			if ( empty( $_POST['update'] ) && rx_find_old( $path ) ) continue;
			$it = rx_old_item( $type, $path, $tile );
			if ( is_wp_error( $it ) ) $errors[] = $it->get_error_message();
			else rx_save_item( $it, ! empty( $_POST['update'] ) );
		}
		flush_rewrite_rules( false );
		wp_send_json_success( $errors );
	}
	if ( $step === 'files' ) wp_send_json_success( rx_fetch_files( 8 ) );
	wp_send_json_error( 'Nieznany krok' );
} );

if ( defined( 'WP_CLI' ) && WP_CLI ) {
	WP_CLI::add_command( 'rolmax tresci', function ( $a, $assoc ) { WP_CLI::success( wp_json_encode( rx_import_tresci( ! empty( $assoc['update'] ) ) ) ); } );
	WP_CLI::add_command( 'rolmax zdjecia', function () { do { $r = rx_fetch_files( 50 ); WP_CLI::log( implode( ' / ', $r ) ); } while ( $r[2] > 0 && $r[0] + $r[1] > 0 ); } );
}
