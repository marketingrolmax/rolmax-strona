<?php
/** Strony: podstrony przeniesione ze starej strony (/pl/…) oraz zwykłe strony WordPressa. */
if ( defined( 'ELEMENTOR_VERSION' ) && get_post_meta( get_the_ID(), '_elementor_edit_mode', true ) === 'builder' ) {
	get_header(); while ( have_posts() ) { the_post(); the_content(); } get_footer(); return;
}
$rx_path = get_page_uri( get_queried_object_id() );
if ( strpos( $rx_path, 'pl/' ) !== 0 ) { require __DIR__ . '/index.php'; return; }
get_header();
the_post();
$views = array( 'pl/uslugi/serwis' => 'serwis', 'pl/uslugi/czesci' => 'czesci', 'pl/kontakt' => 'kontakt' );
if ( isset( $views[ $rx_path ] ) && rx_view( $views[ $rx_path ] ) ) { get_footer(); return; }

$crumbs = array( array( 'Home', rx_home() ) );
foreach ( array_reverse( get_post_ancestors( get_the_ID() ) ) as $a ) {
	if ( (int) $a === (int) get_option( 'page_on_front' ) || get_page_uri( $a ) === 'pl/strony' ) continue;
	$crumbs[] = array( get_the_title( $a ), get_permalink( $a ) );
}
$crumbs[] = array( get_the_title() );
$kids = get_pages( array( 'parent' => get_the_ID(), 'sort_column' => 'menu_order,post_title' ) );
?>
<section class="page-hero"><div class="wrap">
  <?php echo rx_crumbs( $crumbs ); ?>
  <h1 class="display h2 chrome-sheen rx-h1-long"><?php the_title(); ?></h1>
</div></section>
<div class="rx-page"><div class="wrap">
  <article class="rx-article"><?php the_content(); ?></article>
  <?php if ( $kids ) : ?>
    <ul class="rx-links"><?php $meta = rx_page_meta(); foreach ( $kids as $k ) : $d = $meta[ get_page_uri( $k ) ][1] ?? ''; ?><li><a href="<?php echo esc_url( get_permalink( $k ) ); ?>"><?php echo esc_html( $k->post_title ); ?></a><?php if ( $d ) echo ' — ' . esc_html( $d ); ?></li><?php endforeach; ?></ul>
  <?php endif; ?>
  <?php
  /* Kontakt do właściwego działu (formularze będą podpięte w osobnym etapie). */
  $dzialy = array(
  	'pl/kontakt/order'   => array( 'Doradcy handlowi', array( '81 723 69 60', '606 363 398' ), 'rolmax@rolmax.net.pl' ),
  	'pl/kontakt/support' => array( 'Serwis', array( '81 723 69 54', '509 497 101' ), 'serwis@rolmax.net.pl' ),
  );
  $d = $dzialy[ $rx_path ] ?? array( 'Masz pytanie? Zadzwoń', array( '81 723 69 60' ), 'rolmax@rolmax.net.pl' );
  ?>
  <div class="dept chrome-frame" style="margin-top:36px;max-width:520px"><h2 class="chrome rx-h3"><?php echo esc_html( $d[0] ); ?></h2>
    <p><?php foreach ( $d[1] as $t ) : ?><a class="btn btn-chrome" style="margin:0 10px 10px 0" href="tel:+48<?php echo esc_attr( str_replace( ' ', '', $t ) ); ?>"><?php echo esc_html( $t ); ?></a><?php endforeach; ?></p>
    <p><a href="mailto:<?php echo esc_attr( $d[2] ); ?>"><?php echo esc_html( $d[2] ); ?></a> · <a href="<?php echo esc_url( home_url( '/pl/kontakt' ) ); ?>">Wszystkie oddziały i działy</a></p>
  </div>
</div></div>
<?php get_footer();
