<?php
/**
 * SEO motywu: tytuły, opisy, canonical, Open Graph i dane strukturalne (JSON-LD).
 * Gdy działa Yoast SEO albo Rank Math, tytuły/opisy/canonical/OG i okruszki zostawiamy wtyczce,
 * a motyw dodaje tylko to, czego wtyczki nie robią: oddziały (AutoDealer) i maszyny (Product).
 */
if ( ! defined( 'ABSPATH' ) ) exit;

function rx_seo_plugin() { return defined( 'WPSEO_VERSION' ) || class_exists( 'RankMath' ) || defined( 'RANK_MATH_VERSION' ); }

/** Oddziały — dane jak w sekcji „Nasze oddziały” (BR w SPA). */
function rx_branches() {
	return apply_filters( 'rx_branches', array(
		array( 'name' => 'Świdnik', 'street' => 'ul. Piasecka 208', 'zip' => '21-040', 'city' => 'Świdnik', 'tel' => '+48817236960', 'mail' => 'rolmax@rolmax.net.pl', 'main' => 1 ),
		array( 'name' => 'Miączyn', 'street' => 'Miączyn 59', 'zip' => '22-455', 'city' => 'Miączyn', 'tel' => '+48846397186', 'mail' => 'rolmax@rolmax.net.pl' ),
		array( 'name' => 'Rudnik', 'street' => 'Rudnik Kolonia 74', 'zip' => '23-212', 'city' => 'Wilkołaz', 'tel' => '+48504044574', 'mail' => 'rolmax@rolmax.net.pl' ),
		array( 'name' => 'Białka', 'street' => 'Białka 50c', 'zip' => '21-300', 'city' => 'Radzyń Podlaski', 'tel' => '+48506215663', 'mail' => 'rolmax@rolmax.net.pl' ),
	) );
}

/* ---------- Tytuł ---------- */
add_filter( 'document_title_parts', function ( $p ) {
	if ( rx_seo_plugin() ) return $p;
	if ( is_singular( 'maszyna' ) ) {
		$t = rx_machine_term( get_queried_object() );
		$p['title'] = 'New Holland ' . single_post_title( '', false ) . ( $t ? ' – ' . $t->name : '' );
	} elseif ( is_tax( 'kategoria_maszyn' ) ) {
		$p['title'] = single_term_title( '', false ) . ' New Holland – oferta, serwis, finansowanie';
	} elseif ( is_post_type_archive( 'maszyna' ) ) {
		$p['title'] = 'Maszyny New Holland – oferta dealera';
	} else {
		return $p;
	}
	$p['site'] = 'Rolmax';
	unset( $p['tagline'] );
	return $p;
} );
add_filter( 'document_title_separator', function ( $s ) { return rx_seo_plugin() ? $s : '|'; } );

/** Opis strony (meta description i og:description). */
function rx_seo_desc() {
	if ( is_singular( 'maszyna' ) ) {
		$p = get_queried_object();
		$t = rx_machine_desc( $p, 155 );
		if ( mb_strlen( $t ) > 160 ) { $t = mb_substr( $t, 0, 157 ); $t = preg_replace( '/[\s,;:–-]+\S*$/u', '', $t ) . '…'; }
		return $t ?: sprintf( 'New Holland %s w Rolmax — autoryzowany dealer i serwis New Holland na Lubelszczyźnie.', get_the_title( $p ) );
	}
	if ( is_tax( 'kategoria_maszyn' ) ) {
		$t = get_queried_object();
		return $t->description ?: sprintf( '%s New Holland w Rolmax: aktualne modele, dane techniczne, broszury, pokazy DEMO i finansowanie. Oddziały w Świdniku, Miączynie, Rudniku i Białce.', $t->name );
	}
	if ( is_post_type_archive( 'maszyna' ) ) {
		return 'Pełna oferta maszyn New Holland w Rolmax: ciągniki, kombajny, prasy, ładowarki i maszyny budowlane. Sprzedaż, serwis i finansowanie na Lubelszczyźnie.';
	}
	return '';
}
function rx_seo_url() {
	if ( is_singular() ) return get_permalink( get_queried_object() );
	if ( is_tax() ) return get_term_link( get_queried_object() );
	if ( is_post_type_archive( 'maszyna' ) ) return rx_mb_url();
	if ( is_front_page() ) return home_url( '/' );
	return '';
}

add_action( 'wp_head', function () {
	if ( rx_seo_plugin() ) return;
	$desc = rx_seo_desc();
	$url  = rx_seo_url();
	if ( $desc ) echo '<meta name="description" content="' . esc_attr( $desc ) . '">' . "\n";
	/* canonical: WordPress sam dodaje go dla pojedynczych wpisów — tu kategorie i archiwum. */
	if ( ( is_tax( 'kategoria_maszyn' ) || is_post_type_archive( 'maszyna' ) ) && $url ) echo '<link rel="canonical" href="' . esc_url( $url ) . '">' . "\n";
	if ( ! $url ) return;
	$img = '';
	if ( is_singular( 'maszyna' ) ) { $it = rx_machine_item( get_queried_object() ); $img = $it['img']; }
	if ( ! $img ) $img = RX_URI . '/assets/poster.jpg';
	$og = array(
		'og:locale' => 'pl_PL', 'og:site_name' => 'Rolmax — Autoryzowany Dealer New Holland', 'og:type' => is_singular( 'maszyna' ) ? 'product' : 'website',
		'og:title' => wp_get_document_title(), 'og:description' => $desc ?: 'Rolmax — Autoryzowany Dealer New Holland. Sprzedaż maszyn, serwis, części i finansowanie.',
		'og:url' => $url, 'og:image' => $img,
	);
	foreach ( $og as $k => $v ) echo '<meta property="' . esc_attr( $k ) . '" content="' . esc_attr( $v ) . '">' . "\n";
	echo '<meta name="twitter:card" content="summary_large_image">' . "\n";
}, 2 );

