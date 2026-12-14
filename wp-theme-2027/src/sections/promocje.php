<?php if ( ! defined( 'ABSPATH' ) ) exit; ?>
<section class="promo-strip" aria-label="Oferty specjalne">
  <div class="wrap promo-grid">
    <?php foreach ( (array) $s['items'] as $p ) : ?><a class="promo chrome-frame reveal" href="<?php echo rx_url( $p, 'url' ); ?>"><span class="tag"><?php echo esc_html( $p['tag'] ); ?></span><b class="chrome"><?php echo esc_html( $p['title'] ); ?></b><small><?php echo esc_html( $p['text'] ); ?></small></a><?php endforeach; ?>
  </div>
</section>
