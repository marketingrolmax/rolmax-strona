<?php
/** Jedna galeria: /pl/galerie/{slug}. */
get_header();
while ( have_posts() ) : the_post(); $imgs = (array) get_post_meta( get_the_ID(), 'rx_images', true ); ?>
<section class="page-hero"><div class="wrap">
  <?php echo rx_crumbs( array( array( 'Home', rx_home() ), array( 'Galeria', home_url( '/pl/galerie' ) ), array( get_the_title() ) ) ); ?>
  <h1 class="display h2 chrome-sheen rx-h1-long"><?php the_title(); ?></h1>
  <p class="lead" style="margin-top:14px">Zdjęć: <?php echo count( $imgs ); ?></p>
</div></section>
<section class="sec" style="padding-top:40px"><div class="wrap">
  <?php if ( trim( get_the_content() ) ) : ?><article class="rx-article"><?php the_content(); ?></article><?php endif; ?>
  <div class="rx-photos">
  <?php foreach ( $imgs as $i => $ref ) : ?>
    <a href="<?php echo esc_url( rx_gal_full( $ref ) ); ?>" target="_blank" rel="noopener"><?php echo rx_gal_img( $ref, get_the_title() . ' – zdjęcie ' . ( $i + 1 ) ); ?></a>
  <?php endforeach; ?>
  </div>
</div></section>
<?php endwhile; get_footer();