/* ---------- Dane strukturalne ---------- */

function rx_ld_org() {
	$home = home_url( '/' );
	$org  = array(
		'@type' => 'Organization', '@id' => $home . '#organization', 'name' => 'GK Rolmax', 'url' => $home,
		'logo' => RX_URI . '/assets/logo-rolmax.png', 'telephone' => '+48817216785', 'email' => 'rolmax@rolmax.net.pl', 'foundingDate' => '1997',
		'sameAs' => array( 'https://www.facebook.com/RolmaxNewHolland', 'https://www.instagram.com/rolmaxswidnik', 'https://www.tiktok.com/@rolmaxswidnik', 'https://www.youtube.com/@rolmaxswidnik616' ),
	);
	$g = array( $org );
	foreach ( rx_branches() as $b ) {
		$g[] = array(
			'@type' => 'AutoDealer', '@id' => $home . '#oddzial-' . sanitize_title( $b['name'] ),
			'name' => 'Rolmax ' . $b['name'] . ' — Autoryzowany Dealer New Holland', 'url' => $home, 'image' => RX_URI . '/assets/poster.jpg',
			'telephone' => $b['tel'], 'email' => $b['mail'], 'parentOrganization' => array( '@id' => $home . '#organization' ),
			'brand' => array( '@type' => 'Brand', 'name' => 'New Holland' ),
			'address' => array( '@type' => 'PostalAddress', 'streetAddress' => $b['street'], 'postalCode' => $b['zip'], 'addressLocality' => $b['city'], 'addressRegion' => 'lubelskie', 'addressCountry' => 'PL' ),
			'openingHoursSpecification' => array( array( '@type' => 'OpeningHoursSpecification', 'dayOfWeek' => array( 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday' ), 'opens' => '08:00', 'closes' => '16:00' ) ),
			'areaServed' => array( '@type' => 'AdministrativeArea', 'name' => 'województwo lubelskie' ),
		);
	}
	return $g;
}

function rx_ld_crumbs( $items ) {
	$l = array();
	foreach ( $items as $i => $c ) $l[] = array( '@type' => 'ListItem', 'position' => $i + 1, 'name' => $c[0], 'item' => $c[1] );
	return array( '@type' => 'BreadcrumbList', 'itemListElement' => $l );
}

add_action( 'wp_head', function () {
	$g = array();
	$home = home_url( '/' );
	if ( is_front_page() || is_post_type_archive( 'maszyna' ) ) $g = rx_ld_org();

	if ( is_singular( 'maszyna' ) ) {
		$p  = get_queried_object();
		$it = rx_machine_item( $p );
		$t  = rx_machine_term( $p );
		$d  = rx_machine_specs( $p->post_name );
		$prod = array(
			'@type' => 'Product', '@id' => $it['u'] . '#product', 'name' => 'New Holland ' . $it['n'], 'url' => $it['u'],
			'image' => $it['img'], 'description' => rx_machine_desc( $p ),
			'brand' => array( '@type' => 'Brand', 'name' => 'New Holland' ),
			'manufacturer' => array( '@type' => 'Organization', 'name' => 'New Holland Agriculture' ),
		);
		if ( $t ) $prod['category'] = $t->name;
		if ( $d && ! empty( $d['models'] ) ) {
			$prod['model'] = array_values( array_map( function ( $m ) { return $m['t']; }, $d['models'] ) );
		}
		$g[] = $prod;
		if ( ! rx_seo_plugin() ) {
			$c = array( array( 'Home', $home ), array( 'Oferta', rx_mb_url() ) );
			if ( $t ) $c[] = array( $t->name, get_term_link( $t ) );
			$c[] = array( $it['n'], $it['u'] );
			$g[] = rx_ld_crumbs( $c );
		}
	}
	if ( is_tax( 'kategoria_maszyn' ) && ! rx_seo_plugin() ) {
		$t = get_queried_object();
		$g[] = rx_ld_crumbs( array( array( 'Home', $home ), array( 'Oferta', rx_mb_url() ), array( $t->name, get_term_link( $t ) ) ) );
	}
	if ( ! $g ) return;
	echo '<script type="application/ld+json">' . wp_json_encode( array( '@context' => 'https://schema.org', '@graph' => $g ), JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES ) . "</script>\n";
}, 20 );

/* Sitemapa WordPressa (wp-sitemap.xml): maszyny i kategorie są w niej automatycznie; bez użytkowników. */
add_filter( 'wp_sitemaps_add_provider', function ( $provider, $name ) { return $name === 'users' ? false : $provider; }, 10, 2 );
