<?php if ( ! defined( 'ABSPATH' ) ) exit; ?>
<section class="sec" id="aktualnosci" style="background:var(--navy-950)">
  <div class="wrap">
    <div class="sec-head reveal"><div><div class="eyebrow"><?php echo rx_e( $s, 'eyebrow' ); ?></div><h2 class="display h2 chrome" style="margin-top:14px"><?php echo rx_e( $s, 'title' ); ?></h2></div><a class="btn btn-ghost" href="<?php echo rx_url( $s, 'btn_url' ); ?>"><?php echo rx_e( $s, 'btn_text' ); ?></a></div>
    <div class="news-grid"><?php
    $rx_news = get_posts( array( 'post_type' => 'rx_news', 'posts_per_page' => 3 ) );
    foreach ( $rx_news as $i => $p ) : ?>
      <article class="news chrome-frame reveal" style="transition-delay:<?php echo (int) $i * 90; ?>ms"><time datetime="<?php echo esc_attr( get_the_date( 'Y-m-d', $p ) ); ?>"><?php echo esc_html( get_the_date( 'd.m.Y', $p ) ); ?></time><h3 class="chrome"><a href="<?php echo esc_url( get_permalink( $p ) ); ?>"><?php echo esc_html( get_the_title( $p ) ); ?></a></h3><p><?php echo esc_html( rx_excerpt( $p, 140 ) ); ?></p></article>
    <?php endforeach;
    if ( ! $rx_news ) echo '<template data-rx="news"></template>'; ?></div>
  </div>
</section>
