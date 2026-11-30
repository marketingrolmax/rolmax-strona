<?php if ( ! defined( 'ABSPATH' ) ) exit; ?><!doctype html>
<html <?php language_attributes(); ?>>
<head>
<meta charset="<?php bloginfo( 'charset' ); ?>">
<meta name="viewport" content="width=device-width, initial-scale=1">
<?php if ( is_front_page() ) : ?><meta name="description" content="Rolmax — Autoryzowany Dealer New Holland. Sprzedaż maszyn, serwis, części i finansowanie. 30 lat na Lubelszczyźnie (1997–2027)."><?php endif; ?>
<?php wp_head(); ?>
</head>
<body <?php body_class(); ?>>
<?php wp_body_open(); ?>

<div class="topbar">
  <div class="wrap">
    <div class="lang-box notranslate" translate="no">
      <nav class="langs" aria-label="Język"><a data-lang="pl" href="#top">PL</a><a data-lang="en" href="#top">EN</a><a data-lang="de" href="#top">DE</a><a data-lang="uk" href="#top">UK</a></nav>
      <button class="lang-more" id="langMore" type="button" aria-haspopup="listbox" aria-expanded="false" title="Wszystkie języki">
        <svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true"><circle cx="12" cy="12" r="9.2" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M2.8 12h18.4M12 2.8c2.6 2.6 3.9 5.6 3.9 9.2s-1.3 6.6-3.9 9.2M12 2.8C9.4 5.4 8.1 8.4 8.1 12s1.3 6.6 3.9 9.2" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>
        <span class="lm-cur" id="langCur"></span><svg class="lm-car" viewBox="0 0 12 12" width="10" height="10" aria-hidden="true"><path d="M2 4.2l4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>
      </button>
      <div class="lang-panel" id="langPanel" role="dialog" aria-label="Wybierz kraj" hidden>
        <div class="lp-search"><input id="langSearch" type="search" placeholder="Szukaj kraju…" autocomplete="off"></div>
        <div class="lp-list" id="langList"></div>
        <p class="lp-note">Tłumaczenie automatyczne · Google Translate</p>
      </div>
    </div>
    <div class="jub-wrap">
      <div class="jub-count" id="jubCount" role="timer" aria-live="off" title="Do jubileuszu 30-lecia Rolmax — 24 lutego 2027">
        <span class="jc-lbl">Do jubileuszu</span>
        <span class="jc-seg"><b data-u="d">--</b><i>dni</i></span><span class="jc-dot">:</span>
        <span class="jc-seg"><b data-u="h">--</b><i>godz</i></span><span class="jc-dot jc-min">:</span>
        <span class="jc-seg jc-min"><b data-u="m">--</b><i>min</i></span><span class="jc-dot jc-sec">:</span>
        <span class="jc-seg jc-sec"><b data-u="s">--</b><i>sek</i></span>
      </div></div>
    <span class="jubilee-chip tb-chip">30 LAT · 1997–2027</span>
  </div>
</div>

