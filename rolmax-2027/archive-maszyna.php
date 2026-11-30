<?php
/** Cała oferta: /pl/maszyny. Eksplorator jak allOffer() w SPA; w środku lista kategorii dla Google i bez JS. */
if ( ! defined( 'ABSPATH' ) ) exit;
get_header();
$rx = rx_machines_rx();
?>
<section class="page-hero"><div class="wrap">
  <?php echo rx_crumbs( array( array( 'Home', home_url( '/' ) ), array( 'Oferta' ) ) ); ?>
  <h1 class="display h2 chrome-sheen">Oferta New Holland</h1>
  <p class="lead" style="margin-top:14px">Ciągniki, kombajny, prasy, ładowarki i maszyny budowlane New Holland — sprzedaż, serwis i finansowanie w oddziałach Rolmax.</p>
</div></section>
<section class="sec" style="padding-top:60px"><div class="wrap"><div class="explorer"><div class="mega-side" id="exSide"></div><div class="mega-main" id="exMain">
<?php foreach ( $rx as $c ) : if ( ! $c['items'] ) continue; ?>
  <div class="mega-head"><h2><a href="<?php echo esc_url( $c['u'] ); ?>"><?php echo esc_html( $c['c'] ); ?></a></h2></div>
  <div class="mega-grid"><?php foreach ( $c['items'] as $it ) : ?><a class="tile" href="<?php echo esc_url( $it['u'] ); ?>"><?php echo rx_badge( $it ); ?><img loading="lazy"<?php echo rx_ph( $it ); ?> src="<?php echo esc_url( $it['img'] ); ?>" alt="New Holland <?php echo esc_attr( $it['n'] ); ?>"><span><?php echo esc_html( $it['n'] ); ?></span></a><?php endforeach; ?></div>
<?php endforeach; ?>
</div></div></div></section>
<?php get_footer();
