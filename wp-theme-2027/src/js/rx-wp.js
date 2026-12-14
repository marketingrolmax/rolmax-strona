/* Adresy maszyn i kategorii: w WordPressie prawdziwe adresy z bazy (it.u / c.u), w podglądzie SPA — # */
function MU(s){ const it=(findProd(s)||[])[1]; return it&&it.u?it.u:(RXWP.front?'':RXWP.home)+'#maszyna-'+s; }
function CU(s){ if(!s) return RXWP.offer||((RXWP.front?'':RXWP.home)+'#oferta'); const c=catOf(s); return c&&c.u?c.u:(RXWP.front?'':RXWP.home)+'#oferta-'+s; }
function rxHydrate(root){
  if(!root) return;
  root.querySelectorAll('template[data-rx]').forEach(t=>{ const f=RXH[t.dataset.rx]; if(!f) return; try{ t.insertAdjacentHTML('beforebegin', f(t)); }catch(e){ console.warn('Rolmax', t.dataset.rx, e); } t.remove(); });
  root.querySelectorAll('[data-rxv="total"]').forEach(e=>e.textContent=total);
  root.querySelectorAll('[data-rxv="news"]').forEach(e=>e.textContent=NEWS_ITEMS().length);
  root.querySelectorAll('[data-count="total"]').forEach(e=>e.dataset.count=total);
}
function rxRestoreHome(app){
  window.__rxRestoring=1;
  app.innerHTML=window.RX_HOME||'';
  rxHydrate(app);
  if(window.elementorFrontend && elementorFrontend.elementsHandler && window.jQuery){
    jQuery(app).find('.elementor-element').each((i,el)=>{ try{ elementorFrontend.elementsHandler.runReadyTrigger(jQuery(el)); }catch(e){} });
  }
  window.__rxRestoring=0;
}
/* Stare linki z podglądu (#maszyna-…, #oferta…) → prawdziwe adresy. Zwraca true, gdy przekierowuje. */
function rxGo(){
  const h0=location.hash.slice(1); let go='';
  if(/^(usluga-|kontakt$|aktualnosci$|galeria$)/.test(h0)&&RXWP.urls&&RXWP.urls[h0]){ location.replace(RXWP.urls[h0]); return true; }
  if(/^maszyna-/.test(h0)) go=MU(h0.slice(8)); else if(h0==='oferta') go=CU(''); else if(/^oferta-/.test(h0)&&h0!=='oferta-home') go=CU(h0.slice(7));
  if(go&&go.indexOf('#')<0){ location.replace(go); return true; }
  return false;
}
/* Linki dorysowane przez JavaScript (menu, kafelki) też dostają prawdziwe adresy. */
function rxFixLinks(root){ (root||document).querySelectorAll('a[href^="#"]').forEach(a=>{ const u=RXWP.urls&&RXWP.urls[a.getAttribute('href').slice(1)]; if(u) a.setAttribute('href',u); }); }
function rxBoot(){
  if(rxGo()) return;
  new MutationObserver(()=>{ clearTimeout(window.__rxl); window.__rxl=setTimeout(()=>rxFixLinks(),30); }).observe(document.body,{childList:true,subtree:true});
  setTimeout(()=>rxFixLinks(),0);
  const app=$('#app'); window.RX_HOME=app.innerHTML; rxHydrate(app);
  const h=location.hash.slice(1);
  if(RXWP.front){ if(!h||h==='home'||document.getElementById(h)){ app.dataset.view='home'; mountHome(); animate(); } }
  else { app.dataset.view='wp'; mountHome(); animate(); if(document.getElementById('nhx')) mountNhx(); if(document.querySelector('[data-rx-view="kontakt"]')) mountContact(); }
  if(document.body.classList.contains('rx-oferta')) document.querySelectorAll('[data-mega="oferta"]').forEach(li=>li.classList.add('is-active'));
}
/* Poza stroną główną linki z # (podstrony projektu) prowadzą na stronę główną z tą kotwicą. */
if(!RXWP.front) document.addEventListener('click',e=>{
  const a=e.target.closest('a[href^="#"]'); if(!a) return;
  const h=a.getAttribute('href');
  if(h==='#'||h==='#top'||a.matches('.hdr-drive,[data-drive],[data-sell]')||a.closest('.dr-modal,.lang-box,#navPanel .np-x')) return;
  if(document.getElementById(h.slice(1))&&h!=='#home') return;
  e.preventDefault(); e.stopImmediatePropagation(); location.href=RXWP.home+(h==='#home'?'':h);
},true);
/* Edytor Elementora: po każdej zmianie widżetu Rolmax odśwież kafelki i efekty. */
if(window.jQuery) jQuery(window).on('elementor/frontend/init',()=>{
  if(!window.elementorFrontend||!elementorFrontend.isEditMode||!elementorFrontend.isEditMode()) return;
  elementorFrontend.hooks.addAction('frontend/element_ready/global',$s=>{
    if(window.__rxRestoring) return; const el=$s&&$s[0]; if(!el||!/(^| )elementor-widget-rx_/.test(el.className)) return;
    rxHydrate(el); clearTimeout(window.__rxm); window.__rxm=setTimeout(()=>{ try{ mountHome(); animate(); }catch(e){ console.warn(e); } },150);
  });
});
