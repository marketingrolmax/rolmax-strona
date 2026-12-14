<?php
/** Lista aktualności: /pl/aktualnosci (kolejne strony: ?page=2). */
get_header();
global $wp_query;
$page = max( 1, (int) get_query_var( 'paged' ) );
?>
<section class="page-hero"><div class="wrap">
  <?php echo rx_crumbs( array( array( 'Home', rx_home() ), array( 'Aktualności' ) ) ); ?>
  <h1 class="display h2 chrome-sheen">Aktualności<?php echo $page > 1 ? ' — strona ' . (int) $page : ''; ?></h1>
  <p class="lead" style="margin-top:14px">Promocje, wydarzenia i komunikaty Rolmax.</p>
</div></section>
<section class="sec" style="padding-top:50px"><div class="wrap">
  <div class="news-grid">
  <?php while ( have_posts() ) : the_post(); $img = rx_first_img( get_post() ); ?>
    <a class="news blogcard chrome-frame" href="<?php the_permalink(); ?>">
      <?php if ( $img ) : ?><div class="bimg"><img src="<?php echo esc_url( $img ); ?>" alt="" loading="lazy"></div><?php endif; ?>
      <time datetime="<?php echo esc_attr( get_the_date( 'Y-m-d' ) ); ?>"><?php echo esc_html( get_the_date( 'd.m.Y' ) ); ?></time>
      <h2 class="chrome rx-h3"><?php the_title(); ?></h2><p><?php echo esc_html( rx_excerpt( get_post(), 120 ) ); ?></p><span class="more">Czytaj →</span>
    </a>
  <?php endwhile; ?>
  </div>
  <?php if ( $wp_query->max_num_pages > 1 ) : ?>
  <nav class="rx-pages" aria-label="Strony">
    <?php for ( $i = 1; $i <= $wp_query->max_num_pages; $i++ ) : ?>
      <a class="chip<?php echo $i === $page ? ' on' : ''; ?>" href="<?php echo esc_url( home_url( '/pl/aktualnosci' ) . ( $i > 1 ? '?page=' . $i : '' ) ); ?>"><?php echo (int) $i; ?></a>
    <?php endfor; ?>
  </nav>
  <?php endif; ?>
</div></section>
<?php get_footer();
