<?php
/** Jedna aktualność: /pl/aktualnosci/{slug}. */
get_header();
while ( have_posts() ) : the_post(); ?>
<section class="page-hero"><div class="wrap">
  <?php echo rx_crumbs( array( array( 'Home', rx_home() ), array( 'Aktualności', home_url( '/pl/aktualnosci' ) ), array( get_the_title() ) ) ); ?>
  <h1 class="display h2 chrome-sheen rx-h1-long"><?php the_title(); ?></h1>
  <p class="lead" style="margin-top:14px"><time datetime="<?php echo esc_attr( get_the_date( 'Y-m-d' ) ); ?>"><?php echo esc_html( get_the_date( 'd.m.Y' ) ); ?></time></p>
</div></section>
<div class="rx-page"><div class="wrap">
  <article class="rx-article"><?php the_content(); ?></article>
  <h2 class="display chrome" style="font-size:2rem;margin:48px 0 18px">Czytaj także</h2>
  <ul class="rx-links"><?php foreach ( get_posts( array( 'post_type' => 'rx_news', 'posts_per_page' => 4, 'post__not_in' => array( get_the_ID() ) ) ) as $p ) : ?>
    <li><a href="<?php echo esc_url( get_permalink( $p ) ); ?>"><?php echo esc_html( get_the_title( $p ) ); ?></a></li>
  <?php endforeach; ?></ul>
</div></div>
<?php endwhile; get_footer();