<header class="site-header" id="top">
  <div class="wrap">
    <a class="logo" href="#home" aria-label="GK Rolmax — strona główna">
      <img class="logo-img" src="<?php echo esc_url( RX_URI ); ?>/assets/logo-rolmax.png" alt="GK Rolmax" width="904" height="211">
    </a>
    <span class="hdr-sep" aria-hidden="true"></span>
    <a class="nh-badge" href="https://agriculture.newholland.com/pl-pl/europe" target="_blank" rel="noopener" title="New Holland — autoryzowany dealer"><img class="nh-full" src="<?php echo esc_url( RX_URI ); ?>/assets/nh-logo.svg" alt="New Holland" width="266" height="45"><img class="nh-leaf" src="<?php echo esc_url( RX_URI ); ?>/assets/nh-leaf.svg" alt="New Holland" width="45" height="45"></a>
    <ul class="nav" id="nav">
      <li data-mega="oferta"><button aria-expanded="false"><svg class="ni" viewBox="0 0 24 24" aria-hidden="true"><circle cx="7" cy="16" r="4.5"/><circle cx="7" cy="16" r="1.3"/><circle cx="19" cy="18" r="2.5"/><path d="M4 11.6V4h7l1.2 7.6"/><path d="M11.5 16.5h5.2"/><path d="M12.2 11.6H20l.9 4.4"/><path d="M16.2 11.6V7.6"/></svg><span class="nt">Oferta <svg class="caret" viewBox="0 0 10 10"><path d="M1 3l4 4 4-4" stroke="currentColor" fill="none" stroke-width="1.6"/></svg></span></button>
        <div class="mega"><div class="mega-inner"><div class="mega-side" id="megaOfertaSide"></div><div class="mega-main" id="megaOfertaMain"></div></div></div>
      </li>
      <li data-mega="uslugi"><button aria-expanded="false"><svg class="ni" viewBox="0 0 24 24" aria-hidden="true"><rect x="8" y="2.5" width="8" height="4" rx="1"/><path d="M16 4.5h2a2 2 0 012 2V20a2 2 0 01-2 2H6a2 2 0 01-2-2V6.5a2 2 0 012-2h2"/><path d="M9 14l2 2 4-4"/></svg><span class="nt">Usługi <svg class="caret" viewBox="0 0 10 10"><path d="M1 3l4 4 4-4" stroke="currentColor" fill="none" stroke-width="1.6"/></svg></span></button>
        <div class="mega"><div class="mega-inner"><div class="mega-side" id="megaUslugiSide"></div><div class="mega-main" id="megaUslugiMain"></div></div></div>
      </li>
      <li data-mega="czesci"><a href="https://www.rolmax-sklep.pl/" target="_blank" rel="noopener"><svg class="ni" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 00.3 1.8l.1.1a2 2 0 11-2.8 2.8l-.1-.1a1.7 1.7 0 00-1.8-.3 1.7 1.7 0 00-1 1.5V21a2 2 0 11-4 0v-.1a1.7 1.7 0 00-1.1-1.5 1.7 1.7 0 00-1.8.3l-.1.1a2 2 0 11-2.8-2.8l.1-.1a1.7 1.7 0 00.3-1.8 1.7 1.7 0 00-1.5-1H3a2 2 0 110-4h.1a1.7 1.7 0 001.5-1.1 1.7 1.7 0 00-.3-1.8l-.1-.1a2 2 0 112.8-2.8l.1.1a1.7 1.7 0 001.8.3H9a1.7 1.7 0 001-1.5V3a2 2 0 114 0v.1a1.7 1.7 0 001 1.5 1.7 1.7 0 001.8-.3l.1-.1a2 2 0 112.8 2.8l-.1.1a1.7 1.7 0 00-.3 1.8V9a1.7 1.7 0 001.5 1H21a2 2 0 110 4h-.1a1.7 1.7 0 00-1.5 1z"/></svg><span class="nt">Części <svg class="caret" viewBox="0 0 10 10"><path d="M1 3l4 4 4-4" stroke="currentColor" fill="none" stroke-width="1.6"/></svg></span></a>
        <div class="mega"><div class="mega-inner"><div class="mega-side" id="megaCzesciSide"></div><div class="mega-main" id="megaCzesciMain"></div></div></div>
      </li>
      <li><a href="#usluga-serwis"><svg class="ni" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.7 6.3a4 4 0 00-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 005.4-5.4l-2.5 2.5-2.5-2.5z"/></svg><span class="nt">Serwis</span></a></li>
      <li class="nav-more"><a href="#uzywane"><svg class="ni" viewBox="0 0 24 24" aria-hidden="true"><circle cx="7" cy="16" r="4.5"/><circle cx="7" cy="16" r="1.3"/><circle cx="19" cy="18" r="2.5"/><path d="M4 11.6V4h7l1.2 7.6"/><path d="M11.5 16.5h5.2"/><path d="M12.2 11.6H20l.9 4.4"/><path d="M16.2 11.6V7.6"/></svg><span class="nt">Używane</span></a></li>
      <li class="nav-more"><a href="#promocje"><svg class="ni" viewBox="0 0 24 24" aria-hidden="true"><path d="M20.6 13.4l-7.2 7.2a2 2 0 01-2.8 0L3 13V3h10l7.6 7.6a2 2 0 010 2.8z"/><circle cx="7.5" cy="7.5" r="1.5"/></svg><span class="nt">Promocje</span></a></li>
      <li class="nav-more"><a href="#aktualnosci"><svg class="ni" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4h13v15a2 2 0 002 2H6a2 2 0 01-2-2z"/><path d="M17 8h3v11a2 2 0 01-2 2"/><path d="M8 8h5M8 12h5M8 16h3"/></svg><span class="nt">Aktualności</span></a></li>
      <li class="nav-more"><a href="#blog"><svg class="ni" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 013 3L7 19l-4 1 1-4z"/></svg><span class="nt">Blog</span></a></li>
      <li class="nav-more"><a href="#jubileusz"><svg class="ni" viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="8" r="3.2"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6"/><circle cx="17" cy="9" r="2.5"/><path d="M16 14.2c2.8.4 5 2.8 5 5.8"/></svg><span class="nt">O nas</span></a></li>
      <li><a href="#kontakt"><svg class="ni" viewBox="0 0 24 24" aria-hidden="true"><path d="M22 16.9v3a2 2 0 01-2.2 2 19.8 19.8 0 01-8.6-3.1 19.5 19.5 0 01-6-6A19.8 19.8 0 012.1 4.2 2 2 0 014.1 2h3a2 2 0 012 1.7c.1.9.4 1.8.7 2.7a2 2 0 01-.5 2.1L8 9.8a16 16 0 006 6l1.3-1.3a2 2 0 012.1-.4c.9.3 1.8.6 2.7.7a2 2 0 011.7 2z"/></svg><span class="nt">Kontakt</span></a></li>
      <li data-mega="cnh" class="nav-cnh"><a href="#cnh-finansowanie"><svg class="ni" viewBox="0 0 24 24" aria-hidden="true"><rect x="2.5" y="5" width="19" height="14" rx="2"/><path d="M2.5 9.5h19"/><path d="M6 15h4"/><path d="M15.5 15h2.5"/></svg><span class="nt">Finansowanie <svg class="caret" viewBox="0 0 10 10"><path d="M1 3l4 4 4-4" stroke="currentColor" fill="none" stroke-width="1.6"/></svg></span></a>
        <div class="mega cnh-mega"><div class="cnh-dd"><div class="cnh-dd-h"><img src="<?php echo esc_url( RX_URI ); ?>/assets/cnh/cnh-capital-logo.png" alt="CNH Capital"></div><a href="#cnh-finansowanie">Finansowanie CNH Capital<small>Zalety finansowania i oferta promocyjna</small></a><a href="#cnh-produkty">Produkty CNH Capital<small>Aktualna oferta produktów finansowych</small></a><a href="#cnh-portal">Portal Klienta CNH Capital<small>Dokumenty, umowa i harmonogram spłat 24/7</small></a></div></div>
      </li>
    </ul>
    <button class="nav-burger" id="navBurger" type="button" aria-label="Więcej kategorii" aria-expanded="false" aria-controls="navPanel"><i class="nb-lines"><span></span><span></span><span></span></i></button>
    <a class="btn btn-chrome btn-shine hdr-cta hdr-drive" href="#oddzialy"><svg class="hd-ic" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4.5" width="18" height="16.5" rx="2.5"/><path d="M3 9.5h18M8 2.5v4M16 2.5v4"/><path d="M7.5 13.5h2M11 13.5h2M14.5 13.5h2M7.5 17h2M11 17h2"/></svg><?php echo esc_html( rx_mod( 'rx_cta', 'Pokazy DEMO' ) ); ?></a>
    <div class="nav-panel" id="navPanel" hidden></div>
  </div>
</header>

<aside class="cta-dock" aria-label="Szybki kontakt">
  <a href="#oddzialy"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 17h2l2-8h10l2 8h2M7 17a2 2 0 104 0M15 17a2 2 0 104 0"/></svg>Zainteresowany zakupem? Kontakt</a>
  <a href="#usluga-serwis"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14.7 6.3a4 4 0 00-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 005.4-5.4l-2.5 2.5-2.5-2.5z"/></svg>Potrzebujesz serwisu? Formularz</a>
</aside>

<main id="app">
