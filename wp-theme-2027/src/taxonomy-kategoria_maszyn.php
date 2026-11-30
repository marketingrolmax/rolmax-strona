<?php
/** Kategoria maszyn: /pl/maszyny/{kategoria}. Markup jak catPage() w SPA. */
if ( ! defined( 'ABSPATH' ) ) exit;
get_header();
$term  = get_queried_object();
$items = array();
foreach ( rx_machines_rx() as $c ) { if ( $c['s'] === $term->slug ) $items = $c['items']; }
$n = count( $items );
?>
<section class="page-hero"><div class="wrap">
  <?php echo rx_crumbs( array( array( 'Home', home_url( '/' ) ), array( 'Oferta', rx_mb_url() ), array( $term->name ) ) ); ?>
  <h1 class="display h2 chrome-sheen"><?php echo esc_html( $term->name ); ?> New Holland</h1>
  <p class="lead" style="margin-top:14px"><?php echo $term->description ? esc_html( $term->description ) : esc_html( sprintf( '%d %s New Holland w ofercie Rolmax — autoryzowanego dealera w Świdniku, Miączynie, Rudniku i Białce.', $n, $n === 1 ? 'model' : rx_plm( $n ) ) ); ?></p>
</div></section>
<section class="sec" style="padding-top:60px"><div class="wrap"><div class="cat-grid">
  <?php foreach ( $items as $k => $it ) echo rx_pcard( $it, true, $k * 40 ); ?>
</div></div></section>
<?php get_footer();
