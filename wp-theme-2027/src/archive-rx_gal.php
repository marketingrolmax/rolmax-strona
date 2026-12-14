<?php
/** Lista galerii: /pl/galerie. */
get_header(); ?>
<section class="page-hero"><div class="wrap">
  <?php echo rx_crumbs( array( array( 'Home', rx_home() ), array( 'Galeria' ) ) ); ?>
  <h1 class="display h2 chrome-sheen">Galeria Rolmax</h1>
  <p class="lead" style="margin-top:14px">Targi, dni otwarte i pokazy polowe.</p>
</div></section>
<section class="sec" style="padding-top:50px"><div class="wrap"><div class="rx-gals">
  <?php while ( have_posts() ) : the_post(); $c = rx_cover( get_the_ID() ); $n = count( (array) get_post_meta( get_the_ID(), 'rx_images', true ) ); ?>
    <a class="rx-gal-card chrome-frame" href="<?php the_permalink(); ?>"><?php if ( $c ) echo rx_gal_img( $c, get_the_title() ); ?><h2 class="chrome rx-h3"><?php the_title(); ?></h2><small>Zdjęć: <?php echo (int) $n; ?></small></a>
  <?php endwhile; ?>
</div></div></section>
<?php get_footer();
