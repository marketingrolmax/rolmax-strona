</main>
<button class="to-top" id="toTop" type="button" aria-label="Wróć na górę strony" title="Na górę"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M12 19V5M5.5 11.5L12 5l6.5 6.5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg></button>

<footer class="footer">
  <div class="chrome-line"></div>
  <div class="wrap">
    <div class="f-grid">
      <div class="f-brand">
        <a href="#home" aria-label="GK Rolmax"><img class="f-logo" src="<?php echo esc_url( RX_URI ); ?>/assets/logo-rolmax.png" alt="GK Rolmax" width="904" height="211"></a>
        <span class="jubilee-chip">30 LAT · 1997–2027</span>
        <p><?php echo esc_html( rx_mod( 'rx_about', 'Autoryzowany Dealer i Serwis New Holland. Oddziały: Świdnik, Miączyn, Rudnik, Białka.' ) ); ?></p>
        <p class="f-contact"><?php $rx_ph = rx_mod( 'rx_phone', '+48 81 721 67 85' ); $rx_ml = rx_mod( 'rx_mail', 'rolmax@rolmax.net.pl' ); ?><a href="tel:<?php echo esc_attr( preg_replace( '/[^0-9+]/', '', $rx_ph ) ); ?>"><?php echo esc_html( $rx_ph ); ?></a><a href="mailto:<?php echo esc_attr( $rx_ml ); ?>"><?php echo esc_html( $rx_ml ); ?></a></p>
        <nav class="f-icons" aria-label="Rolmax w mediach społecznościowych">
        <a href="https://www.facebook.com/RolmaxNewHolland" target="_blank" rel="noopener" aria-label="Facebook" title="Facebook"><svg viewBox="0 0 24 24"><path d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.6-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2.2H7.9v3h2.6V21z" fill="currentColor"/></svg></a>
        <a href="https://www.instagram.com/rolmaxswidnik" target="_blank" rel="noopener" aria-label="Instagram" title="Instagram"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><rect x="4" y="4" width="16" height="16" rx="4.5"/><circle cx="12" cy="12" r="3.8"/><circle cx="17" cy="7" r=".6" fill="currentColor"/></svg></a>
        <a href="https://www.tiktok.com/@rolmaxswidnik" target="_blank" rel="noopener" aria-label="TikTok" title="TikTok"><svg viewBox="0 0 24 24"><path d="M14 4h2.6c.3 1.9 1.5 3.2 3.4 3.4V10c-1.3 0-2.5-.4-3.4-1v5.6A5.1 5.1 0 1 1 11.5 9.5v2.7a2.4 2.4 0 1 0 2.5 2.4z" fill="currentColor"/></svg></a>
        <a href="https://www.youtube.com/@rolmaxswidnik616" target="_blank" rel="noopener" aria-label="YouTube" title="YouTube"><svg viewBox="0 0 24 24"><rect x="2.5" y="5.5" width="19" height="13" rx="4" fill="currentColor"/><path d="M10 9.2v5.6l4.8-2.8z" fill="#020713"/></svg></a>
      </nav>
      </div>
      <div class="f-col-oferta"><h5>Oferta</h5><ul id="fOferta" class="f-2col"></ul></div>
      <div><h5>Usługi</h5><ul id="fUslugi"></ul></div>
      <div><h5>Rolmax</h5><ul>
        <li><a href="#promocje">Promocje</a></li><li><a href="#uzywane">Maszyny używane</a></li><li><a href="#cnh-finansowanie">Finansowanie fabryczne</a></li><li><a href="#blog">Blog</a></li><li><a href="#aktualnosci">Aktualności</a></li><li><a href="#galeria">Galeria</a></li><li><a href="#jubileusz">O nas</a></li><li><a href="#oddzialy">Praca</a></li><li><a href="#oddzialy">Kontakt</a></li>
      </ul></div>
    </div>
    <div class="f-bottom"><span>© Rolmax 2027 · Wszelkie prawa zastrzeżone.</span>
      <span>New Holland jest znakiem towarowym CNH Industrial.</span></div>
  </div>
</footer>
<?php wp_footer(); ?>
</body>
</html>
