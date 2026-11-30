<?php
/** Karta maszyny: /pl/maszyny/{kategoria}/{model}. Markup jak prodPage() w SPA, renderowany w PHP. */
if ( ! defined( 'ABSPATH' ) ) exit;
get_header();
the_post();
$post = get_post();
$it   = rx_machine_item( $post );
$term = rx_machine_term( $post );
$cn   = $term ? $term->name : 'Oferta';
$d    = rx_machine_specs( $post->post_name );
$desc = rx_machine_desc( $post );
$nM   = $d ? count( $d['models'] ?? array() ) : 0;
$hasS = $d && ! empty( $d['spec']['g'] );
$ask  = ! empty( $it['ask'] );
$crumbs = array( array( 'Home', home_url( '/' ) ), array( 'Oferta', rx_mb_url() ) );
if ( $term ) $crumbs[] = array( $cn, get_term_link( $term ) );
$crumbs[] = array( $it['n'] );
?>
<section class="page-hero"><div class="wrap">
  <?php echo rx_crumbs( $crumbs ); ?>
  <div class="product">
    <div class="stage chrome-frame reveal<?php echo ! empty( $it['photo'] ) ? ' photo' : ''; ?>"><?php echo rx_badge( $it ); ?><img src="<?php echo esc_url( $it['img'] ); ?>" alt="New Holland <?php echo esc_attr( $it['n'] ); ?>" fetchpriority="high"></div>
    <div class="reveal">
      <div class="eyebrow">New Holland · <?php echo esc_html( $cn ); ?></div>
      <h1 class="display chrome-sheen" style="margin-top:14px"><?php echo esc_html( $it['n'] ); ?></h1>
      <p class="desc"><?php echo esc_html( $desc ); ?></p>
      <?php if ( ! empty( $it['pw'] ) ) : ?><p class="pw chrome"><?php echo esc_html( $it['pw'] ); ?></p><?php endif; ?>
      <?php if ( $ask ) : ?><p class="ask">Dostępność tej maszyny potwierdzi doradca Rolmax.</p><?php endif; ?>
      <div class="actions">
        <a class="btn btn-chrome" href="#oddzialy"><?php echo $ask ? 'Zapytaj o dostępność' : 'Zapytaj o cenę'; ?></a>
        <a class="btn btn-ghost" href="#" data-drive="<?php echo esc_attr( $it['s'] ); ?>">Umów pokaz DEMO</a>
        <?php if ( ! empty( $it['br'] ) ) : ?><a class="btn btn-blue" href="<?php echo esc_url( $it['br'] ); ?>" target="_blank" rel="noopener">Pobierz broszurę (PDF)</a><?php endif; ?>
        <a class="btn btn-ghost" href="https://agriculture.newholland.com/pl-pl/europe/uslugi-i-rozwiazania/konfigurator" target="_blank" rel="noopener">Konfigurator</a>
        <a class="btn btn-ghost" href="#usluga-finansowanie">Finansowanie</a>
      </div>
      <?php if ( $d && ( $nM || $hasS ) ) : ?>
        <p class="nhx-jump"><?php if ( $nM ) : ?><a class="more-link" href="#nhModels" data-nhgo="nhModels"><?php echo $nM . ' ' . rx_plm( $nM ); ?> do wyboru ↓</a><?php endif; ?><?php if ( $hasS ) : ?><a class="more-link" href="#nhSpec" data-nhgo="nhSpec">Pełna specyfikacja techniczna ↓</a><?php endif; ?></p>
      <?php elseif ( ! empty( $it['man'] ) ) : ?>
        <p style="margin-top:14px"><a class="more-link" href="<?php echo esc_url( $it['man'] ); ?>" target="_blank" rel="noopener">Pełna specyfikacja na stronie New Holland ↗</a></p>
      <?php endif; ?>
    </div>
  </div>
</div></section>
<?php if ( trim( $post->post_content ) ) : ?>
<section class="sec rx-machine-content"><div class="wrap"><article class="rx-article"><?php the_content(); ?></article></div></section>
<?php endif; ?>
<?php if ( $d ) : ?>
<div id="nhx" data-s="<?php echo esc_attr( $post->post_name ); ?>"><?php echo rx_nhx_static( $d, $it['n'] ); ?></div>
<?php endif; ?>
<?php
$rel = array();
if ( $term ) {
	foreach ( rx_machines_rx() as $c ) {
		if ( $c['s'] !== $term->slug ) continue;
		foreach ( $c['items'] as $x ) { if ( $x['s'] !== $it['s'] ) $rel[] = $x; }
	}
}
if ( $rel ) : ?>
<section class="sec" style="padding-top:70px"><div class="wrap">
  <div class="sec-head"><h2 class="display chrome" style="font-size:2.4rem">Inne modele — <?php echo esc_html( $cn ); ?></h2><a class="btn btn-ghost" href="<?php echo esc_url( get_term_link( $term ) ); ?>">Wszystkie</a></div>
  <div class="cat-grid"><?php foreach ( array_slice( $rel, 0, 4 ) as $x ) echo rx_pcard( $x, false ); ?></div>
</div></section>
<?php endif; ?>
<?php get_footer();
