const IMG = it => it.img || `${RXT}assets/img/p_${it.s}.webp`;
const BADGE = it => it.new?`<em class="badge">${it.new}</em>`:'';
const PH = it => it.photo?' class="ph"':'';
const SVC = [
  {s:'serwis', n:'Serwis', tag:'24/7 w żniwa', img:''+RXT+'assets/img/s_serwis.webp',
   d:'Autoryzowany Serwis New Holland. Naprawy gwarancyjne i pogwarancyjne ciągników, kombajnów, pras i ładowarek — także CASE i STEYR.',
   li:['Serwis gwarancyjny i pogwarancyjny','Naprawy u klienta — w polu','Service Plus — przedłużona ochrona','W sezonie żniwnym czynny 24/7']},
  {s:'czesci', n:'Części', tag:'4 oddziały + sklep online', img:''+RXT+'assets/img/s_czesci.webp',
   d:'Oryginalne części zamienne New Holland i zamienniki do maszyn wszystkich zachodnich marek. Zakupy w oddziale, telefonicznie i online.',
   li:['Oryginalne części CNH','Zamienniki: Case, MF, Fendt, John Deere, Unia, Kverneland','Nawigacje rolnicze','Sklep: rolmax-sklep.pl']},
  {s:'finansowanie', n:'Finansowanie', tag:'CNH Capital', img:''+RXT+'assets/img/s_finansowanie.webp',
   d:'Fabryczne finansowanie CNH Capital: pożyczka, leasing operacyjny i finansowy, finansowanie pomostowe dla inwestycji z dotacją UE.',
   li:['Wpłata wstępna od 0%','Okres od 12 do 96 miesięcy','Możliwość finansowania VAT','Raty miesięczne, kwartalne, roczne']},
  {s:'likwidacja-szkod', n:'Likwidacja szkód', tag:'Rozliczenie bezgotówkowe', img:''+RXT+'assets/img/s_likwidacja-szkod.webp',
   d:'Zweryfikujemy wycenę ubezpieczyciela, skompletujemy dokumentację i naprawimy maszynę w możliwie najkrótszym czasie.',
   li:['Weryfikacja wyceny ubezpieczyciela','Kompletna dokumentacja szkody','Rozliczenie bezgotówkowe z TU','Szybka i fachowa naprawa']},
  {s:'rolnictwo-precyzyjne', n:'Rolnictwo precyzyjne', tag:'New Holland PLM', img:''+RXT+'assets/img/s_rolnictwo-precyzyjne.webp',
   d:'Systemy prowadzenia i automatyzacji New Holland PLM: nawigacja, automatyczne kierowanie, ISOBUS i telematyka — mniej nakładek, niższe koszty.',
   li:['Automatyczne prowadzenie','ISOBUS i telematyka','Analiza danych z pola','Mniejsze zużycie paliwa i środków']},
];
const BR = [
  {n:'Świdnik', a:'ul. Piasecka 208, 21-040 Świdnik', tag:'Siedziba',
   d:[['Sprzedaż maszyn','Pon.–Pt. 8:00–16:00',['81 723 69 60','606 363 398','606 815 418'],'rolmax@rolmax.net.pl'],
      ['Dział części','Pon.–Pt. 7:00–16:00 · Sob. 8:00–14:00*',['81 721 67 85','662 032 735'],'swidnik@rolmax-sklep.pl'],
      ['Serwis','Pon.–Pt. 7:00–16:00 · żniwa 24/7',['81 723 69 54','509 497 101'],'serwis@rolmax.net.pl']]},
  {n:'Miączyn', a:'Miączyn 59, 22-455 Miączyn', tag:'Oddział',
   d:[['Sprzedaż maszyn','Pon.–Pt. 8:00–16:00',['84 639 71 86','606 363 398'],'rolmax@rolmax.net.pl'],
      ['Dział części','Pon.–Pt. 7:00–16:00 · Sob. 8:00–14:00*',['84 639 71 86','513 028 188'],'miaczyn@rolmax.net.pl'],
      ['Serwis','Pon.–Pt. 7:00–15:00 · żniwa 24/7',['84 639 71 86','723 405 408'],'miaczyn@rolmax.net.pl']]},
  {n:'Rudnik', a:'Rudnik Kolonia 74, 23-212 Wilkołaz', tag:'Oddział',
   d:[['Sprzedaż maszyn','Pon.–Pt. 8:00–16:00',['504 044 574','606 363 398'],'rolmax@rolmax.net.pl'],
      ['Dział części','Pon.–Pt. 7:00–16:00',['81 821 01 11','504 046 686'],'rudnik@rolmax.net.pl']]},
  {n:'Białka', a:'Białka 50c, 21-300 Radzyń Podlaski', tag:'Oddział',
   d:[['Sprzedaż maszyn','Pon.–Pt. 8:00–16:00',['506 215 663','606 363 398'],'rolmax@rolmax.net.pl'],
      ['Dział części','Pon.–Pt. 8:00–16:00',['781 809 702'],'bialka@rolmax.net.pl']]},
];
const NEWS = [
  ['02.11.2026','Akcja promocyjna — listopad 2026','Do końca miesiąca lub do wyczerpania stanów magazynowych obowiązują ceny promocyjne na wybrane komponenty.'],
  ['06.10.2026','Dział części nieczynny w soboty','W sezonie jesienno-zimowym, aż do końca lutego, sklepy stacjonarne nie pracują w soboty. Zapraszamy od poniedziałku do piątku.'],
  ['13.08.2026','T5, T6, T7 — stworzone do ciężkiej pracy','Ciągniki New Holland w atrakcyjnych warunkach finansowania. Zapytaj doradcę o szczegóły oferty.'],
];
const GAL = ['Pokazy polowe Świdnik 2024','Targi Rolnicze AGRO-PARK 2024','Sitno 2023','Dni otwarte Rudnik 2023','AgroPark Lublin 2023','Sitno 2022'];
const total = RX.reduce((a,c)=>a+c.items.length,0);
const $ = s => document.querySelector(s);
const catOf = s => RX.find(c=>c.s===s);
const findProd = s => { for(const c of RX){const i=c.items.find(x=>x.s===s); if(i) return [c,i];} return [];};
const cap = t => t.charAt(0)+t.slice(1).toLowerCase();

/* ---------- mega panels (left selector + right tiles) ---------- */
function megaOferta(side, main, cols){
  side.innerHTML = RX.map((c,i)=>`<button data-c="${c.s}" class="${i?'':'on'}">${c.c}</button>`).join('');
  const show = s => { const c=catOf(s);
    side.querySelectorAll('button').forEach(b=>b.classList.toggle('on',b.dataset.c===s));
    main.innerHTML = `<div class="mega-head"><h3>${c.c}</h3><a href="${CU(c.s)}">Zobacz wszystkie →</a></div>
      <div class="mega-grid" ${cols?`style="grid-template-columns:repeat(${cols},1fr)"`:''}>${c.items.map((it,k)=>`<a class="tile" style="animation-delay:${k*30}ms" href="${MU(it.s)}">${BADGE(it)}<img loading="lazy"${PH(it)} src="${IMG(it)}" alt="New Holland ${it.n}"><span>${it.n}</span></a>`).join('')}</div>`;
    if(main.id==='megaOfertaMain' && typeof megaLimit==='function') megaLimit();
  };
  side.querySelectorAll('button').forEach(b=>{ b.addEventListener('mouseenter',()=>show(b.dataset.c)); b.addEventListener('click',()=>show(b.dataset.c)); });
  show(RX[0].s);
  return show;
}
function megaLimit(){} /* wszystkie miniatury widoczne, panel przewija się w środku */
function megaUslugi(side, main){
  side.innerHTML = SVC.map((c,i)=>`<button data-c="${c.s}" class="${i?'':'on'}">${c.n}<small>${c.tag}</small></button>`).join('') +
    `<button onclick="location.href='https://www.rolmax-sklep.pl/'">Sklep internetowy<small>↗</small></button>`;
  const show = s => { const c=SVC.find(x=>x.s===s);
    side.querySelectorAll('button[data-c]').forEach(b=>b.classList.toggle('on',b.dataset.c===s));
    main.innerHTML = `<div class="svc-panel"><img src="${c.img}" alt="${c.n} Rolmax"><div><h3>${c.n}</h3><p>${c.d}</p><ul>${c.li.map(l=>`<li>${l}</li>`).join('')}</ul><a class="btn btn-blue" href="#usluga-${c.s}">Przejdź do usługi</a></div></div>`;
  };
  side.querySelectorAll('button[data-c]').forEach(b=>{ b.addEventListener('mouseenter',()=>show(b.dataset.c)); b.addEventListener('click',()=>show(b.dataset.c)); });
  show(SVC[0].s);
}
megaOferta($('#megaOfertaSide'), $('#megaOfertaMain'));
megaLimit(); addEventListener('resize',()=>{const g=$('#megaOfertaMain .mega-grid'); if(g) delete g.dataset.all; megaLimit();});
$('[data-mega="oferta"]')?.addEventListener('mouseenter',()=>requestAnimationFrame(megaLimit));
megaUslugi($('#megaUslugiSide'), $('#megaUslugiMain'));

/* ---------- Części: kategorie sklepu rolmax-sklep.pl ---------- */
const SHOP_URL='https://www.rolmax-sklep.pl/';
const SHOP=[{"n":"Części do ciągników","h":"proba,c153.html","p":0,"t":[["Lusterka","lusterka,c57.html","https://www.rolmax-sklep.pl/img/products/10/43/88/2_med.jpg"],["Kategoria IMPORT","czesci-do-ciagnikow-kramp,c913.html","https://www.rolmax-sklep.pl/img/products/24/57/98/8/1_med.jpg"],["Inne do ciągników","inne-do-ciagnikow,c857.html","https://www.rolmax-sklep.pl/img/products/24/07/18/4/1_med.jpg"],["Układ elektryczny","elektryka,c60.html","https://www.rolmax-sklep.pl/img/products/10/35/88/1_med.jpg"],["Układ kierowniczy","uklad-kierowniczy,c62.html","https://www.rolmax-sklep.pl/img/products/10/51/09/1_med.jpg"],["Sprzęgła","sprzegla,c64.html","https://www.rolmax-sklep.pl/img/products/91/08/68/2_med.jpg"],["Układ hamulcowy","uklad-hamulcowy,c68.html","https://www.rolmax-sklep.pl/img/products/10/50/50/1_med.jpg"],["Układ chłodzenia","uklad-chlodzenia,c70.html","https://www.rolmax-sklep.pl/img/products/10/52/47/1_med.jpg"],["Układ hydrauliczny","uklad-hydrauliczny,c74.html","https://www.rolmax-sklep.pl/img/products/87/05/47/1_med.jpg"],["Układ paliwowy","uklad-paliwowy,c82.html","https://www.rolmax-sklep.pl/img/products/90/96/89/1_med.jpg"],["Trzypunktowy układ zawieszenia","uklad-zawieszenia,c90.html","https://www.rolmax-sklep.pl/img/products/99/87/72/1_med.jpg"],["Silnik","silnik,c102.html","https://www.rolmax-sklep.pl/img/products/11/79/45/3/1_med.jpg"],["Skrzynia biegów","skrzynia-biegow,c133.html","https://www.rolmax-sklep.pl/img/products/90/12/99/2_med.jpg"],["Części kabiny","czesci-kabiny,c147.html","https://www.rolmax-sklep.pl/img/products/24/61/36/9/1_med.jpg"],["Przedni most","przedni-most,c152.html","https://www.rolmax-sklep.pl/img/products/85/36/36/1_med.jpg"],["Układ pneumatyczny, sprężarki","uklad-pneumatyczny-sprezarki,c155.html","https://www.rolmax-sklep.pl/img/products/85/77/86/1_med.jpg"],["Osprzęt roboczy","osprzet-roboczy,c203.html","https://www.rolmax-sklep.pl/img/products/87/91/97/1_med.jpg"],["Pozostałe XL","pozostale-xl,c914.html","https://www.rolmax-sklep.pl/img/products/24/48/24/5/3_med.jpg"]]},{"n":"Części do kombajnów","h":"czesci-do-kombajnow,c29.html","p":0,"t":[["Pasy do kombajnów","pasy-do-kombajnow,c31.html","https://www.rolmax-sklep.pl/img/products/87/64/39/1_med.jpg"],["Części do młocarni","cepy-mlocarni,c41.html","https://www.rolmax-sklep.pl/img/products/87/30/86/1_med.jpg"],["Części do Hederu","czesci-do-hederu,c164.html","https://www.rolmax-sklep.pl/img/products/87/37/07/1_med.jpg"],["Części do MacDon","czesci-do-makdon,c858.html",""],["Części do sieczkarni","czesci-do-sieczkarni,c171.html","https://www.rolmax-sklep.pl/img/products/91/08/63/5_med.jpg"],["Części do wytrząsaczy","czesci-do-wytrzasaczy,c175.html","https://www.rolmax-sklep.pl/img/products/87/21/20/1_med.jpg"],["Części do podajników","czesci-do-podajnikow,c179.html","https://www.rolmax-sklep.pl/img/products/10/05/27/0/1_med.jpg"],["Pozostałe","pozostale,c185.html","https://www.rolmax-sklep.pl/img/products/87/18/59/1_med.jpg"]]},{"n":"Części do maszyn budowlanych","h":"czesci-do-maszyn-budowlanych,c206.html","p":1,"t":[["Chłodnica oleju New Holland LB 85805957 85817256","chlodnica-oleju-new-holland-lb-85805957-85817256,id853498.html","https://www.rolmax-sklep.pl/img/products/85/34/98/1_med.jpg"],["Czujnik NOX New Holland B100 L234 CASE 580ST 47582723 CNH","czujnik-nox-new-holland-b100-l234-case-580st-47582723,id1013326.html","https://www.rolmax-sklep.pl/img/products/10/13/32/6/4_med.jpg"],["Czujnik termostat New Holland FIAT Kobelco Hitachi 76032581 CNH","przel-termostat-76032581,id1329790.html","https://www.rolmax-sklep.pl/img/products/13/29/79/0/4_med.jpg"],["Czujnik wody w paliwie New Holland CASE 87612475 CNH","czujnik-new-holland-case-87612475,id1013882.html","https://www.rolmax-sklep.pl/img/products/10/13/88/2/5_med.jpg"],["Drzwi New Holland L221 48052770 CNH","drzwi-new-holland-48052770,id1027522.html","https://www.rolmax-sklep.pl/img/products/10/27/52/2/5_med.jpg"],["Elektrozawór New Holland LB 85812017 CNH","zawor-elektromagnet,id105790.html","https://www.rolmax-sklep.pl/img/products/10/57/90/4_med.jpg"],["Filtr oleju Hydrauliki New Holland LM TH 84497564 CNH","filtr-oleju-hydrauliki-84497564,id1034847.html","https://www.rolmax-sklep.pl/img/products/10/34/84/7/4_med.jpg"]]},{"n":"Części do Pras","h":"czesci-do-pras,c139.html","p":1,"t":[["Czujnik owijania siatką New Holland BR 87019854 CNH","czujnik-owijania-siatka-new-holland-87019854,id483643.html","https://www.rolmax-sklep.pl/img/products/48/36/43/1_med.jpg"],["Dźwignia supłacza prasa Claas 808338 JAG58-0056","dzwignia-suplacza-jag58-0056,id104471.html","https://www.rolmax-sklep.pl/img/products/10/44/71/1_med.jpg"],["Iglica John Deere Prasy DC14818","iglica-john-deere-prasy-dc14818,id103940.html","https://www.rolmax-sklep.pl/img/products/10/39/40/1_med.jpg"],["Iglica metalowa John Deere DC14817","iglica-metalowa-john-deere-dc14817-03,id1036838.html","https://www.rolmax-sklep.pl/img/products/10/36/83/8/2_med.jpg"],["Iglica prasy Claas Dominant 810840","iglica-dominant,id103753.html","https://www.rolmax-sklep.pl/img/products/10/37/53/1_med.jpg"],["Koło łańcucha podajnika 87641197 New Holland CNH","kolo-lancucha-podajnika-87641197-new-holland-cnh,id869267.html","https://www.rolmax-sklep.pl/img/products/86/92/67/5_med.jpg"],["Koło łańcuchowe 47615330 New Holland Case CNH","kolo-lancuchowe-47615330-new-holland-case-cnh,id869320.html","https://www.rolmax-sklep.pl/img/products/86/93/20/1_med.jpg"]]},{"n":"Nawigacje rolnicze","h":"nawigacje-rolnicze-do-ciagnika,c161.html","p":1,"t":[["Zestaw automatycznego prowadzenia XCN 1050 z NAV 900","zestaw-automatycznego-prowadzenia-xcn750-z-nav-500-trimble,id2461233.html","https://www.rolmax-sklep.pl/img/products/24/61/23/3/4_med.jpg"],["Zestaw automatycznego prowadzenia XCN750 z NAV 500 Trimble","zestaw-automatycznego-prowadzenia-xcn750-z-nav-500-trimble,id2461232.html","https://www.rolmax-sklep.pl/img/products/24/61/23/2/4_med.jpg"],["Zestaw EZ-Pilot Pro do monitora IntelliView","zestaw-do-automatycznego-kierowania-ez-pilot-pro-do-monitora-intelliview-iv,id907732.html","https://www.rolmax-sklep.pl/img/products/90/77/32/5_med.jpg"],["FJD Easydig G21 2D Excavator Guidance System","fjd-easydig-g21-2d-excavator-guidance-system,id2448679.html","https://www.rolmax-sklep.pl/img/products/24/48/67/9/5_med.jpg"],["Nawigacja rolnicza FLEETPRO F12.6 RTK 1,5cm","nawigacja-rolnicza-rtk-2-5cm-fleetpro-f12-6,id105832.html","https://www.rolmax-sklep.pl/img/products/10/58/32/2_med.jpg"],["Nawigacja rolnicza FLEETPRO F10.6 RTK 1,5cm","nawigacja-rolnicza-fleetpro-f10-6-rtk-2-5cm,id1020764.html","https://www.rolmax-sklep.pl/img/products/10/20/76/4/1_med.jpg"],["Wyświetlacz XCN-1050","nawigacja-rolnicza-xcn-1050-wyswietlacz-trimble,id877513.html","https://www.rolmax-sklep.pl/img/products/87/75/13/1_med.jpg"],["Monitor XCN-1050 z aplikacją Precision-IQ","monitor-xcn-1050-z-aplikacja-precision-iq-nr-seryjny-6232216652,id2448642.html","https://www.rolmax-sklep.pl/img/products/24/48/64/2/4_med.jpg"]]},{"n":"Uprawa ziemi","h":"uprawa-ziemi,c47.html","p":0,"t":[["Części do opryskiwaczy","czesci-do-opryskiwaczy,c156.html","https://www.rolmax-sklep.pl/img/products/86/24/12/1_med.jpg"],["New Holland / Overum / Kongskilde","overum,c48.html","https://www.rolmax-sklep.pl/img/products/55/49/12/1_med.jpg"],["Unia","unia,c49.html","https://www.rolmax-sklep.pl/img/products/99/84/9/1_med.jpg"],["Kverneland","kverneland,c52.html","https://www.rolmax-sklep.pl/img/products/81/16/78/1_med.jpg"],["Vogel & Noot","vogel-noot,c53.html","https://www.rolmax-sklep.pl/img/products/75/23/61/1_med.jpg"],["Śruby i nakrętki","sruby,c76.html","https://www.rolmax-sklep.pl/img/products/10/06/63/0/2_med.jpg"],["Mandam","mandam,c78.html","https://www.rolmax-sklep.pl/img/products/10/11/75/1_med.jpg"],["Kuhn","kuhn,c79.html","https://www.rolmax-sklep.pl/img/products/86/39/00/1_med.jpg"],["Maschio","maschio,c86.html","https://www.rolmax-sklep.pl/img/products/10/00/68/2_med.jpg"],["Fiona","fiona,c87.html","https://www.rolmax-sklep.pl/img/products/10/27/41/1_med.jpg"],["Amazone","amazone,c88.html","https://www.rolmax-sklep.pl/img/products/86/51/95/1_med.jpg"],["Lemken","lemken,c92.html","https://www.rolmax-sklep.pl/img/products/86/37/87/1_med.jpg"],["Grégoire Besson","gr-goire-besson,c93.html","https://www.rolmax-sklep.pl/img/products/10/34/52/1_med.jpg"],["Rabe","rabe,c154.html","https://www.rolmax-sklep.pl/img/products/86/45/06/1_med.jpg"],["Horsch","horsch,c157.html","https://www.rolmax-sklep.pl/img/products/86/48/79/1_med.jpg"],["Köckerling","kockerling,c158.html","https://www.rolmax-sklep.pl/img/products/86/61/37/1_med.jpg"],["Technika nawożenia","technika-nawozenia,c159.html",""],["Kosiarki","kosiarki,c160.html","https://www.rolmax-sklep.pl/img/products/87/12/67/1_med.jpg"],["Kverneland Group","kverneland-group,c213.html","https://www.rolmax-sklep.pl/img/products/17/67/68/9/1_med.jpg"],["Uprawa okopowych","uprawa-okopowych,c217.html","https://www.rolmax-sklep.pl/img/products/90/95/89/1_med.jpg"]]},{"n":"Akcesoria","h":"akcesoria,c50.html","p":0,"t":[["Linki holownicze","linki-holownicze,c916.html",""],["Oleje i smary","oleje,c5.html","https://www.rolmax-sklep.pl/img/products/85/75/00/2_med.jpg"],["Usługi","uslugi,c202.html",""],["Zabawki","zabawki,c113.html","https://www.rolmax-sklep.pl/img/products/24/61/39/7/3_med.jpg"],["Gaśnice","gasnice,c51.html","https://www.rolmax-sklep.pl/img/products/75/23/01/1_med.jpg"],["Kamery i monitory","kamery-i-monitory,c254.html","https://www.rolmax-sklep.pl/img/products/24/48/56/6/2_med.jpg"],["Oświetlenie","oswietlenie,c112.html","https://www.rolmax-sklep.pl/img/products/24/45/63/7/1_med.jpg"],["Katalogi części i instrukcje obsługi","instrukcje-obslugi,c116.html","https://www.rolmax-sklep.pl/img/products/10/21/87/1_med.jpg"],["Narzędzia","klucze-narzedzia-srubokrety-zestawy,c120.html","https://www.rolmax-sklep.pl/img/products/98/46/8/1_med.jpg"],["Obciążenia, balasty","obciazenia-balasty,c127.html","https://www.rolmax-sklep.pl/img/products/10/57/48/1_med.jpg"],["Farby, spraye i lakiery","farby-spraye-i-lakiery,c136.html","https://www.rolmax-sklep.pl/img/products/85/67/72/7_med.jpg"],["Wałki WOM","walki-wom,c137.html","https://www.rolmax-sklep.pl/img/products/24/61/34/4/2_med.jpg"],["Smarownice","smarownice,c138.html","https://www.rolmax-sklep.pl/img/products/90/57/44/1_med.jpg"],["Pasy transportowe","pasy-transportowe,c140.html","https://www.rolmax-sklep.pl/img/products/10/14/22/1_med.jpg"],["Chemia","chemia,c141.html","https://www.rolmax-sklep.pl/img/products/75/64/74/1_med.jpg"]]},{"n":"Pozostałe","h":"comarch,c205.html","p":0,"t":[["Części do New Holland CASE Steyr","towary-cnh,c252.html","https://www.rolmax-sklep.pl/img/products/18/70/35/6/1_med.jpg"],["Opony rolnicze","opony-rolnicze,c193.html","https://www.rolmax-sklep.pl/img/products/10/28/90/1_med.jpg"],["Łożyska","lozyska,c208.html","https://www.rolmax-sklep.pl/img/products/87/47/40/1_med.jpg"],["Uszczelniacze","uszczelniacze,c209.html","https://www.rolmax-sklep.pl/img/products/90/38/75/1_med.jpg"],["Filtry","filtry,c212.html","https://www.rolmax-sklep.pl/img/products/10/13/75/3/1_med.jpg"],["Łańcuchy","lancuchy,c214.html","https://www.rolmax-sklep.pl/img/products/90/45/77/1_med.jpg"]]}];
function megaCzesci(side, main){
  side.innerHTML = SHOP.map((c,i)=>`<button data-i="${i}" class="${i?'':'on'}">${c.n}</button>`).join('') +
    `<button onclick="window.open(SHOP_URL,'_blank')">Cały sklep online<small>↗</small></button>`;
  const show = i => { const c=SHOP[i];
    side.querySelectorAll('button[data-i]').forEach(b=>b.classList.toggle('on',+b.dataset.i===i));
    main.innerHTML = `<div class="mega-head"><h3>${c.n}</h3><a href="${SHOP_URL+c.h}" target="_blank" rel="noopener">Zobacz w sklepie →</a></div>
      <div class="mega-grid">${c.t.map((x,k)=>`<a class="tile shop-tile${c.p?' is-prod':''}" style="animation-delay:${k*30}ms" href="${SHOP_URL+x[1]}" target="_blank" rel="noopener">${x[2]?`<img loading="lazy" src="${x[2]}" alt="${x[0]}" onerror="this.outerHTML='<i class=\\'shop-noimg\\'></i>'">`:'<i class="shop-noimg"></i>'}<span>${x[0]}</span></a>`).join('')}</div>`;
  };
  side.querySelectorAll('button[data-i]').forEach(b=>{ b.addEventListener('mouseenter',()=>show(+b.dataset.i)); b.addEventListener('click',()=>show(+b.dataset.i)); });
  show(0);
}
megaCzesci($('#megaCzesciSide'), $('#megaCzesciMain'));
/* Finansowanie fabryczne: lista 3 stron CNH Capital tuż pod zakładką */
(()=>{const li=document.querySelector('.nav-cnh'); if(!li) return; const dd=li.querySelector('.cnh-mega');
 const place=()=>{ const w=li.closest('.wrap')||document.body, r=li.getBoundingClientRect(), wr=w.getBoundingClientRect(); let x=r.left-wr.left+r.width/2-170; x=Math.max(0,Math.min(x,wr.width-340)); dd.style.left=x+'px'; };
 li.addEventListener('mouseenter',place); li.addEventListener('click',place,true); addEventListener('resize',place); })();
document.querySelectorAll('[data-mega]').forEach(li=>{
  let t, ot=0; const open=()=>{clearTimeout(t); ot=Date.now();document.querySelectorAll('[data-mega]').forEach(x=>x!==li&&x.classList.remove('open'));li.classList.add('open')};
  const close=()=>{t=setTimeout(()=>li.classList.remove('open'),180)};
  if(matchMedia('(hover: hover)').matches){ li.addEventListener('mouseenter',open); li.addEventListener('mouseleave',close); }
  const tb=li.querySelector(':scope>button'); if(tb) tb.addEventListener('click',()=>{ if(Date.now()-ot<400) return; li.classList.contains('open')?li.classList.remove('open'):open(); });
  /* przewinięcie listy do końca kółkiem → menu się zamyka, strona przewija się dalej */
  const inner=li.querySelector('.mega-inner');
  if(inner) inner.addEventListener('wheel',e=>{ if(!li.classList.contains('open')) return; if(Date.now()<megaFwd.until) return;
    const sc=e.target.closest('.mega-main'); const dy=e.deltaY; if(!dy) return;
    const atEnd=!sc||sc.scrollHeight<=sc.clientHeight+1||(dy>0&&sc.scrollTop+sc.clientHeight>=sc.scrollHeight-1)||(dy<0&&sc.scrollTop<=0);
    if(atEnd){ e.preventDefault(); megaFwd.go(dy); clearTimeout(t); li.classList.remove('open'); setTimeout(()=>li.querySelectorAll('.mega-main').forEach(m=>m.scrollTop=0),320); }
  },{passive:false});
});
/* po zamknięciu menu kółko od razu przewija stronę (bez ruszania myszką) — przekazujemy ruch kółka do strony */
const megaFwd={until:0, go(dy){ this.until=Date.now()+450; window.scrollBy({top:dy,behavior:'instant'}); }};
addEventListener('wheel',e=>{ if(Date.now()<megaFwd.until && !e.ctrlKey){ e.preventDefault(); megaFwd.go(e.deltaMode===1?e.deltaY*40:e.deltaY); } },{passive:false,capture:true});
/* zamknij menu przy przewijaniu strony, gdy kursor nie jest nad panelem */
addEventListener('wheel',e=>{ if(e.target.closest&&e.target.closest('.mega-inner')) return; document.querySelectorAll('[data-mega].open').forEach(x=>x.classList.remove('open')); },{passive:true});
$('#fOferta').innerHTML = RX.map(c=>`<li><a href="${CU(c.s)}">${c.c}</a></li>`).join('');
$('#fUslugi').innerHTML = SVC.map(c=>`<li><a href="#usluga-${c.s}">${c.n}</a></li>`).join('') + `<li><a href="https://www.rolmax-sklep.pl/">Sklep internetowy</a></li><li><a href="https://agriculture.newholland.com/pl-pl/europe/uslugi-i-rozwiazania/konfigurator">Konfigurator NH</a></li>`;

/* ---------- views ---------- */
function home(){ return `
<div class="hero-pin" id="heroPin">
<section class="hero" id="heroSec">
  <div class="hero-frame" aria-hidden="true"></div>
  <div class="hero-badge" aria-hidden="true"><span class="eyebrow">Napędzani pasją</span><b class="chrome-sheen">od 1997</b></div>
  <video autoplay muted loop playsinline poster="${RXT}assets/poster.jpg"><source src="${RXT}assets/hero.webm" type="video/webm"><source src="${RXT}assets/hero.mp4" type="video/mp4"></video>
  <div class="wrap">
    <div class="reveal">
      <div class="eyebrow">Autoryzowany Dealer · Lubelszczyzna</div>
      <h1 class="display" style="margin-top:18px"><span class="chrome-sheen hx-l">Klasa premium</span><span class="nh chrome hx-r">New Holland</span></h1>
      <p>Od 1997 roku dostarczamy gospodarstwom Lubelszczyzny maszyny jednej z najbardziej prestiżowych marek rolniczych świata — z pełnym serwisem, częściami i finansowaniem w jednym miejscu.</p>
      <div class="actions"><a class="btn btn-chrome" href="${CU('')}">Poznaj ofertę</a><a class="btn btn-ghost" href="#usluga-serwis">Serwis 24/7 w żniwa</a></div>
    </div>
    <a href="#jubileusz" class="anniv chrome-frame reveal">
      <div class="num chrome-sheen">30</div>
      <div class="lbl chrome">lat Rolmax</div>
      <div class="yrs">1997 — 2027</div>
    </a>
  </div>
  <div class="scroll-cue" aria-hidden="true"></div>
</section>
</div>

${catWheelOn() ? catWheel() : ""}
<nav class="catstrip${catWheelOn()?' cw-hidden':''}" id="kategorie" aria-label="Kategorie maszyn"><div class="wrap">
  ${RX.filter(c=>c.items.length).map(c=>`<a href="${CU(c.s)}">${(it=>`<img${PH(it)} src="${IMG(it)}" alt="${c.c}">`)(c.items.find(x=>!x.photo)||c.items[0])}<span>${c.c}</span></a>`).join('')}
</div></nav>
${catWheelOn() ? "" : `<div class="cw-replay"><button onclick="replayWheel()">▶ Zobacz kategorie w trybie pokazu</button></div>`}

<section class="sec bg-steel" id="uslugi">
  <div class="wrap">
    <div class="sec-head reveal">
      <div><div class="eyebrow">Najważniejsze usługi</div><h2 class="display h2 chrome" style="margin-top:14px">Wszystko dla Twojej maszyny</h2></div>
      <p class="lead">Sprzedaż, serwis, części i finansowanie — kompletna obsługa w czterech oddziałach i online.</p>
    </div>
    <div class="svc-grid">
      ${SVC.map((c,i)=>`<div class="svc flip ${i<2?'wide':''}" style="--d:${i*110}ms" tabindex="0">
        <div class="flip-in">
          <div class="face front chrome-frame"><img src="${c.img}" alt="${c.n}"><div class="body"><span class="tag">${c.tag}</span><h3 class="chrome">${c.n}</h3><p>${c.d}</p><span class="more flip-hint">Najedź, aby zobaczyć więcej</span></div><a class="flip-link" href="#usluga-${c.s}" aria-label="${c.n} — szczegóły"></a></div>
          <div class="face back chrome-frame"><span class="tag">${c.tag}</span><h3 class="chrome">${c.n}</h3>
            <ul>${(c.li||[]).slice(0,3).map(x=>`<li>${x}</li>`).join('')}</ul>
            <div class="back-cta"><a class="btn btn-chrome" href="tel:+48817216785">Zadzwoń</a><a class="btn btn-ghost" href="#usluga-${c.s}">Szczegóły</a></div></div>
        </div></div>`).join('')}
      <a class="svc banner shop-banner chrome-frame reveal" href="https://www.rolmax-sklep.pl/">
        <img src="${RXT}assets/img/sklep-banner.webp" srcset="${RXT}assets/img/sklep-banner-1200.webp 1200w, ${RXT}assets/img/sklep-banner.webp 2172w" sizes="(max-width:900px) 100vw, 1300px" alt="Części i akcesoria do maszyn rolniczych — sklep Rolmax" loading="lazy" width="2172" height="724">
        <div class="body"><span class="tag">Online 24h</span><h3 class="chrome">Sklep internetowy</h3><p>Tysiące części i akcesoriów z wysyłką — rolmax-sklep.pl</p><span class="more">Przejdź do sklepu</span></div></a>
    </div>
  </div>
</section>

<section class="sec jubilee" id="jubileusz">
  <div class="wrap jub-grid">
    <div class="reveal">
      <div class="big30 chrome-sheen">30</div>
      <div class="big30-sub chrome">Lat · 1997 — 2027</div>
    </div>
    <div class="reveal">
      <div class="eyebrow">Jubileusz 2027</div>
      <h2 class="display h2 chrome" style="margin:14px 0 18px">30 lat z rolnikami Lubelszczyzny</h2>
      <p class="lead">W 2027 roku Rolmax obchodzi 30-lecie. Trzy dekady pracy, tysiące obsłużonych maszyn i zaufanie gospodarstw, które rosły razem z nami. Dziękujemy — i zapraszamy na jubileuszowy rok pełen wydarzeń, pokazów i ofert specjalnych.</p>
      <div class="stats">
        <div class="stat"><b class="chrome" data-count="30">0</b><span>lat doświadczenia</span></div>
        <div class="stat"><b class="chrome" data-count="4">0</b><span>oddziały w woj. lubelskim</span></div>
        <div class="stat"><b class="chrome" data-count="${total}">0</b><span>modeli New Holland w ofercie</span></div>
        <div class="stat"><b class="chrome">24/7</b><span>serwis w sezonie żniwnym</span></div>
      </div>
      <div class="timeline tl-draw" id="tlDraw"><span class="tl-spark" aria-hidden="true"></span>
        <div class="tl"><b class="chrome">1997</b><p>Założenie firmy Rolmax</p></div>
        <div class="tl"><b class="chrome">NH</b><p>Autoryzowany Dealer i Serwis New Holland</p></div>
        <div class="tl"><b class="chrome">4</b><p>Świdnik · Miączyn · Rudnik · Białka</p></div>
        <div class="tl"><b class="chrome">2027</b><p>Jubileusz 30-lecia</p></div>
      </div>
    </div>
  </div>
</section>

<div class="vb-pin" id="vbPin">
<section class="vband" id="vbSec" aria-label="New Holland — marka premium">
  <div class="vb-mask" aria-hidden="true"><svg id="vbSvg" width="100%" height="100%"><defs><mask id="vbM" maskUnits="userSpaceOnUse"><rect id="vbR" x="0" y="0" width="100%" height="100%" fill="#fff"/><g id="vbG"><text id="vbT" x="50%" y="50%" text-anchor="middle" dominant-baseline="central" fill="#000">NEW HOLLAND</text></g></mask></defs><rect x="0" y="0" width="100%" height="100%" fill="#030a1a" mask="url(#vbM)"/></svg><div class="vb-cue">Przewiń</div></div>
  <video autoplay muted loop playsinline data-start="8" poster="${RXT}assets/poster.jpg"><source src="${RXT}assets/hero.webm" type="video/webm"><source src="${RXT}assets/hero.mp4" type="video/mp4"></video>
  <div class="wrap reveal">
    <div class="eyebrow">New Holland Agriculture</div>
    <h2 class="display h2" style="margin-top:16px"><span class="chrome-sheen">Technologia.</span><br><span class="chrome">Prestiż. Niezawodność.</span></h2>
    <p class="lead" style="margin-top:20px">New Holland to marka premium, wybierana przez najbardziej wymagające gospodarstwa w Europie. Precyzja inżynierii, komfort kabin klasy luksusowej i inteligentne systemy PLM — teraz z lokalnym wsparciem Rolmax.</p>
    <div class="premium-points">
      <div class="pp chrome-frame"><b class="chrome">Inżynieria premium</b><p>Ciągniki T8 GENESIS™, T7 Heavy Duty i kombajny CR Revelation — flagowe konstrukcje marki.</p></div>
      <div class="pp chrome-frame"><b class="chrome">Komfort klasy lux</b><p>Kabiny Horizon™, konfigurowalne sterowanie i pełna łączność z gospodarstwem.</p></div>
      <div class="pp chrome-frame"><b class="chrome">Pewność inwestycji</b><p>Oryginalne części, autoryzowany serwis i fabryczne finansowanie CNH Capital.</p></div>
    </div>
  </div>
</section>
</div>

<section class="sec bg-steel" id="oferta-home">
  <div class="wrap">
    <div class="sec-head reveal">
      <div><div class="eyebrow">Oferta maszyn</div><h2 class="display h2 chrome" style="margin-top:14px">Wybierz kategorię</h2></div>
      <p class="lead">${total} modeli w 9 kategoriach. Najedź na kategorię po lewej, aby zobaczyć maszyny.</p>
    </div>
    <div class="explorer reveal"><div class="mega-side" id="exSide"></div><div class="mega-main" id="exMain"></div></div>
  </div>
</section>

<section class="vband" style="min-height:60vh" aria-label="Serwis w żniwa">
  <video autoplay muted loop playsinline data-start="3" poster="${RXT}assets/poster.jpg"><source src="${RXT}assets/hero.webm" type="video/webm"><source src="${RXT}assets/hero.mp4" type="video/mp4"></video>
  <div class="wrap reveal" style="text-align:left">
    <div class="eyebrow">Serwis Rolmax</div>
    <h2 class="display h2" style="margin-top:16px"><span class="chrome-sheen">W żniwa</span> <span class="chrome">jesteśmy 24/7</span></h2>
    <p class="lead" style="margin:18px 0 28px">Wiemy, że w rolnictwie nie można czekać do jutra. W sezonie żniwnym nasz serwis pracuje całą dobę.</p>
    <a class="btn btn-chrome" href="#usluga-serwis">Zgłoś serwis</a> &nbsp; <span style="font-family:var(--ff-display);font-size:1.4rem;letter-spacing:.08em" class="chrome">81 723 69 54 · 509 497 101</span>
  </div>
</section>

<div class="rail-pin" id="railPin">
<section class="sec bg-steel" id="nowosci">
  <div class="wrap">
    <div class="sec-head reveal"><div><div class="eyebrow">Nowości New Holland 2026/2027</div><h2 class="display h2 chrome" style="margin-top:14px">Najnowsze maszyny w ofercie</h2></div>
      <p class="lead">Oferta zsynchronizowana z katalogiem New Holland Polska — ${NEWS_ITEMS().length} nowych modeli i rozwiązań.</p></div>
    <div class="rail rail-auto reveal">${NEWS_ITEMS().map(it=>`<a class="rcard" href="${MU(it.s)}"><div class="rimg"><img src="${IMG(it)}" alt="New Holland ${it.n}">${BADGE(it)}</div><b>${it.n}</b><small>${it.pw}</small></a>`).join('')}</div>
  </div>
</section>
</div>

<section class="promo-strip" aria-label="Oferty specjalne">
  <div class="wrap promo-grid">
    ${PROMOS.map(p=>`<a class="promo chrome-frame reveal" href="${p.href}"><span class="tag">${p.tag}</span><b class="chrome">${p.t}</b><small>${p.d}</small></a>`).join('')}
  </div>
</section>

<section class="sec" id="blog-home" style="background:var(--navy-950)">
  <div class="wrap">
    <div class="sec-head reveal"><div><div class="eyebrow">Blog Rolmax</div><h2 class="display h2 chrome" style="margin-top:14px">Wiedza z pola i serwisu</h2></div><a class="btn btn-ghost" href="#blog">Wszystkie artykuły</a></div>
    <div class="news-grid">${BLOG.slice(0,3).map(blogCard).join('')}</div>
  </div>
</section>

<section class="sec" id="aktualnosci" style="background:var(--navy-950)">
  <div class="wrap">
    <div class="sec-head reveal"><div><div class="eyebrow">Aktualności</div><h2 class="display h2 chrome" style="margin-top:14px">Co nowego</h2></div><a class="btn btn-ghost" href="#aktualnosci">Wszystkie wpisy</a></div>
    <div class="news-grid">${NEWS.map((n,i)=>`<article class="news chrome-frame reveal" style="transition-delay:${i*90}ms"><time>${n[0]}</time><h3 class="chrome">${n[1]}</h3><p>${n[2]}</p><a class="more" href="#aktualnosci">Czytaj więcej →</a></article>`).join('')}</div>
  </div>
</section>

<section class="sec bg-steel" id="galeria">
  <div class="wrap">
    <div class="sec-head reveal"><div><div class="eyebrow">Galeria</div><h2 class="display h2 chrome" style="margin-top:14px">Rolmax w terenie</h2></div><a class="btn btn-ghost" href="#galeria">Wszystkie galerie</a></div>
    <div class="gal gal-collage" id="galC">${GAL.slice(0,5).map((g,i)=>`<figure data-i="${i}" tabindex="0" role="button" aria-label="Powiększ: ${g}"><div class="gph"><img src="${RXT}assets/img/g_${i}.webp" alt="${g}"></div><figcaption>${g}</figcaption><span class="gpol">${g}</span></figure>`).join('')}</div>
  </div>
</section>

<section class="sec" id="oddzialy" style="background:var(--navy-950)">
  <div class="wrap">
    <div class="sec-head reveal"><div><div class="eyebrow">Kontakt</div><h2 class="display h2 chrome" style="margin-top:14px">Nasze oddziały</h2></div><p class="lead">* W sezonie jesienno-zimowym (do końca lutego) działy części nie pracują w soboty.</p></div>
    <div class="branches br-v2 reveal"><div class="br-map chrome-frame" id="brMap"></div><div class="br-side"><div class="br-tabs" id="brTabs"></div></div><div class="br-dept" id="brPanel"></div></div>
  </div>
</section>`; }

function catPage(s){ const c=catOf(s); if(!c) return home(); return `
<section class="page-hero"><div class="wrap">
  <div class="crumbs"><a href="#home">Home</a><i>/</i><a href="${CU('')}">Oferta</a><i>/</i>${c.c}</div>
  <h1 class="display h2 chrome-sheen">${c.c}</h1>
  <p class="lead" style="margin-top:14px">${c.items.length} ${c.items.length===1?'model':'modeli'} New Holland · URL bez zmian dla Google: <code>/pl/maszyny/${c.s}</code></p>
</div></section>
<section class="sec" style="padding-top:60px"><div class="wrap"><div class="cat-grid">
  ${c.items.map((it,k)=>`<a class="pcard reveal" style="transition-delay:${k*40}ms" href="${MU(it.s)}">${BADGE(it)}<img${PH(it)} src="${IMG(it)}" alt="New Holland ${it.n}"><b>${it.n}</b><small>${it.pw?it.pw+' · ':''}${(it.new||it.own)?it.t:cap(it.t)}</small></a>`).join('')}
</div></div></section>`; }

function allOffer(){ return `
<section class="page-hero"><div class="wrap"><div class="crumbs"><a href="#home">Home</a><i>/</i>Oferta</div>
<h1 class="display h2 chrome-sheen">Oferta New Holland</h1><p class="lead" style="margin-top:14px">URL: <code>/pl/maszyny</code></p></div></section>
<section class="sec" style="padding-top:60px"><div class="wrap"><div class="explorer"><div class="mega-side" id="exSide"></div><div class="mega-main" id="exMain"></div></div></div></section>`; }

function prodPage(s){ const [c,it]=findProd(s); if(!it) return home(); const idx=c.items.indexOf(it);
  const rel=c.items.filter(x=>x!==it).slice(0,4); return `
<section class="page-hero"><div class="wrap">
  <div class="crumbs"><a href="#home">Home</a><i>/</i><a href="${CU('')}">Oferta</a><i>/</i><a href="${CU(c.s)}">${c.c}</a><i>/</i>${it.n}</div>
  <div class="product">
    <div class="stage chrome-frame reveal${it.photo?' photo':''}">${BADGE(it)}<img src="${IMG(it)}" alt="New Holland ${it.n}"></div>
    <div class="reveal">
      <div class="eyebrow">New Holland · ${c.c}</div>
      <h1 class="display chrome-sheen" style="margin-top:14px">${it.n}</h1>
      <p class="desc"${(it.new||it.own)?'':' data-nhdesc'}>${(it.new||it.own)?it.t:cap(it.t)+'…'}</p>${it.pw?`<p class="pw chrome">${it.pw}</p>`:''}${it.ask?'<p class="ask">Dostępność tej maszyny potwierdzi doradca Rolmax.</p>':''}
      <div class="actions"><a class="btn btn-chrome" href="#oddzialy">${it.ask?'Zapytaj o dostępność':'Zapytaj o cenę'}</a><a class="btn btn-ghost" href="#" data-drive="${it.s}">Umów pokaz DEMO</a>${it.br?`<a class="btn btn-blue" href="${it.br}" target="_blank" rel="noopener">Pobierz broszurę (PDF)</a>`:''}<a class="btn btn-ghost" href="https://agriculture.newholland.com/pl-pl/europe/uslugi-i-rozwiazania/konfigurator">Konfigurator</a><a class="btn btn-ghost" href="#usluga-finansowanie">Finansowanie</a></div>${NHX[it.s]?`<p class="nhx-jump">${NHX[it.s][0]?`<a class="more-link" href="#" data-nhgo="nhModels">${NHX[it.s][0]} ${plM(NHX[it.s][0])} do wyboru ↓</a>`:''}${NHX[it.s][1]?`<a class="more-link" href="#" data-nhgo="nhSpec">Pełna specyfikacja techniczna ↓</a>`:''}</p>`:(it.man?`<p style="margin-top:14px"><a class="more-link" href="${it.man}" target="_blank" rel="noopener">Pełna specyfikacja na stronie New Holland ↗</a></p>`:'')}
      <p style="margin-top:22px;color:var(--steel-500);font-size:.85rem">URL bez zmian: <code>/pl/maszyny/${c.s}/${it.s}</code></p>
    </div>
  </div>
</div></section>
${NHX[it.s]?`<div id="nhx" data-s="${it.s}"><div class="wrap"><div class="nhx-loading">Ładowanie danych technicznych…</div></div></div>`:''}
<section class="sec" style="padding-top:70px"><div class="wrap">
  <div class="sec-head"><h2 class="display chrome" style="font-size:2.4rem">Inne modele — ${c.c}</h2><a class="btn btn-ghost" href="${CU(c.s)}">Wszystkie</a></div>
  <div class="cat-grid">${rel.map(x=>`<a class="pcard" href="${MU(x.s)}">${BADGE(x)}<img${PH(x)} src="${IMG(x)}" alt="${x.n}"><b>${x.n}</b></a>`).join('')}</div>
</div></section>`; }

function svcPage(s){ const c=SVC.find(x=>x.s===s); if(!c) return home(); return `
<section class="hero" style="min-height:70vh"><img src="${c.img}" alt="" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;z-index:-2">
  <div class="wrap" style="grid-template-columns:1fr"><div class="reveal">
    <div class="crumbs"><a href="#home">Home</a><i>/</i>Usługi<i>/</i>${c.n}</div>
    <h1 class="display chrome-sheen" style="font-size:clamp(3rem,7vw,6rem)">${c.n}</h1>
    <p>${c.d}</p><span class="tag" style="font-family:var(--ff-display);letter-spacing:.2em;text-transform:uppercase">URL bez zmian: <code>/pl/uslugi/${c.s}</code></span>
  </div></div></section>
<section class="sec bg-steel"><div class="wrap" style="display:grid;grid-template-columns:1fr 1fr;gap:40px">
  <div class="reveal">${c.li.map(l=>`<div class="pp chrome-frame" style="margin-bottom:14px"><b class="chrome">${l}</b></div>`).join('')}</div>
  <div class="reveal"><h2 class="display chrome" style="font-size:2.6rem">Formularz kontaktowy</h2>
   <form class="dept" style="margin-top:20px;display:grid;gap:12px" onsubmit="event.preventDefault();this.innerHTML='<h4>Dziękujemy — to podgląd, formularz zostanie podpięty w WordPressie.</h4>'">
    <input placeholder="Imię i nazwisko" style="padding:14px;border-radius:10px;border:1px solid #33507f;background:#061430;color:#fff">
    <input placeholder="Telefon" style="padding:14px;border-radius:10px;border:1px solid #33507f;background:#061430;color:#fff">
    <textarea placeholder="${c.s==='finansowanie'?'Model maszyny':'Model maszyny / opis usterki'}" rows="4" style="padding:14px;border-radius:10px;border:1px solid #33507f;background:#061430;color:#fff"></textarea>
    <button class="btn btn-chrome" style="justify-content:center">Wyślij zgłoszenie</button></form></div>
</div></section>`; }


/* ===== Katalog-kółko (efekt jak lista na smartwatchu) — przy pierwszej wizycie ===== */
const CW_KEY='rx_katalog_seen';
const CW_CATS=()=>RX.filter(c=>c.items.length);
let cwForce=false;
function catWheelOn(){ if(cwForce) return true; if(matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
  try{ return !sessionStorage.getItem(CW_KEY); }catch(e){ return true; } }
function replayWheel(){ cwForce=true; const app=$('#app'); app.dataset.view=''; route(); setTimeout(()=>{const w=$('#katalog'); w&&window.scrollTo({top:w.offsetTop-90,behavior:'smooth'})},100); }
function catWheel(){ const cats=CW_CATS(); return `
<section class="cwheel" id="katalog" style="--n:${cats.length}">
  <div class="cw-stick">
    <div class="cw-stage" aria-live="polite"><div class="cw-spot"></div>
      ${cats.map((c,i)=>{const it=c.items.find(x=>!x.photo)||c.items[0];return `<a class="cw-item" data-i="${i}" href="${CU(c.s)}"><div class="cw-img${it.photo?' ph':''}"><img src="${it.photo?IMG(it):`${RXT}assets/img/hd/${it.s}.webp`}" alt="${c.c}" onerror="this.onerror=null;this.src='${IMG(it)}'"></div></a>`}).join('')}
    </div>
    <div class="cw-info">
      <div class="cw-head"><div class="eyebrow">Oferta New Holland</div><h2 class="display chrome">Wybierz kategorię</h2>
        <p class="cw-hint"><span class="cw-mouse"></span><span class="cw-h-mouse">Przewiń kółkiem myszy</span><span class="cw-h-touch">Przesuń palcem w górę</span></p></div>
      <h3 class="display chrome-sheen" id="cwName">${cats[0].c}</h3>
      <p id="cwDesc">${cats[0].items.length} modeli New Holland</p>
      <a class="btn btn-chrome" id="cwGo" href="${CU(cats[0].s)}">Zobacz maszyny</a>
      <div class="cw-models" id="cwModels"></div>
      <div class="cw-actions"><button class="cw-skip" onclick="cwSkip()">Pomiń ↓</button></div>
    </div>
    <div class="cw-dots">${cats.map((c,i)=>`<i data-i="${i}"></i>`).join('')}</div>
  </div>
</section>`;}
let cwState=null;
function cwEnd(){ try{sessionStorage.setItem(CW_KEY,1)}catch(e){} cwForce=false; const y=$('#katalog')?.offsetTop||0; const app=$('#app'); app.dataset.view=''; route();
  requestAnimationFrame(()=>{const c=$('.catstrip'); window.scrollTo({top:(c?c.offsetTop:y)-((($('.site-header')?.offsetHeight)||84)+10),behavior:'auto'})}); }
function cwFit(el){ if(!el) return; el.style.fontSize=''; el.style.height=''; let fs=parseFloat(getComputedStyle(el).fontSize); el.style.height=Math.ceil(fs*1.12)+'px'; let w=el.parentElement.clientWidth; let g=0; while(el.scrollWidth>w && fs>14 && g++<60){ fs-=1; el.style.fontSize=fs+'px'; } }
function cwSkip(){ try{sessionStorage.setItem(CW_KEY,1)}catch(e){} cwForce=false; if(cwState&&cwState.collapse){ cwState.collapse(); } else { const app=$('#app'); app.dataset.view=''; route(); } scrollToSec('kategorie'); }
function mountWheel(){
  const sec=$('#katalog'); if(!sec){ if(cwState){ cancelAnimationFrame(cwState.raf); removeEventListener('wheel',cwState.wheel); removeEventListener('touchend',cwState.touch); } cwState=null; return; }
  const cats=CW_CATS(), N=cats.length, items=[...sec.querySelectorAll('.cw-item')], dots=[...sec.querySelectorAll('.cw-dots i')];
  const head=()=>($('.site-header')?.getBoundingClientRect().height||84);
  const geo=()=>{ const top=sec.getBoundingClientRect().top+scrollY-head(); const span=sec.offsetHeight-(innerHeight-head()); return {top,span,step:span/(N-1)}; };
  let shown=-1, cur=0, target=0, lock=0;
  const info=i=>{ if(i===shown) return; shown=i; const c=cats[i];
    $('#cwName').textContent=c.c; cwFit($('#cwName'));
    const n=c.items.length, n10=n%10, n100=n%100; $('#cwDesc').textContent=`${n} ${n===1?'model':(n10>=2&&n10<=4&&(n100<12||n100>14))?'modele':'modeli'} New Holland`;
    $('#cwGo').href=CU(c.s);
    $('#cwModels').innerHTML=c.items.slice(0,4).map(m=>`<a href="${MU(m.s)}">${m.n}</a>`).join('');
    dots.forEach((d,k)=>d.classList.toggle('on',k===i));
  };
  const collapse=()=>{ try{sessionStorage.setItem(CW_KEY,1)}catch(e){} cwForce=false; const anc=$('#uslugi'); const before=anc?anc.getBoundingClientRect().top:0;
    cancelAnimationFrame(cwState.raf); removeEventListener('wheel',cwState.wheel); removeEventListener('touchend',cwState.touch); cwState=null;
    const de=document.documentElement; const oa=de.style.overflowAnchor; de.style.overflowAnchor='none'; document.body.style.overflowAnchor='none';
    const strip=$('.catstrip'); sec.remove(); if(strip){ strip.classList.remove('cw-hidden'); strip.insertAdjacentHTML('afterend','<div class="cw-replay"><button onclick="replayWheel()">▶ Zobacz kategorie w trybie pokazu</button></div>'); }
    if(anc) window.scrollTo({top:scrollY+anc.getBoundingClientRect().top-before,behavior:'instant'}); requestAnimationFrame(()=>{ de.style.overflowAnchor=oa; document.body.style.overflowAnchor=''; }); };
  const draw=()=>{ if(sec.getBoundingClientRect().bottom<head()){ collapse(); return; } const g=geo(); const p=Math.min(1,Math.max(0,(scrollY-g.top)/g.span)); target=p*(N-1);
    cur+= (target-cur)*0.18; if(Math.abs(target-cur)<0.001) cur=target;
    const ih=(items[0]&&items[0].querySelector('.cw-img').offsetHeight)||300; const sp=ih*(innerWidth<700?1.08:0.84);
    items.forEach((el,i)=>{ const d=i-cur, a=Math.abs(d);
      el.style.transform=`translate(-50%,-50%) translateY(${d*sp}px) rotateX(${-d*14}deg) scale(${Math.max(.3,1-a*.45)})`;
      el.style.opacity=a>2.2?0:Math.max(0,1-a*.62); el.style.filter=`brightness(${Math.max(.5,1-a*.4)})`; el.style.zIndex=100-Math.round(a*10);
      el.classList.toggle('on',a<.5); });
    info(Math.round(cur));
    if(cwState) cwState.raf=requestAnimationFrame(draw); };
  if(cwState){ cancelAnimationFrame(cwState.raf); removeEventListener('wheel',cwState.wheel); removeEventListener('touchend',cwState.touch); }
  const inZone=g=>scrollY>=g.top-2 && scrollY<=g.top+g.span+2;
  const go=i=>{ const g=geo(); window.scrollTo({top:g.top+i*g.step,behavior:'smooth'}); };
  const wheel=e=>{ if(!document.body.contains(sec)) return; const g=geo(); if(!inZone(g)) return;
    const idx=Math.round((scrollY-g.top)/g.step), dir=Math.sign(e.deltaY); if(!dir) return;
    if((dir<0&&idx<=0&&scrollY<=g.top+2)||(dir>0&&idx>=N-1)) return; // wyjście z katalogu — normalne przewijanie
    e.preventDefault(); const now=Date.now(); if(now-lock<520) return; lock=now; go(Math.max(0,Math.min(N-1,idx+dir))); };
  const touch=()=>{ const g=geo(); if(!inZone(g)) return; setTimeout(()=>go(Math.round((scrollY-g.top)/g.step)),120); };
  addEventListener('wheel',wheel,{passive:false}); addEventListener('touchend',touch,{passive:true});
  items.forEach((el,i)=>el.addEventListener('click',e=>{ if(Math.round(cur)!==i){ e.preventDefault(); go(i);} }));
  dots.forEach((d,i)=>d.addEventListener('click',()=>go(i)));
  cwState={wheel,touch,raf:0,collapse}; info(0); addEventListener('resize',()=>cwFit($('#cwName'))); cwState.raf=requestAnimationFrame(draw);
}




/* ===== Usługi — karty wjeżdżają w 3D i odwracają się ===== */
function mountFlip(){ const cards=[...document.querySelectorAll('.svc.flip')]; if(!cards.length) return;
  const io=new IntersectionObserver(es=>es.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target);} }),{threshold:.2});
  cards.forEach(c=>io.observe(c));
  if(!matchMedia('(hover: hover)').matches){ cards.forEach(c=>c.addEventListener('click',e=>{ if(e.target.closest('.back a')) return; if(!c.classList.contains('flipped')){ e.preventDefault(); cards.forEach(x=>x!==c&&x.classList.remove('flipped')); c.classList.add('flipped'); } })); }
  cards.forEach(c=>c.addEventListener('keydown',e=>{ if(e.key==='Enter'&&e.target===c) c.classList.toggle('flipped'); }));
  document.querySelectorAll('.flip-hint').forEach(h=>{ if(!matchMedia('(hover: hover)').matches) h.textContent='Dotknij, aby zobaczyć więcej'; }); }


/* ===== „Odsłonięcie przez napis” — wideo widoczne przez litery NEW HOLLAND, napis rośnie aż do pełnego ekranu ===== */
const vbFx={raf:0};
function vbLayout(){ const pin=$('#vbPin'), sec=$('#vbSec'), t=$('#vbT'); if(!pin||!sec||!t) return;
  if(matchMedia('(prefers-reduced-motion: reduce)').matches){ pin.classList.add('off'); return; }
  const hh=($('.site-header')?.getBoundingClientRect().height)||84; vbFx.hh=hh; const H=innerHeight-hh;
  sec.style.top=hh+'px'; sec.style.height=H+'px'; vbFx.L=Math.round(innerHeight*1.6); pin.style.height=(H+vbFx.L)+'px';
  const W=sec.clientWidth; t.style.fontFamily=getComputedStyle(document.documentElement).getPropertyValue('--ff-display')||'sans-serif';
  const two=W<700; let hIdx=4;
  if(two){ t.innerHTML=`<tspan x="${W/2}" dy="-0.48em">NEW</tspan><tspan x="${W/2}" dy="0.96em">HOLLAND</tspan>`; hIdx=3; } else { t.textContent='NEW HOLLAND'; }
  let fs=two?Math.min(W*0.3,H*0.3):Math.min(W*0.17, H*0.42); t.setAttribute('font-size',fs); let bb=t.getBBox(); if(bb.width>W*.92){ fs*=W*.92/bb.width; t.setAttribute('font-size',fs); }
  t.setAttribute('x',W/2); t.setAttribute('y',H/2); const pre=hIdx;
  // punkt przybliżenia: środek pionowej kreski litery „H” w słowie HOLLAND
  try{ const e=t.getExtentOfChar(pre); vbFx.fx=e.x+e.width*0.16; vbFx.fy=e.y+e.height*0.5; }catch(_){ vbFx.fx=W/2; vbFx.fy=H/2; }
  vbFrame(); }
function vbFrame(){ vbFx.raf=0; const pin=$('#vbPin'), sec=$('#vbSec'); if(!pin||!sec||pin.classList.contains('off')) return;
  const r=pin.getBoundingClientRect(); const p=Math.max(0,Math.min(1,(vbFx.hh-r.top)/vbFx.L));
  const z=p<.12?0:Math.min(1,(p-.12)/.66); const ez=z*z*(3-2*z); const s=Math.exp(ez*Math.log(160));
  $('#vbG').setAttribute('transform',`translate(${vbFx.fx} ${vbFx.fy}) scale(${s.toFixed(4)}) translate(${-vbFx.fx} ${-vbFx.fy})`);
  const m=sec.querySelector('.vb-mask'); m.style.opacity=p<.7?1:Math.max(0,1-(p-.7)/.1); m.style.visibility=p>=.8?'hidden':'visible';
  const c=p<.8?0:Math.min(1,(p-.8)/.15); sec.style.setProperty('--vbc',c.toFixed(3)); sec.querySelector('.vb-cue').style.opacity=Math.max(0,1-p*8); }
addEventListener('scroll',()=>{ if(!vbFx.raf) vbFx.raf=requestAnimationFrame(vbFrame); },{passive:true});
addEventListener('resize',vbLayout); if(document.fonts) document.fonts.ready.then(()=>vbLayout());


/* ===== oś czasu rysuje się przy przewijaniu, punkty zapalają się po kolei ===== */
const tlFx={raf:0};
function tlFrame(){ tlFx.raf=0; const t=document.getElementById('tlDraw'); if(!t) return;
  const r=t.getBoundingClientRect(), vh=innerHeight; const p=Math.max(0,Math.min(1,(vh*.88-r.top)/(vh*.5)));
  t.style.setProperty('--tp',p.toFixed(4)); t.classList.toggle('drawing',p>0&&p<1);
  t.querySelectorAll('.tl').forEach(el=>{ const x=(el.getBoundingClientRect().left-r.left+8)/r.width; el.classList.toggle('lit',p>=x-.005); }); }
addEventListener('scroll',()=>{ if(!tlFx.raf) tlFx.raf=requestAnimationFrame(tlFrame); },{passive:true});
addEventListener('resize',tlFrame);


/* ===== mapa oddziałów — rysowany kontur woj. lubelskiego, pinezki, przybliżenie do miasta ===== */
const LUB_PATH='M18.2 42.2 L17.4 41.7 L16.7 40.7 L17.3 39.6 L17.6 37.9 L19.4 37.2 L21.6 35.8 L21.7 35.7 L23.0 36.1 L24.2 35.0 L24.9 33.8 L25.5 34.1 L26.7 33.4 L26.9 32.8 L28.2 32.9 L29.2 34.1 L29.9 34.4 L32.2 34.8 L33.7 34.4 L34.2 33.5 L34.6 32.2 L38.4 33.6 L40.2 34.0 L41.0 34.6 L43.0 33.1 L43.7 31.3 L45.3 31.3 L45.4 32.7 L44.9 33.6 L46.0 35.2 L46.7 35.3 L48.4 34.3 L49.1 33.4 L50.3 33.6 L51.7 33.5 L53.6 32.0 L54.5 29.6 L55.3 28.3 L57.4 28.2 L57.7 29.3 L59.4 30.6 L61.2 31.2 L63.2 31.3 L63.2 32.3 L64.1 33.1 L64.5 32.2 L66.2 31.4 L66.7 30.3 L67.0 28.7 L66.8 27.0 L65.8 25.6 L67.5 24.1 L68.8 23.3 L68.8 24.2 L70.3 25.2 L72.3 25.5 L73.0 26.9 L74.4 28.2 L75.6 27.1 L77.5 27.0 L78.3 28.2 L81.6 28.7 L81.9 27.3 L81.2 26.8 L81.1 25.9 L81.6 24.0 L82.9 24.3 L83.2 23.8 L84.6 24.8 L85.7 23.5 L84.4 22.4 L83.5 21.4 L84.1 20.5 L86.8 19.1 L86.3 17.8 L87.4 17.5 L89.5 17.6 L90.2 16.6 L89.6 14.2 L89.8 13.1 L91.9 11.3 L92.6 11.5 L93.7 9.3 L95.8 6.2 L97.4 7.0 L98.9 6.7 L100.3 7.2 L100.3 8.6 L100.6 9.3 L99.9 11.1 L100.3 12.0 L102.7 13.0 L104.9 13.5 L106.2 12.9 L106.5 13.8 L108.9 14.4 L109.8 13.9 L110.7 14.2 L111.0 15.4 L112.8 15.6 L112.7 17.1 L113.6 16.7 L114.2 17.7 L114.8 17.7 L115.6 16.7 L116.4 16.5 L117.3 17.6 L118.2 16.9 L119.5 17.6 L118.5 18.1 L118.2 19.5 L119.2 20.3 L119.7 20.0 L120.4 21.7 L121.7 22.1 L121.8 23.0 L123.3 23.4 L124.1 23.0 L125.2 23.3 L125.8 24.0 L126.0 25.2 L126.6 25.9 L127.8 26.4 L128.0 27.3 L128.7 27.9 L128.1 28.5 L128.6 29.1 L129.2 31.0 L129.3 32.6 L130.1 34.7 L130.9 35.8 L130.7 36.3 L129.4 37.1 L129.7 38.5 L128.5 38.7 L127.8 39.7 L128.1 41.8 L126.6 42.5 L126.1 43.3 L126.6 43.9 L126.5 44.7 L127.3 45.0 L127.6 45.8 L126.8 46.3 L126.6 47.2 L125.8 47.4 L126.0 48.9 L126.4 49.3 L125.4 51.7 L126.6 51.9 L127.8 54.5 L127.2 55.8 L127.3 56.9 L126.0 57.8 L125.1 57.8 L124.6 59.0 L123.7 59.3 L122.9 58.9 L121.9 60.2 L121.0 60.8 L120.7 62.0 L121.2 62.7 L122.0 62.6 L122.7 64.8 L122.1 66.6 L122.7 68.5 L121.8 68.9 L121.5 69.5 L121.6 71.5 L122.0 72.8 L121.7 75.0 L123.3 77.4 L123.3 78.8 L123.9 79.2 L123.2 79.9 L123.1 81.6 L124.5 82.1 L124.9 81.5 L126.9 83.6 L126.4 84.0 L126.6 85.4 L127.6 86.0 L129.7 86.7 L129.8 87.5 L128.7 89.1 L128.5 90.4 L129.5 90.5 L130.5 91.0 L130.1 91.9 L131.6 94.0 L131.0 95.1 L130.4 97.0 L130.5 97.7 L129.7 98.8 L128.8 99.1 L128.8 101.1 L127.6 102.1 L127.8 104.0 L128.6 105.0 L128.2 105.8 L128.8 106.3 L130.7 106.0 L131.8 106.8 L132.2 107.7 L133.2 108.8 L133.1 110.4 L133.3 111.4 L134.3 112.6 L134.0 113.5 L135.0 113.9 L135.9 115.0 L136.8 115.1 L137.0 116.1 L138.4 116.5 L138.7 117.9 L139.8 118.8 L141.5 119.2 L142.3 121.0 L141.0 122.5 L141.3 123.1 L141.4 125.1 L142.3 125.5 L142.6 127.1 L143.6 127.5 L144.8 127.6 L145.3 132.5 L146.3 133.5 L145.5 133.8 L147.7 135.9 L148.3 137.1 L148.5 139.9 L149.6 140.5 L150.3 142.3 L151.8 143.3 L152.8 144.6 L154.1 145.8 L155.8 146.1 L156.7 147.4 L157.5 147.5 L158.4 148.2 L159.5 148.0 L159.4 149.2 L158.7 150.1 L156.5 151.4 L153.2 151.6 L151.9 150.9 L150.8 150.9 L149.7 151.3 L148.1 153.6 L148.2 154.8 L147.7 155.6 L148.4 156.5 L148.4 157.4 L149.4 158.0 L151.0 157.8 L151.9 158.4 L151.2 159.2 L151.7 160.3 L151.5 162.5 L153.3 163.3 L154.9 162.9 L155.1 163.9 L154.9 165.1 L154.3 166.6 L155.8 168.1 L156.0 169.9 L155.4 170.5 L156.2 171.5 L156.1 173.3 L156.6 175.1 L156.0 177.2 L156.1 178.8 L155.7 180.1 L154.8 184.7 L152.8 189.5 L152.5 190.5 L150.7 191.5 L150.2 193.8 L146.7 193.6 L143.1 194.2 L138.1 194.5 L136.5 194.9 L133.3 196.2 L131.8 197.5 L131.0 199.7 L130.7 201.8 L127.8 202.9 L127.3 204.5 L126.0 205.1 L124.1 208.4 L122.1 209.8 L121.7 209.1 L120.8 208.8 L119.6 208.9 L119.9 207.1 L119.4 206.3 L120.2 206.0 L119.0 205.0 L117.2 205.6 L116.4 204.7 L114.6 204.8 L113.2 204.4 L115.1 200.5 L113.6 199.8 L113.1 198.6 L111.5 198.2 L111.2 197.3 L111.7 196.7 L110.7 196.1 L110.9 195.0 L112.0 194.5 L110.2 194.0 L109.9 194.8 L107.6 195.7 L106.9 197.0 L105.2 197.4 L103.5 198.5 L101.4 196.6 L99.2 195.4 L93.3 202.0 L91.9 202.7 L91.1 204.4 L88.8 206.3 L86.8 205.6 L84.2 205.8 L80.2 204.9 L78.7 205.6 L76.5 204.8 L73.7 204.9 L72.2 204.7 L71.3 204.8 L70.1 205.5 L69.4 205.9 L69.0 205.5 L68.1 205.1 L67.2 205.2 L65.4 204.4 L65.1 204.7 L63.8 204.2 L63.1 203.9 L63.2 203.9 L63.1 203.9 L63.1 203.9 L63.1 202.5 L63.9 201.7 L66.9 201.1 L68.1 200.4 L68.2 199.4 L67.1 199.5 L67.1 199.5 L67.0 199.6 L67.0 199.6 L66.9 199.6 L66.9 199.6 L66.5 199.5 L66.1 199.4 L65.4 199.2 L65.3 199.2 L65.3 199.2 L65.3 199.2 L65.3 199.2 L64.2 199.3 L62.4 200.1 L61.6 199.4 L60.5 199.1 L59.5 199.3 L59.1 199.4 L58.3 199.5 L57.3 200.4 L56.6 199.7 L55.3 199.5 L53.3 197.9 L53.4 196.1 L52.3 195.8 L52.5 195.0 L50.4 195.2 L50.9 192.7 L53.0 193.1 L53.3 191.7 L53.8 191.6 L53.7 189.8 L52.9 188.8 L54.1 188.4 L54.2 189.0 L56.2 189.5 L57.0 189.3 L57.7 188.6 L58.3 190.3 L59.2 189.8 L60.2 188.1 L61.8 187.3 L61.8 186.7 L60.6 186.7 L58.0 187.5 L57.1 186.8 L57.2 186.3 L58.9 186.6 L60.8 185.5 L61.2 184.6 L60.8 184.0 L59.9 184.5 L59.0 184.4 L58.7 183.3 L58.5 181.2 L57.7 181.6 L57.2 181.1 L57.7 180.1 L58.6 179.7 L58.7 177.8 L57.6 176.7 L56.8 176.6 L55.3 176.9 L54.4 176.4 L54.2 175.8 L51.8 176.6 L50.6 176.4 L50.1 175.6 L49.0 175.2 L48.8 174.6 L47.4 174.1 L47.0 173.6 L45.3 173.2 L44.4 173.3 L42.8 172.7 L40.7 172.9 L40.6 171.7 L39.0 169.0 L38.0 168.4 L35.7 168.4 L34.3 167.7 L35.7 166.1 L36.1 164.9 L35.7 164.4 L37.6 159.8 L37.4 158.9 L34.6 157.8 L35.3 155.3 L33.7 154.9 L31.0 153.6 L28.3 152.9 L27.6 154.0 L25.9 155.4 L24.7 156.7 L23.3 156.2 L21.9 157.8 L20.1 157.5 L18.5 157.0 L17.3 157.0 L17.5 156.1 L17.2 155.2 L16.6 154.7 L16.9 153.6 L16.7 152.8 L15.5 151.5 L15.1 150.6 L15.5 149.2 L14.5 146.7 L14.5 144.5 L13.3 141.6 L13.3 139.5 L13.8 138.6 L13.6 137.2 L13.9 136.3 L13.8 134.1 L12.7 132.8 L12.9 131.7 L13.8 131.1 L14.2 130.3 L13.9 129.1 L12.7 127.8 L12.1 125.0 L11.9 123.4 L12.5 121.5 L11.7 120.5 L11.6 119.1 L12.0 117.8 L11.5 117.1 L11.8 114.8 L13.2 112.2 L13.6 111.9 L13.0 110.5 L13.0 109.6 L14.4 108.3 L15.6 108.0 L15.7 107.2 L14.4 106.5 L13.3 106.5 L13.3 105.9 L11.7 106.5 L11.5 105.6 L11.9 105.6 L14.0 104.7 L14.1 103.6 L14.8 101.7 L14.3 101.1 L15.4 99.6 L15.5 98.5 L14.5 97.0 L13.5 97.8 L12.6 97.2 L11.9 95.4 L10.6 95.9 L10.1 94.9 L10.5 93.7 L11.3 93.8 L12.6 92.2 L13.9 92.3 L15.1 93.0 L15.7 91.9 L15.9 90.3 L17.2 87.8 L16.1 87.2 L15.5 86.2 L16.0 84.0 L14.5 81.2 L14.6 79.9 L14.0 78.8 L11.4 78.1 L9.8 79.0 L6.0 78.0 L4.9 77.3 L3.5 76.8 L3.0 74.7 L1.6 74.0 L1.0 73.2 L1.5 72.7 L2.5 72.4 L2.5 70.6 L2.3 69.6 L3.3 69.2 L7.1 71.5 L7.7 71.3 L7.9 73.2 L9.3 73.8 L10.0 71.0 L11.4 70.6 L12.0 69.9 L12.7 70.3 L14.5 70.2 L15.0 69.8 L15.1 68.3 L16.1 68.1 L16.0 67.3 L17.4 67.3 L17.5 65.6 L18.5 65.3 L18.9 64.3 L17.3 63.8 L17.0 61.8 L15.5 61.3 L14.8 60.6 L15.3 59.2 L16.1 59.0 L16.7 58.1 L18.6 58.1 L18.8 57.2 L20.5 57.1 L21.6 56.3 L22.1 55.4 L21.7 54.1 L21.4 52.4 L19.9 51.0 L18.5 51.7 L16.9 51.5 L15.4 50.9 L15.3 50.1 L17.9 49.0 L18.8 47.4 L18.6 46.7 L19.6 46.4 L19.0 45.3 L19.3 44.7 L17.9 43.8 L18.2 42.2Z';
const BR_XY=[[68.9,112.4],[114.8,161.3],[47.0,140.2],[61.7,55.5]]; /* Świdnik, Miączyn, Rudnik, Białka (współrzędne przybliżone) */
const MAP_FULL=[-12,-4,184,222];
function brMapMount(onPick){ const box=$('#brMap'); if(!box) return null;
  box.innerHTML=`<svg id="brSvg" viewBox="${MAP_FULL.join(' ')}" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Mapa oddziałów Rolmax w województwie lubelskim">
    <defs><linearGradient id="brLine" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f4f7fb"/><stop offset=".5" stop-color="#8d99aa"/><stop offset="1" stop-color="#e6ecf5"/></linearGradient>
      <radialGradient id="brFill" cx=".45" cy=".5" r=".7"><stop offset="0" stop-color="#16408f" stop-opacity=".55"/><stop offset="1" stop-color="#061430" stop-opacity=".2"/></radialGradient>
      <pattern id="brGrid" width="10" height="10" patternUnits="userSpaceOnUse"><path d="M10 0H0V10" fill="none" stroke="rgba(160,185,220,.07)" stroke-width=".4"/></pattern></defs>
    <rect x="-200" y="-200" width="600" height="600" fill="url(#brGrid)"/>
    <path id="brShape" d="${LUB_PATH}" fill="url(#brFill)" stroke="url(#brLine)" stroke-width="1.1" stroke-linejoin="round" vector-effect="non-scaling-stroke"/>
    <g id="brLublin" class="br-ref"><circle cx="60.7" cy="110.4" r="1.4"/><text x="56" y="108.6" text-anchor="end">Lublin</text></g>
    ${BR.map((b,i)=>`<g class="br-pin" data-i="${i}" transform="translate(${BR_XY[i][0]} ${BR_XY[i][1]})" tabindex="0" role="button" aria-label="${b.n}">
      <circle class="pulse" r="4"/><circle class="halo" r="6"/><path class="drop" d="M0 0 C-4 -5 -5 -8 -5 -10.5 A5 5 0 1 1 5 -10.5 C5 -8 4 -5 0 0Z"/><circle class="dot" cy="-10.5" r="1.9"/>
      <text class="lbl" x="7" y="-8">${b.n}</text></g>`).join('')}
  </svg>
  <div class="br-card" id="brCard" hidden></div>
  <button class="br-all" id="brAll" type="button" hidden>← Całe województwo</button>`;
  const svg=box.querySelector('svg'), shape=box.querySelector('#brShape');
  const len=shape.getTotalLength(); shape.style.strokeDasharray=len; shape.style.strokeDashoffset=len;
  new IntersectionObserver((es,o)=>es.forEach(e=>{ if(e.isIntersecting){ box.classList.add('drawn'); o.disconnect(); } }),{threshold:.12}).observe(box);
  let vb=MAP_FULL.slice(), anim=0;
  const tween=to=>{ cancelAnimationFrame(anim); const from=vb.slice(), t0=performance.now(), D=1100;
    const st=t=>{ let k=Math.min(1,(t-t0)/D); k=k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2; vb=from.map((v,i)=>v+(to[i]-v)*k); svg.setAttribute('viewBox',vb.map(v=>v.toFixed(2)).join(' ')); const sc=Math.max(.55,vb[2]/MAP_FULL[2]*1.25); pins.forEach((g,i)=>g.setAttribute('transform',`translate(${BR_XY[i][0]} ${BR_XY[i][1]}) scale(${sc.toFixed(3)})`)); if(k<1) anim=requestAnimationFrame(st); }; anim=requestAnimationFrame(st); };
  const card=box.querySelector('#brCard'), all=box.querySelector('#brAll'); const pins=[...box.querySelectorAll('.br-pin')];
  const api={ focus(i){ const [x,y]=BR_XY[i]; const mob=innerWidth<700; const w=mob?95:105,h=w*MAP_FULL[3]/MAP_FULL[2]; tween([x-w*(mob?.5:.35),y-h*(mob?.32:.45),w,h]);
      box.querySelectorAll('.br-pin').forEach(g=>g.classList.toggle('on',+g.dataset.i===i)); box.classList.add('zoomed');
      const b=BR[i], tel=b.d[0][2][0], dest=encodeURIComponent(b.a);
      card.innerHTML=`<span class="tag">${b.tag}</span><h4 class="chrome">${b.n}</h4><p>${b.a}</p><p class="hrs">${b.d[0][1]}</p>
        <div class="row"><a class="btn btn-chrome" href="tel:+48${tel.replace(/ /g,'')}">Zadzwoń</a><a class="btn btn-ghost" href="https://www.google.com/maps/dir/?api=1&destination=${dest}" target="_blank" rel="noopener">Nawiguj</a></div>`;
      card.hidden=false; card.classList.remove('in'); void card.offsetWidth; card.classList.add('in'); all.hidden=false; },
    reset(){ tween(MAP_FULL); box.classList.remove('zoomed'); card.hidden=true; all.hidden=true; } };
  box.querySelectorAll('.br-pin').forEach(g=>{ const go=()=>onPick(+g.dataset.i); g.addEventListener('click',go); g.addEventListener('keydown',e=>{ if(e.key==='Enter') go(); }); });
  all.addEventListener('click',()=>api.reset());
  return api; }


/* ===== galeria-kolaż — rozrzucone polaroidy układają się w siatkę + pełnoekranowy podgląd ===== */
const galFx={raf:0,seeds:[[-.9,-.55,-11],[.55,-.7,9],[-.25,.6,-6],[.8,.45,13],[.05,-.2,4]]};
function galLayout(){ const g=$('#galC'); if(!g) return; const r=g.getBoundingClientRect(); const cx=r.width/2, cy=r.height/2;
  [...g.children].forEach((f,i)=>{ const s=galFx.seeds[i%galFx.seeds.length]; const fx=f.offsetLeft+f.offsetWidth/2, fy=f.offsetTop+f.offsetHeight/2;
    const tx=(cx-fx)*.72 + s[0]*r.width*.16, ty=(cy-fy)*.62 + s[1]*r.height*.14;
    f.style.setProperty('--sx',tx.toFixed(1)+'px'); f.style.setProperty('--sy',ty.toFixed(1)+'px'); f.style.setProperty('--sr',s[2]+'deg'); f.style.setProperty('--ss',f.offsetWidth>r.width*.4?'.62':'.86'); f.style.zIndex=5-i; });
  galFrame(); }
function galFrame(){ galFx.raf=0; const g=$('#galC'); if(!g) return; const r=g.getBoundingClientRect(), vh=innerHeight;
  let q=Math.max(0,Math.min(1,(vh*.95-r.top)/(vh*.62))); q=q<.5?4*q*q*q:1-Math.pow(-2*q+2,3)/2; g.style.setProperty('--q',q.toFixed(4)); g.classList.toggle('settled',q>.98); }
addEventListener('scroll',()=>{ if(!galFx.raf) galFx.raf=requestAnimationFrame(galFrame); },{passive:true});
addEventListener('resize',galLayout);
function galLightbox(start){ let i=start; const n=GAL.length;
  const lb=document.createElement('div'); lb.className='glb'; lb.setAttribute('role','dialog'); lb.setAttribute('aria-label','Galeria');
  lb.innerHTML=`<button class="glb-x" aria-label="Zamknij">✕</button><button class="glb-nav prev" aria-label="Poprzednie">‹</button><figure><img alt=""><figcaption><b></b><span></span></figcaption></figure><button class="glb-nav next" aria-label="Następne">›</button>`;
  document.body.appendChild(lb); document.documentElement.style.overflow='hidden';
  const img=lb.querySelector('img'), cap=lb.querySelector('figcaption b'), cnt=lb.querySelector('figcaption span');
  const show=(k,dir)=>{ i=(k+n)%n; img.classList.remove('in'); img.style.setProperty('--dir',dir||0); img.src=`${RXT}assets/img/g_${i}.webp`; img.alt=GAL[i]; cap.textContent=GAL[i]; cnt.textContent=`${i+1} / ${n}`; void img.offsetWidth; img.classList.add('in'); };
  const close=()=>{ lb.classList.add('out'); document.documentElement.style.overflow=''; removeEventListener('keydown',key); setTimeout(()=>lb.remove(),300); };
  const key=e=>{ if(e.key==='Escape') close(); if(e.key==='ArrowRight') show(i+1,1); if(e.key==='ArrowLeft') show(i-1,-1); };
  addEventListener('keydown',key); lb.querySelector('.glb-x').onclick=close; lb.querySelector('.prev').onclick=()=>show(i-1,-1); lb.querySelector('.next').onclick=()=>show(i+1,1);
  lb.addEventListener('click',e=>{ if(e.target===lb) close(); });
  let x0=null; lb.addEventListener('touchstart',e=>{x0=e.touches[0].clientX},{passive:true}); lb.addEventListener('touchend',e=>{ if(x0==null) return; const d=e.changedTouches[0].clientX-x0; if(Math.abs(d)>50) show(i+(d<0?1:-1),d<0?1:-1); x0=null; });
  requestAnimationFrame(()=>lb.classList.add('on')); show(i,0); }
function mountGal(){ const g=$('#galC'); if(!g) return; if(matchMedia('(prefers-reduced-motion: reduce)').matches) g.style.setProperty('--q',1);
  [...g.children].forEach(f=>{ const o=()=>galLightbox(+f.dataset.i); f.addEventListener('click',o); f.addEventListener('keydown',e=>{ if(e.key==='Enter') o(); }); });
  galLayout(); setTimeout(galLayout,600); }


/* ===== Hero „Wjazd w markę” — wideo kurczy się do karty ze srebrną ramką ===== */
const heroFx={raf:0};
function heroLayout(){ const pin=$('#heroPin'), sec=$('#heroSec'); if(!pin||!sec) return;
  if(matchMedia('(prefers-reduced-motion: reduce)').matches){ pin.classList.add('off'); return; }
  const hh=($('.site-header')?.getBoundingClientRect().height)||84; heroFx.hh=hh;
  heroFx.L=Math.round(innerHeight*.9); sec.style.top=hh+'px'; sec.style.height=(innerHeight-hh)+'px';
  pin.style.height=(innerHeight-hh+heroFx.L)+'px'; heroFrame(); }
function heroFrame(){ heroFx.raf=0; const pin=$('#heroPin'), sec=$('#heroSec'); if(!pin||!sec||pin.classList.contains('off')) return;
  const r=pin.getBoundingClientRect(); let p=Math.max(0,Math.min(1,(heroFx.hh-r.top)/heroFx.L)); const e=1-Math.pow(1-p,3);
  const mob=innerWidth<700; const ix=e*(mob?4:7), iy=e*(mob?10:9), rad=e*(mob?18:30);
  sec.style.setProperty('--hx',ix+'%'); sec.style.setProperty('--hy',iy+'%'); sec.style.setProperty('--hr',rad+'px'); sec.style.setProperty('--hp',e.toFixed(4));
  sec.classList.toggle('hx-on',p>0); }
addEventListener('scroll',()=>{ if(!heroFx.raf) heroFx.raf=requestAnimationFrame(heroFrame); },{passive:true});
addEventListener('resize',heroLayout);

function mountHome(){
  heroLayout(); mountGal(); setTimeout(tlFrame,60); setTimeout(vbLayout,60); mountFlip(); mountWheel(); setTimeout(railLayout,50); setTimeout(railLayout,900);
  const ex=$('#exSide'); if(ex) megaOferta(ex,$('#exMain'),4);
  const tabs=$('#brTabs'); if(tabs){
    tabs.innerHTML=BR.map((b,i)=>`<button class="${i?'':'on'}" data-i="${i}"><b>${b.n}</b><span>${b.tag} · ${b.a}</span></button>`).join('');
    const show=i=>{tabs.querySelectorAll('button').forEach(x=>x.classList.toggle('on',+x.dataset.i===i));
      $('#brPanel').innerHTML=`<div class="br-panel">${BR[i].d.map(d=>`<div class="dept chrome-frame"><h4 class="chrome">${d[0]}</h4><dl><dd>${d[1]}</dd>${d[2].map(t=>`<dd>Tel. <a href="tel:+48${t.replace(/ /g,'')}">${t}</a></dd>`).join('')}<dd>${d[3]}</dd></dl></div>`).join('')}</div>`;};
    const map=brMapMount(i=>{ show(i); map&&map.focus(i); });
    tabs.querySelectorAll('button').forEach(b=>b.onclick=()=>{ show(+b.dataset.i); map&&map.focus(+b.dataset.i); }); show(0);
    if(map) map.reset();
  }
  document.querySelectorAll('video[data-start]').forEach(v=>v.addEventListener('loadedmetadata',()=>{v.currentTime=+v.dataset.start},{once:true}));
  document.querySelectorAll('video').forEach(v=>{v.muted=true;const p=v.play();p&&p.catch(()=>{})});
}

/* counters + reveal */
function animate(){
  const io=new IntersectionObserver(es=>es.forEach(e=>{ if(!e.isIntersecting) return; e.target.classList.add('in');
    e.target.querySelectorAll('[data-count]').forEach(el=>{ if(el.dataset.done) return; el.dataset.done=1; const to=+el.dataset.count; let n=0; const step=()=>{n+=Math.max(1,Math.ceil(to/40)); el.textContent=Math.min(n,to); if(n<to) requestAnimationFrame(step)}; step(); });
    io.unobserve(e.target); }),{threshold:.15});
  document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
}

const NEWS_ITEMS = () => RX.flatMap(c=>c.items.filter(i=>i.new).map(i=>Object.assign({c:c.s},i))).filter(i=>!/hedery|podbieracze|fd2/.test(i.s));
const PROMOS = [
  {tag:'Serwis', t:'Przegląd posezonowy', d:'Umów przegląd kombajnu i ciągnika na zimę — terminy w Świdniku i Miączynie.', href:'#wpis-przeglad-posezonowy-kombajnu-i-ciagnika-checklista'},
  {tag:'Finansowanie', t:'Nawet do 10 lat', d:'Akcja New Holland z finansowaniem CNH Capital — zapytaj doradcę o warunki.', href:'#wpis-finansowanie-maszyn-new-holland-cnh-capital'},
  {tag:'Najpopularniejszy w PL', t:'T5S na placu', d:'T5.90S — najczęściej wybierany ciągnik w Polsce. Finansowanie fabryczne.', href:MU('t5s')},
  {tag:'Nowość', t:'T7 XD 360–435 KM', d:'Nowa, najmocniejsza seria T7 — dla usługodawców i dużych gospodarstw.', href:MU('t7-xd')},
];
const fmtDate = d => d.split('-').reverse().join('.');
const blogCard = (b,i) => `<a class="news blogcard chrome-frame reveal" style="transition-delay:${(i||0)*80}ms" href="#wpis-${b.slug}"><div class="bimg"><img src="${RXT}assets/img/${b.img}.webp" alt=""></div><span class="topic">${b.topic}</span><time>${fmtDate(b.date)}</time><h3 class="chrome">${b.title}</h3><p>${b.meta}</p><span class="more">Czytaj →</span></a>`;

function blogPage(topic){ const topics=[...new Set(BLOG.map(b=>b.topic))]; const list=BLOG.filter(b=>!topic||b.topic===topic); return `
<section class="page-hero"><div class="wrap"><div class="crumbs"><a href="#home">Home</a><i>/</i>Blog</div>
<h1 class="display h2 chrome-sheen">Blog Rolmax</h1><p class="lead" style="margin-top:14px">Nowości New Holland, poradniki serwisowe i finansowanie — piszemy dla rolników z Lubelszczyzny. URL: <code>/pl/blog</code></p>
<div class="filters"><a class="chip ${topic?'':'on'}" href="#blog">Wszystkie</a>${topics.map(t=>`<a class="chip ${t===topic?'on':''}" href="#blog-${slugify(t)}">${t}</a>`).join('')}</div></div></section>
<section class="sec" style="padding-top:50px"><div class="wrap"><div class="news-grid">${list.map(blogCard).join('')}</div></div></section>`;}
const slugify = t => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ł/g,'l').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');

function postPage(slug){ const b=BLOG.find(x=>x.slug===slug); if(!b) return blogPage(); 
  const rel=b.related.map(r=>{const [cs,ms]=r.split('/'); const c=RX.find(x=>x.s===cs); return c&&c.items.find(i=>i.s===ms);}).filter(Boolean);
  const toc=[...b.html.matchAll(/<h2>(.*?)<\/h2>/g)].map(m=>m[1]);
  let html=b.html; toc.forEach((t,i)=>{html=html.replace(`<h2>${t}</h2>`,`<h2 id="s${i}">${t}</h2>`)});
  const share=encodeURIComponent('https://rolmax.net.pl/pl/blog/'+b.slug);
  return `
<section class="page-hero post-hero"><div class="wrap">
  <div class="crumbs"><a href="#home">Home</a><i>/</i><a href="#blog">Blog</a><i>/</i>${b.topic}</div>
  <h1 class="display chrome-sheen" style="font-size:clamp(2.2rem,4.6vw,4rem);max-width:22ch">${b.title}</h1>
  <p class="lead" style="margin-top:16px">${fmtDate(b.date)} · Zespół Rolmax · ${Math.max(2,Math.round(b.html.replace(/<[^>]+>/g,' ').split(/\s+/).length/200))} min czytania · URL: <code>/pl/blog/${b.slug}</code></p>
</div></section>
<section class="sec" style="padding-top:40px"><div class="wrap post-grid">
  <article class="entry post">
    <img class="post-img" src="${RXT}assets/img/${b.img}.webp" alt="${b.title}">
    ${html}
    ${b.faq&&b.faq.length?`<h2>Najczęstsze pytania</h2>${b.faq.map(f=>`<details class="faq"><summary>${f[0]}</summary><p>${f[1]}</p></details>`).join('')}`:''}
    <p class="src">Źródło informacji o produktach: <a href="${b.source}" target="_blank" rel="noopener">New Holland Polska ↗</a></p>
    <div class="share"><span>Udostępnij:</span><a href="https://www.facebook.com/sharer/sharer.php?u=${share}" target="_blank" rel="noopener">Facebook</a><a href="https://www.linkedin.com/sharing/share-offsite/?url=${share}" target="_blank" rel="noopener">LinkedIn</a><a href="https://wa.me/?text=${share}" target="_blank" rel="noopener">WhatsApp</a></div>
  </article>
  <aside class="post-side">
    ${toc.length?`<div class="dept chrome-frame"><h4 class="chrome">W artykule</h4>${toc.map((t,i)=>`<a class="toc" href="#wpis-${b.slug}" onclick="event.preventDefault();document.getElementById('s${i}').scrollIntoView({behavior:'smooth'})">${t}</a>`).join('')}</div>`:''}
    ${rel.length?`<div class="dept chrome-frame" style="margin-top:16px"><h4 class="chrome">Maszyny z artykułu</h4>${rel.map(r=>`<a class="side-m" href="${MU(r.s)}"><img${PH(r)} src="${IMG(r)}" alt=""><span>${r.n}</span></a>`).join('')}</div>`:''}
    <div class="dept chrome-frame cta-box" style="margin-top:16px"><h4 class="chrome">Masz pytanie?</h4><p>Doradca Rolmax odpowie i przygotuje ofertę z finansowaniem.</p><a class="btn btn-chrome btn-shine" href="#oddzialy">Kontakt</a></div>
  </aside>
</div></section>
<section class="sec" style="padding-top:0"><div class="wrap"><h2 class="display chrome" style="font-size:2.2rem;margin-bottom:24px">Czytaj także</h2><div class="news-grid">${BLOG.filter(x=>x.slug!==b.slug).slice(0,3).map(blogCard).join('')}</div></div></section>`;}

function promoPage(){ return `
<section class="page-hero"><div class="wrap"><div class="crumbs"><a href="#home">Home</a><i>/</i>Promocje</div>
<h1 class="display h2 chrome-sheen">Oferty specjalne</h1><p class="lead" style="margin-top:14px">Aktualne promocje Rolmax i New Holland w jednym miejscu. URL: <code>/pl/promocje</code></p></div></section>
<section class="sec" style="padding-top:50px"><div class="wrap promo-grid">${PROMOS.map(p=>`<a class="promo chrome-frame" href="${p.href}"><span class="tag">${p.tag}</span><b class="chrome">${p.t}</b><small>${p.d}</small></a>`).join('')}
<a class="promo chrome-frame" href="#aktualnosci"><span class="tag">Części</span><b class="chrome">Akcja listopad 2026</b><small>Ceny promocyjne na wybrane części do końca miesiąca lub wyczerpania zapasów.</small></a></div></section>`;}

function newsletter(){ try{ if(sessionStorage.getItem('rxnl')) return; }catch(e){}
  setTimeout(()=>{ const d=document.createElement('div'); d.className='nl chrome-frame'; d.innerHTML=`<button class="x" aria-label="Zamknij">×</button><b class="chrome">Newsletter Rolmax</b><p>Promocje, nowości New Holland i terminy pokazów — raz w miesiącu.</p><form><input type="email" placeholder="Twój e-mail" required><button class="btn btn-chrome">Zapisz</button></form>`;
    document.body.appendChild(d); const close=()=>{d.remove(); try{sessionStorage.setItem('rxnl',1)}catch(e){}};
    d.querySelector('.x').onclick=close; d.querySelector('form').onsubmit=e=>{e.preventDefault(); d.querySelector('form').outerHTML='<p><b>Dziękujemy!</b> (podgląd — zapis podepniemy w WordPressie)</p>'; setTimeout(close,2500)}; },9000); }

/* przewiń do sekcji z uwzględnieniem wstążki; powtarzamy po przeliczeniu przypiętych sekcji (wideo, nowości) */
let stTimers=[];
function scrollToSec(id){ stTimers.forEach(clearTimeout); stTimers=[];
  const go=()=>{ const el=document.getElementById(id); if(!el) return; const hh=($('.site-header')?.getBoundingClientRect().height)||84;
    window.scrollTo({top:Math.max(0,el.getBoundingClientRect().top+scrollY-hh-8),behavior:'auto'}); };
  go(); [80,350,1000,1600].forEach(t=>stTimers.push(setTimeout(go,t)));
  const stop=()=>{ stTimers.forEach(clearTimeout); stTimers=[]; removeEventListener('wheel',stop); removeEventListener('touchstart',stop); };
  addEventListener('wheel',stop,{passive:true,once:true}); addEventListener('touchstart',stop,{passive:true,once:true}); }
/* klik w link do sekcji, gdy adres już na nią wskazuje (np. drugi klik „Zapytaj o cenę”) */
document.addEventListener('click',e=>{ const a=e.target.closest&&e.target.closest('a[href^="#"]'); if(!a) return; const h=a.getAttribute('href');
  if(h.length>1 && h===location.hash && $('#app').dataset.view==='home' && document.getElementById(h.slice(1))){ e.preventDefault(); scrollToSec(h.slice(1)); } });
/* ===== Dane techniczne New Holland na stronie produktu (modele, specyfikacje, funkcje) ===== */
const NHX={"t4f-s":[8,8],"t7-270-methane-power-z-plm-intelligence":[1,1],"t7-lwb-z-plm-intelligence":[5,5],"nowy-t7-swb":[4,4],"t7-xd":[3,3],"t8-genesis":[2,2],"t7-heavy-duty-z-plm-intelligence":[3,3],"t7-lwb-stage-v":[6,6],"t7-swb-stage-v":[5,5],"t7s-stage-v":[3,3],"t6-methane-power":[1,1],"t6-electro-dynamic-auto-command-stage-v":[6,6],"t5-dynamic-command-i-auto-command":[8,8],"t5-electro-command":[3,3],"t5-utility-stage-v":[8,8],"t4-f-n-v":[35,35],"t4-stage-v":[3,3],"t4s-stage-v":[3,3],"t3f":[6,6],"boomer-25-c-55":[7,7],"ladowarki-th6-26":[1,1],"serii-th":[9,9],"zespoly-zniwne-fd2-flexdraper-firmy-macdon":[6,6],"zaawansowane-podbieracze":[2,2],"hedery-do-zbioru-kukurydzy":[4,4],"hedery-zbozowe-high-capacity":[6,6],"hedery-superflex":[4,4],"hedery-zbozowe-varifeed":[9,9],"seria-cr":[5,5],"cr11":[0,0],"ch":[2,2],"cx7-i-cx8-stage-v":[5,5],"cx5-i-cx6-stage-v":[4,4],"tc-stage-v":[4,4],"roll-bar-utility":[2,2],"pro-belt":[4,4],"roll-belt-plus":[6,6],"bigbaler-high-density":[1,1],"bigbaler-plus":[12,12],"roll-baler":[2,2],"roll-belt":[6,6],"roll-bar-125":[1,1],"br-100":[3,3],"fr-forage-cruiser-stage-v":[5,5],"mini-ladowarka-gasienicowa":[2,2],"midi-koparki-gasienicowe-serii-d":[5,5],"ladowarki-kolowe-w170d-forage-power":[1,1],"ladowarki-kolowe-w100d":[1,1],"kompaktowe-ladowarki-kolowe":[6,6],"ladowarki-kolowe":[5,5],"koparko-ladowarki":[3,3],"miniladowarki-burtowe-kolowe-i-gasienicowe-serii-300":[9,9],"mini-koparki-gasienicowe":[15,15]};
const plM=n=>n===1?'model':(n%10>=2&&n%10<=4&&(n%100<12||n%100>14))?'modele':'modeli';
const NHI=(ref,sz=500)=>{ if(!ref) return ''; const [id,v]=ref.split(':'); return v?`https://cnhi-p-001-delivery.sitecorecontenthub.cloud/api/public/content/${id}?v=${v}&t=size${sz}`:ref; };
const nhTxt=h=>(h||'').replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim();
const nhCap=t=>(t||'').trim();
const nhNorm=s=>(s||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/ł/g,'l');
const nhEsc=s=>(s||'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c]);

async function mountNhx(){
  const box=document.getElementById('nhx'); if(!box) return; const s=box.dataset.s;
  let d; try{ d=await (await fetch(`${RXT}assets/specs/${s}.json?v=1`)).json(); }catch(e){ box.remove(); return; }
  if(!document.body.contains(box)) return;
  const tabs=[]; let html='';
  /* --- Przegląd --- */
  const ov=(d.ov||[]).filter(o=>nhTxt(o.d));
  if(ov.length){ tabs.push(['nhOv','Przegląd']);
    const [a,...rest]=ov;
    html+=`<section class="nhx-sec" id="nhOv"><div class="wrap">
      <div class="nhx-ov reveal"><div class="nhx-ov-img chrome-frame">${a.img?`<img loading="lazy" src="${NHI(a.img,1000)}" alt="${nhEsc(a.t)}">`:''}</div>
        <div><div class="eyebrow">Przegląd serii</div><h2 class="display chrome nhx-h">${nhEsc(nhCap(a.t)||'Przegląd')}</h2><div class="nhx-rt">${a.d}</div></div></div>
      ${rest.length?`<div class="nhx-ov-grid">${rest.map(o=>`<article class="nhx-ovc reveal">${o.img?`<img loading="lazy" src="${NHI(o.img,500)}" alt="">`:''}<div><h3>${nhEsc(nhCap(o.t))}</h3><div class="nhx-rt">${o.d}</div></div></article>`).join('')}</div>`:''}
    </div></section>`; }
  /* --- Modele --- */
  const M=d.models||[];
  if(M.length){ tabs.push(['nhModels','Modele']);
    html+=`<section class="nhx-sec" id="nhModels"><div class="wrap">
      <div class="nhx-head"><div><div class="eyebrow">Modele</div><h2 class="display chrome nhx-h">Przegląd dostępnych modeli</h2></div><span class="nhx-count">${M.length} ${plM(M.length)}</span></div>
      <div class="nhx-models">${M.map((m,i)=>`<button class="nhx-model reveal${i>=4?' nhx-mhide':''}" data-mi="${i}" style="transition-delay:${Math.min(i,8)*40}ms">
        <div class="nhx-mimg">${m.img?`<img loading="lazy" src="${NHI(m.img,500)}" alt="New Holland ${nhEsc(m.t)}">`:''}</div>
        <b class="chrome">${nhEsc(m.t)}</b>
        <dl>${(m.ss||[]).slice(0,4).map(([k,v])=>`<div><dt>${nhEsc(k)}</dt><dd>${nhEsc(v)}</dd></div>`).join('')}</dl>
        <span class="nhx-mcta">${d.spec?'Zobacz specyfikację →':'Zapytaj o ten model →'}</span></button>`).join('')}</div>
      ${M.length>4?`<div class="nhx-center"><button class="btn btn-ghost nhx-mmore" type="button" data-n="${M.length-4}">Pokaż więcej modeli (${M.length-4})</button></div>`:''}
    </div></section>`; }
  /* --- Specyfikacje --- */
  const S=d.spec;
  if(S&&S.g.length){ tabs.push(['nhSpec','Specyfikacje']);
    html+=`<section class="nhx-sec" id="nhSpec"><div class="wrap">
      <div class="nhx-head"><div><div class="eyebrow">Dane techniczne</div><h2 class="display chrome nhx-h">Specyfikacje</h2></div></div>
      <div class="nhx-tools chrome-frame">
        <label class="nhx-search"><svg viewBox="0 0 24 24" width="18" height="18"><circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" stroke-width="2"/><path d="M20 20l-4-4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg><input type="search" placeholder="Szukaj parametru, np. moc, udźwig, opony…" aria-label="Szukaj w specyfikacji"></label>
        <button class="btn btn-ghost nhx-all" type="button">Rozwiń wszystko</button>
        <a class="btn btn-chrome btn-shine" href="#oddzialy">Zapytaj o cenę</a>
      </div>
      ${S.cols.length>1?`<div class="nhx-pick"><span>Porównaj modele${S.cols.length>4?' (maks. 4)':''}:</span>${S.cols.map((c,i)=>`<button type="button" class="nhx-chip" data-ci="${i}">${nhEsc(c)}</button>`).join('')}</div>`:''}
      <div class="nhx-spec"></div>
      <p class="nhx-empty" hidden>Brak parametrów pasujących do wyszukiwania.</p>
      ${S.notes&&nhTxt(S.notes)?`<div class="nhx-notes">${S.notes}</div>`:''}
    </div></section>`; }
  /* --- Funkcje --- */
  const F=(d.feat||[]).filter(f=>f.t&&(nhTxt(f.d)||f.sub.length));
  if(F.length){ tabs.push(['nhFeat','Funkcje']);
    html+=`<section class="nhx-sec" id="nhFeat"><div class="wrap">
      <div class="nhx-head"><div><div class="eyebrow">Technologia</div><h2 class="display chrome nhx-h">Funkcje i wyposażenie</h2></div><span class="nhx-count">${F.length}</span></div>
      <div class="nhx-feats">${F.map((f,i)=>{ const im=f.img||(f.sub.find(x=>x.img)||{}).img; return `<button class="nhx-feat reveal${i>=6?' nhx-more':''}" data-fi="${i}">
        <div class="nhx-fimg">${im?`<img loading="lazy" src="${NHI(im,500)}" alt="">`:'<i class="nhx-noimg"></i>'}</div>
        <div class="nhx-fbody">${f.e?`<small>${nhEsc(nhCap(f.e))}</small>`:''}<h3>${nhEsc(nhCap(f.t))}</h3><p>${nhEsc(nhTxt(f.d||(f.sub[0]||{}).d).slice(0,170))}…</p><span>Czytaj więcej →</span></div></button>`; }).join('')}</div>
      ${F.length>6?`<div class="nhx-center"><button class="btn btn-ghost nhx-showall" type="button">Pokaż wszystkie funkcje (${F.length})</button></div>`:''}
    </div></section>`; }
  /* --- Broszury --- */
  const B=(d.br||[]).filter(b=>b[1]);
  if(B.length){ tabs.push(['nhBr','Broszury']);
    html+=`<section class="nhx-sec" id="nhBr"><div class="wrap"><div class="nhx-brs">${B.map(b=>`<a class="nhx-br chrome-frame" href="${b[1]}" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" width="26" height="26"><path d="M6 2h9l5 5v15H6z" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M15 2v5h5M9 13h6M9 17h6" stroke="currentColor" stroke-width="1.6" fill="none"/></svg><span><b>${nhEsc(b[0]||'Broszura')}</b><small>PDF${b[2]?' · '+String(b[2]).replace('.',',')+' MB':''}</small></span><em>Pobierz ↓</em></a>`).join('')}</div></div></section>`; }
  const dEl=document.querySelector('[data-nhdesc]'); const src=nhTxt((d.hero&&d.hero.d)||(ov[0]&&ov[0].d)||'');
  if(dEl&&src.length>60){ let t=src.replace(/^[A-ZĄĆĘŁŃÓŚŹŻ0-9™®&\-–.,:!?%/ ]{6,}?\s(?=[A-ZĄĆĘŁŃÓŚŹŻ][a-ząćęłńóśźż])/,'').slice(0,340); const k=Math.max(t.lastIndexOf('. '),t.lastIndexOf('! ')); t=k>120?t.slice(0,k+1):t.replace(/\s+\S*$/,'')+'…'; dEl.textContent=t; }
  if(!tabs.length){ box.remove(); return; }
  box.innerHTML=`<nav class="nhx-tabs"><div class="wrap">${tabs.map(([id,l])=>`<a href="#" data-nhgo="${id}">${l}</a>`).join('')}<a class="nhx-tabs-cta" href="#oddzialy">Zapytaj o cenę</a></div></nav>${html}
    <p class="wrap nhx-src">Dane techniczne: New Holland Agriculture. Wyposażenie i parametry mogą się różnić w zależności od rynku — szczegóły potwierdzi doradca Rolmax.</p>`;
  const hdr=document.querySelector('header'); if(hdr) box.style.setProperty('--hdr-h',hdr.getBoundingClientRect().bottom+'px');
  if(typeof animate==='function') animate();
  /* nawigacja */
  const go=id=>{ const t=document.getElementById(id); if(!t) return; const hh=(document.querySelector('header')||{}).offsetHeight||0;
    window.scrollTo({top:t.getBoundingClientRect().top+scrollY-hh-58,behavior:'smooth'}); };
  document.querySelectorAll('[data-nhgo]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();go(a.dataset.nhgo);}));
  const tabA=[...box.querySelectorAll('.nhx-tabs [data-nhgo]')];
  const spy=()=>{ if(!document.body.contains(box)){ removeEventListener('scroll',spy); return; } if(hdr) box.style.setProperty('--hdr-h',Math.max(0,hdr.getBoundingClientRect().bottom)+'px'); let cur=tabA[0];
    tabA.forEach(a=>{ const t=document.getElementById(a.dataset.nhgo); if(t&&t.getBoundingClientRect().top<innerHeight*.4) cur=a; });
    tabA.forEach(a=>a.classList.toggle('on',a===cur)); };
  addEventListener('scroll',spy,{passive:true}); spy();
  /* specyfikacje */
  if(S&&S.g.length){
    const sec=box.querySelector('#nhSpec'), wrapT=sec.querySelector('.nhx-spec'), inp=sec.querySelector('input'), allB=sec.querySelector('.nhx-all');
    const max=Math.min(4,S.cols.length); let sel=S.cols.map((_,i)=>i).slice(0,max); const open=new Set([0]);
    const chips=[...sec.querySelectorAll('.nhx-chip')];
    const hl=(t,q)=>{ t=nhEsc(t); if(!q) return t; const n=nhNorm(t); const i=n.indexOf(q); return i<0?t:t.slice(0,i)+'<mark>'+t.slice(i,i+q.length)+'</mark>'+t.slice(i+q.length); };
    const draw=()=>{ const q=nhNorm(inp.value.trim()); let hits=0;
      chips.forEach(c=>c.classList.toggle('on',sel.includes(+c.dataset.ci)));
      const mob=innerWidth<700; const cols=(mob?`44vw repeat(${sel.length},minmax(92px,1fr))`:`minmax(0,2fr) repeat(${sel.length},minmax(0,1fr))`)+`;min-width:${mob?Math.round(innerWidth*.44)+sel.length*92:240+sel.length*120}px`;
      wrapT.innerHTML=S.g.map(([g,rows],gi)=>{ const rr=rows.filter(r=>!q||nhNorm(r[0]).includes(q)||sel.some(i=>nhNorm(r[i+1]).includes(q))||nhNorm(g).includes(q));
        if(q&&!rr.length) return ''; hits+=rr.length; const isOpen=q?true:open.has(gi);
        return `<div class="nhx-grp${isOpen?' open':''}" data-gi="${gi}"><button type="button" class="nhx-gh"><span>${hl(g.replace(/\*+$/,''),q)}</span><small>${rr.length}</small><i></i></button>
          <div class="nhx-gb"><div class="nhx-gbi"><div class="nhx-row nhx-rh" style="grid-template-columns:${cols}"><span></span>${sel.map(i=>`<b>${nhEsc(S.cols[i])}</b>`).join('')}</div>
          ${rr.map(r=>`<div class="nhx-row" style="grid-template-columns:${cols}"><span>${hl(r[0],q)}</span>${sel.map(i=>`<em>${r[i+1]?hl(r[i+1],q):'—'}</em>`).join('')}</div>`).join('')}</div></div></div>`; }).join('');
      sec.querySelector('.nhx-empty').hidden=!!hits; allB.textContent=open.size===S.g.length?'Zwiń wszystko':'Rozwiń wszystko'; };
    wrapT.addEventListener('click',e=>{ const b=e.target.closest('.nhx-gh'); if(!b) return; const g=b.parentElement, gi=+g.dataset.gi;
      if(inp.value.trim()){ g.classList.toggle('open'); return; } open.has(gi)?open.delete(gi):open.add(gi); g.classList.toggle('open'); allB.textContent=open.size===S.g.length?'Zwiń wszystko':'Rozwiń wszystko'; });
    allB.addEventListener('click',()=>{ if(open.size===S.g.length) open.clear(); else S.g.forEach((_,i)=>open.add(i)); inp.value=''; draw(); });
    let tq; inp.addEventListener('input',()=>{ clearTimeout(tq); tq=setTimeout(draw,120); });
    chips.forEach(c=>c.addEventListener('click',()=>{ const i=+c.dataset.ci;
      if(sel.includes(i)){ if(sel.length>1) sel=sel.filter(x=>x!==i); } else { sel.push(i); if(sel.length>max) sel.shift(); }
      sel.sort((a,b)=>a-b); draw(); }));
    box.querySelectorAll('.nhx-model').forEach(b=>b.addEventListener('click',()=>{ const ci=S.cols.indexOf(M[+b.dataset.mi].t);
      if(ci>=0&&!sel.includes(ci)){ sel.push(ci); if(sel.length>max) sel.shift(); sel.sort((a,b)=>a-b); }
      draw(); go('nhSpec'); }));
    draw();
  } else box.querySelectorAll('.nhx-model').forEach(b=>b.addEventListener('click',()=>scrollToSec('oddzialy')));
  const mm=box.querySelector('.nhx-mmore'); if(mm) mm.addEventListener('click',()=>{ const open=mm.classList.toggle('on');
    box.querySelectorAll('.nhx-model[data-mi]').forEach(b=>{ if(+b.dataset.mi>=4){ b.classList.toggle('nhx-mhide',!open); if(open) b.classList.add('in','visible','show'); } });
    mm.textContent=open?'Pokaż mniej':`Pokaż więcej modeli (${mm.dataset.n})`; if(!open) go('nhModels'); });
  /* funkcje — okno ze szczegółami */
  const sa=box.querySelector('.nhx-showall'); if(sa) sa.addEventListener('click',()=>{ box.querySelectorAll('.nhx-more').forEach(x=>x.classList.remove('nhx-more')); sa.parentElement.remove(); });
  box.querySelectorAll('.nhx-feat').forEach(b=>b.addEventListener('click',()=>{ const f=F[+b.dataset.fi];
    const m=document.createElement('div'); m.className='nhx-modal';
    m.innerHTML=`<div class="nhx-dlg chrome-frame" role="dialog" aria-modal="true"><button class="nhx-x" aria-label="Zamknij">×</button>
      ${f.img?`<img class="nhx-dimg" src="${NHI(f.img,1000)}" alt="">`:''}<div class="nhx-dbody">${f.e?`<div class="eyebrow">${nhEsc(nhCap(f.e))}</div>`:''}<h3 class="display chrome">${nhEsc(nhCap(f.t))}</h3><div class="nhx-rt">${f.d||''}</div>
      ${f.sub.map(x=>`<div class="nhx-sub">${x.img?`<img loading="lazy" src="${NHI(x.img,500)}" alt="">`:''}<div>${x.t?`<h4>${nhEsc(nhCap(x.t))}</h4>`:''}<div class="nhx-rt">${x.d||''}</div></div></div>`).join('')}
      <a class="btn btn-chrome btn-shine" href="#oddzialy">Zapytaj doradcę Rolmax</a></div></div>`;
    const close=()=>{ m.classList.remove('in'); setTimeout(()=>m.remove(),250); document.documentElement.style.overflow=''; removeEventListener('keydown',esc); };
    const esc=e=>{ if(e.key==='Escape') close(); };
    m.addEventListener('click',e=>{ if(e.target===m||e.target.closest('.nhx-x')||e.target.closest('a[href="#oddzialy"]')) close(); });
    addEventListener('keydown',esc); document.body.appendChild(m); document.documentElement.style.overflow='hidden'; requestAnimationFrame(()=>m.classList.add('in'));
  }));
}



/* Wstążka: dopasowanie rozmiaru, a gdy brak miejsca — menu pod trzema kreskami */
(()=>{const hdr=document.querySelector('.site-header'), nav=document.getElementById('nav'), bur=document.getElementById('navBurger'), pan=document.getElementById('navPanel');
 const steps=['nav-l','nav-m','nav-s','nav-xs','nav-xxs'];
 const fit=()=>{ hdr.classList.remove('nav-collapsed',...steps);
   for(const c of steps){ hdr.classList.add(c); if(nav.scrollWidth<=nav.clientWidth+1) return; hdr.classList.remove(c); }
   hdr.classList.add('nav-xxs','nav-collapsed'); };
 const build=()=>{ const all=hdr.classList.contains('nav-collapsed'); pan.innerHTML='<div class="np-grid">'+[...nav.children].filter(li=>all||li.classList.contains('nav-more')).map(li=>{ const el=li.firstElementChild, ic=el.querySelector('.ni').outerHTML, t=el.querySelector('.nt').firstChild.textContent.trim();
     if(li.dataset.mega==='oferta') return `<a class="np-item" href="${CU('')}">${ic}<span>${t}</span></a>`;
     if(li.dataset.mega==='cnh') return `<a class="np-item" href="#cnh-finansowanie">${ic}<span>Finansowanie</span></a>`;
     if(li.dataset.mega==='uslugi') return `<button class="np-item np-sub" type="button" aria-expanded="false">${ic}<span>${t}</span></button>`;
     return `<a class="np-item" href="${el.getAttribute('href')}">${ic}<span>${t}</span></a>`; }).join('')+'</div>'+
     (all?`<div class="np-subl" hidden>${SVC.map(c=>`<a href="#usluga-${c.s}">${c.n}</a>`).join('')}</div>`:''); };
 const close=()=>{ pan.hidden=true; bur.classList.remove('on'); bur.setAttribute('aria-expanded','false'); };
 bur.addEventListener('click',e=>{ e.stopPropagation(); const o=pan.hidden; if(o) build(); pan.hidden=!o; bur.classList.toggle('on',o); bur.setAttribute('aria-expanded',String(o)); });
 pan.addEventListener('click',e=>{ const sb=e.target.closest('.np-sub'); if(sb){ const l=pan.querySelector('.np-subl'); l.hidden=!l.hidden; sb.setAttribute('aria-expanded',String(!l.hidden)); sb.classList.toggle('on',!l.hidden); return; } if(e.target.closest('a')) close(); });
 document.addEventListener('click',e=>{ if(!pan.hidden&&!pan.contains(e.target)) close(); });
 addEventListener('keydown',e=>{ if(e.key==='Escape') close(); });
 let t; addEventListener('resize',()=>{ clearTimeout(t); t=setTimeout(()=>{ fit(); close(); },60); });
 fit(); if(document.fonts) document.fonts.ready.then(fit); addEventListener('load',fit);
})();

/* Wstążka: zaznaczenie aktywnej zakładki */
(()=>{const nav=document.getElementById('nav'); const items=[...nav.children];
 const mark=()=>{ const h=location.hash.slice(1)||'home';
   items.forEach(li=>{ const a=li.firstElementChild, href=a.getAttribute('href')||''; let on=false;
     if(li.dataset.mega==='oferta') on=/^(oferta|maszyna-)/.test(h);
     else if(li.dataset.mega==='cnh') on=/^cnh-/.test(h);
     else if(li.dataset.mega==='uslugi') on=/^usluga-(likwidacja|rolnictwo)/.test(h);
     else on=href==='#'+h; li.classList.toggle('is-active',on); }); };
 addEventListener('hashchange',mark); mark(); })();
/* ===================== JAZDA PRÓBNA — panel rezerwacji ===================== */
const DR_GEO={"areas":[{"k":"p","n":"bialski","r":"por","d":"M116.0 16.7 L117.2 17.6 L118.2 16.9 L119.1 17.1 L118.2 18.6 L118.3 19.8 L120.0 20.4 L120.4 21.7 L121.7 22.2 L122.6 23.2 L125.1 23.2 L126.2 25.4 L127.8 26.4 L128.7 27.8 L128.3 28.7 L129.3 31.0 L129.5 33.5 L130.3 34.8 L130.8 36.2 L129.4 37.1 L129.7 38.5 L128.5 38.7 L127.7 40.0 L128.1 41.8 L126.6 42.5 L126.1 43.3 L126.5 44.7 L127.6 45.8 L125.8 47.4 L126.4 49.4 L125.5 51.6 L126.6 51.9 L127.2 53.4 L127.9 55.0 L127.1 56.1 L127.3 57.0 L125.0 57.9 L124.6 59.0 L122.6 59.2 L121.0 60.7 L119.7 60.0 L120.2 59.0 L116.9 56.9 L116.4 57.2 L115.8 58.5 L115.7 60.8 L113.9 60.7 L112.9 61.2 L112.8 62.2 L113.7 62.8 L110.2 66.4 L108.4 67.4 L108.8 69.3 L107.8 69.3 L107.3 67.7 L105.5 65.3 L102.2 63.6 L100.0 63.4 L98.5 64.5 L97.4 63.4 L97.1 62.2 L94.9 59.7 L92.1 59.6 L91.4 59.9 L90.2 58.8 L90.2 58.0 L89.2 57.0 L90.0 53.8 L90.6 50.7 L91.6 48.2 L90.5 46.9 L90.0 45.6 L85.7 45.7 L82.7 48.4 L80.3 50.3 L80.3 48.8 L79.3 48.7 L76.2 49.4 L74.7 49.3 L74.1 51.8 L72.9 53.7 L71.6 53.8 L70.8 52.1 L70.8 51.0 L72.5 47.7 L72.9 44.9 L73.9 44.5 L73.9 43.1 L73.4 41.2 L71.2 40.8 L70.4 41.0 L69.3 40.2 L68.1 41.5 L67.2 40.7 L66.0 41.1 L65.3 40.1 L64.8 38.1 L64.5 36.8 L64.8 35.1 L63.8 33.9 L64.1 33.1 L65.0 31.8 L66.5 31.3 L67.0 28.7 L66.8 26.9 L65.7 25.9 L67.0 24.5 L68.9 23.2 L68.8 24.2 L70.3 25.2 L72.3 25.5 L73.0 26.9 L74.3 28.2 L75.6 27.1 L77.6 27.0 L78.3 28.4 L79.4 28.6 L81.6 28.7 L81.9 27.3 L81.1 25.9 L81.6 24.0 L83.2 23.8 L84.6 24.8 L85.7 23.5 L84.9 22.9 L83.5 21.3 L84.1 20.5 L86.8 19.1 L86.3 17.8 L89.5 17.6 L89.9 17.2 L92.2 18.0 L90.4 16.8 L89.7 15.2 L89.7 13.6 L91.8 11.3 L92.6 11.5 L93.7 9.4 L95.8 6.2 L97.5 7.0 L98.9 6.7 L100.4 7.2 L100.6 9.3 L99.9 11.0 L100.5 12.3 L104.9 13.5 L106.2 12.9 L106.5 13.8 L108.9 14.4 L110.7 14.2 L111.0 15.4 L112.7 15.5 L112.7 17.1 L113.9 16.9 L114.8 17.7 L116.0 16.7Z"},{"k":"p","n":"biłgorajski","r":"pau","d":"M72.7 158.7 L73.5 159.9 L74.6 162.8 L77.2 163.5 L77.3 164.7 L75.9 164.5 L74.8 166.2 L75.2 169.3 L73.8 170.8 L76.7 172.9 L76.8 175.3 L77.4 171.9 L80.6 170.6 L79.8 171.4 L81.6 175.5 L83.4 174.9 L84.2 177.7 L85.4 177.7 L86.4 178.6 L87.6 179.9 L86.5 180.4 L87.7 181.4 L88.3 183.1 L89.6 181.7 L89.8 182.7 L93.5 181.6 L94.7 181.6 L97.1 183.0 L99.0 185.4 L98.7 186.8 L97.7 186.6 L95.0 188.3 L95.6 190.3 L95.2 190.9 L93.6 189.3 L90.7 192.8 L95.1 197.0 L96.6 198.3 L95.5 199.6 L93.3 202.0 L91.9 202.7 L91.1 204.4 L88.5 206.3 L86.0 205.5 L84.2 205.8 L80.2 204.9 L78.8 205.5 L77.8 205.2 L76.5 204.8 L71.3 204.8 L69.4 205.9 L68.1 205.1 L65.1 204.7 L63.1 203.9 L63.1 202.5 L63.9 201.7 L65.9 201.4 L68.1 200.4 L68.1 199.8 L65.5 199.2 L63.5 199.7 L62.4 200.1 L61.6 199.4 L59.2 199.3 L56.8 200.6 L56.6 199.7 L55.3 199.5 L53.3 197.9 L53.4 196.1 L51.4 195.0 L50.5 195.6 L50.9 192.7 L53.0 193.1 L53.9 191.6 L53.7 189.8 L52.9 188.8 L56.6 189.5 L57.7 189.5 L58.3 190.3 L59.2 189.8 L60.0 188.2 L61.6 187.4 L60.6 186.7 L60.8 184.0 L59.0 184.4 L58.6 181.2 L57.7 180.1 L58.6 179.7 L58.7 177.8 L57.6 176.7 L57.9 176.1 L59.7 176.6 L62.3 175.8 L64.2 173.6 L65.5 172.5 L66.5 171.3 L67.7 171.2 L67.6 169.8 L66.1 168.6 L65.6 166.0 L65.3 165.3 L63.5 163.7 L65.8 162.4 L66.0 160.0 L67.5 158.3 L66.3 156.8 L65.3 154.9 L64.4 154.8 L64.3 152.9 L63.5 151.8 L61.3 151.2 L62.1 150.4 L62.7 151.1 L65.8 149.2 L67.6 150.2 L69.4 147.8 L69.7 147.0 L73.4 146.6 L75.3 147.2 L75.5 150.5 L75.9 151.7 L79.3 153.8 L79.9 152.8 L80.7 154.2 L79.8 155.7 L79.4 156.6 L77.7 155.9 L76.8 157.2 L75.0 158.1 L73.1 157.9 L72.7 158.7Z"},{"k":"p","n":"chełmski","r":"jar","d":"M124.9 107.9 L125.6 108.4 L127.1 108.5 L128.7 107.3 L131.2 107.7 L132.2 107.3 L133.3 110.5 L133.4 111.5 L134.3 112.6 L134.0 113.8 L135.2 113.9 L136.8 115.9 L138.4 116.5 L138.7 117.9 L140.3 119.0 L141.5 119.2 L142.3 121.0 L142.2 122.1 L141.1 123.2 L142.1 125.4 L142.4 126.8 L144.9 128.0 L145.1 132.2 L146.0 133.3 L145.2 134.4 L146.4 134.7 L145.8 137.5 L142.6 137.7 L143.3 141.6 L140.2 140.8 L137.0 141.8 L136.7 142.5 L134.5 142.4 L132.9 142.8 L132.9 140.2 L131.4 140.0 L131.2 140.9 L128.5 140.9 L125.3 141.9 L125.1 145.4 L125.2 146.5 L124.1 147.7 L123.5 148.0 L121.9 146.6 L119.8 145.5 L119.7 146.2 L117.6 146.1 L117.8 145.2 L116.6 144.4 L116.0 142.7 L114.8 141.7 L115.0 140.7 L113.6 138.6 L112.3 137.6 L113.8 135.3 L115.9 134.2 L116.2 133.5 L115.9 130.9 L114.6 131.2 L113.7 130.6 L110.2 130.0 L109.4 130.3 L107.1 130.2 L107.4 129.4 L104.9 129.3 L102.0 127.7 L100.7 126.5 L99.7 127.2 L98.4 125.1 L97.5 125.2 L93.6 126.1 L92.4 126.7 L91.8 125.3 L91.0 123.8 L92.0 122.5 L90.8 122.0 L91.0 120.4 L91.5 119.7 L90.3 119.6 L90.3 116.6 L90.3 114.5 L91.6 114.0 L92.2 112.8 L91.1 111.7 L92.7 110.9 L93.5 110.7 L96.4 111.3 L97.9 109.0 L100.7 108.8 L101.0 109.3 L101.9 109.2 L102.5 108.1 L101.2 107.1 L101.5 105.3 L102.2 105.3 L102.4 103.6 L103.0 103.5 L104.6 102.0 L105.5 100.4 L105.6 98.8 L107.9 99.1 L109.5 99.9 L111.9 99.7 L114.8 98.6 L115.9 99.9 L117.0 98.0 L117.7 97.6 L119.6 99.2 L119.0 100.2 L119.6 102.5 L122.8 103.3 L122.5 105.5 L124.0 104.9 L124.9 107.9Z"},{"k":"p","n":"hrubieszowski","r":"szc","d":"M128.4 149.6 L126.1 148.7 L125.2 148.7 L124.1 147.7 L125.2 146.5 L125.1 145.4 L125.3 141.9 L128.5 140.9 L131.2 140.9 L131.4 140.0 L132.9 140.2 L132.9 142.8 L134.5 142.4 L136.7 142.5 L137.0 141.8 L140.2 140.8 L143.3 141.6 L142.6 137.7 L145.8 137.5 L146.4 134.7 L147.7 135.9 L148.3 137.2 L148.5 139.9 L149.6 140.5 L150.3 142.3 L151.9 143.4 L152.9 144.7 L154.3 145.8 L155.9 146.2 L156.7 147.4 L158.3 148.2 L159.5 148.0 L159.3 149.3 L158.6 150.2 L156.6 151.4 L155.1 151.6 L152.9 151.0 L150.1 151.1 L149.5 151.5 L148.1 153.6 L147.7 155.5 L148.1 156.9 L149.0 157.8 L151.1 157.8 L151.7 160.3 L151.5 162.5 L153.3 163.3 L154.9 163.3 L155.1 163.9 L154.4 167.3 L155.8 168.1 L156.0 169.9 L155.4 170.5 L156.2 171.5 L156.1 173.4 L156.6 175.0 L156.0 177.2 L156.1 178.8 L154.8 184.7 L152.8 189.5 L152.5 190.5 L150.7 191.5 L150.2 193.8 L148.8 193.7 L150.0 193.1 L149.8 191.8 L146.5 191.0 L145.1 189.4 L142.6 187.9 L142.7 187.4 L144.3 186.9 L145.3 184.6 L146.1 184.5 L148.0 181.7 L147.7 180.5 L149.6 180.1 L148.8 178.6 L147.2 177.9 L145.4 177.2 L144.6 178.6 L143.4 179.3 L141.5 179.4 L140.9 177.4 L138.5 176.2 L136.5 176.1 L134.9 175.2 L135.3 174.1 L135.2 172.6 L136.2 171.0 L134.4 170.6 L133.6 171.3 L132.8 170.1 L131.8 167.7 L133.0 165.7 L131.2 166.0 L128.7 166.9 L126.8 166.6 L126.2 166.2 L126.9 164.1 L129.7 163.4 L129.1 161.9 L128.2 161.1 L129.0 159.7 L129.3 157.6 L128.8 155.8 L128.6 154.7 L127.6 153.7 L127.6 152.7 L128.4 149.6Z"},{"k":"p","n":"janowski","r":"zeb","d":"M39.6 169.7 L38.5 168.8 L38.0 168.4 L35.7 168.4 L33.9 168.0 L35.6 166.2 L35.7 164.4 L37.6 159.8 L37.4 158.9 L34.6 157.8 L35.3 155.3 L36.3 153.5 L37.1 153.6 L38.6 152.4 L39.1 151.3 L41.2 150.9 L41.5 151.9 L42.6 152.6 L42.3 153.6 L43.4 155.2 L44.1 154.3 L45.8 155.2 L46.3 156.2 L47.8 155.5 L47.2 153.6 L49.1 152.6 L50.4 152.9 L50.5 151.3 L51.0 148.5 L50.3 147.6 L51.3 146.8 L54.4 146.3 L54.8 143.7 L56.6 144.8 L57.6 143.9 L58.7 144.1 L58.9 147.9 L59.4 148.8 L58.4 150.2 L59.3 150.5 L59.7 151.0 L61.3 151.2 L63.5 151.8 L64.3 152.9 L64.4 154.8 L65.3 154.9 L66.3 156.8 L67.5 158.3 L66.0 160.0 L65.8 162.4 L63.5 163.7 L65.3 165.3 L65.6 166.0 L66.1 168.6 L67.6 169.8 L67.7 171.2 L66.5 171.3 L65.5 172.5 L64.2 173.6 L62.3 175.8 L59.7 176.6 L57.9 176.1 L57.6 176.7 L55.7 177.0 L54.2 175.8 L51.4 176.9 L48.8 174.6 L45.3 173.2 L43.8 173.3 L42.7 172.7 L40.5 172.5 L40.5 171.5 L39.6 169.7Z"},{"k":"p","n":"krasnostawski","r":"zeb","d":"M107.1 130.2 L109.4 130.3 L110.2 130.0 L113.7 130.6 L114.6 131.2 L115.9 130.9 L116.2 133.5 L115.9 134.2 L113.8 135.3 L112.3 137.6 L113.6 138.6 L115.0 140.7 L114.8 141.7 L116.0 142.7 L116.6 144.4 L117.8 145.2 L116.6 147.0 L115.9 147.2 L114.3 145.7 L112.2 145.4 L111.2 145.9 L107.5 145.0 L106.6 144.2 L105.8 144.3 L104.2 146.3 L102.8 146.8 L103.9 147.8 L103.1 149.5 L101.0 150.1 L100.4 150.0 L100.2 148.5 L97.2 147.4 L97.3 150.1 L96.3 150.8 L92.8 150.7 L92.9 149.8 L89.8 148.1 L88.0 150.5 L87.0 152.8 L84.5 152.6 L83.6 154.6 L82.1 154.0 L80.7 154.2 L79.9 152.8 L79.3 153.8 L75.9 151.7 L75.5 150.5 L75.3 147.2 L73.4 146.6 L72.8 144.3 L73.5 142.9 L75.2 142.4 L74.0 141.4 L74.5 140.0 L74.3 138.5 L76.0 137.7 L78.0 137.6 L80.1 138.5 L82.6 137.3 L82.5 136.1 L83.1 135.3 L84.8 134.2 L84.7 132.9 L81.6 132.6 L81.1 130.8 L80.2 130.1 L80.2 128.0 L80.7 128.1 L82.5 123.9 L83.3 122.7 L83.9 123.2 L85.2 123.1 L86.1 123.9 L87.7 124.4 L88.1 125.7 L90.0 126.3 L91.8 125.3 L92.4 126.7 L93.6 126.1 L97.5 125.2 L98.4 125.1 L99.7 127.2 L100.7 126.5 L102.0 127.7 L104.9 129.3 L107.4 129.4 L107.1 130.2Z"},{"k":"p","n":"kraśnicki","r":"zeb","d":"M27.2 136.3 L27.1 134.5 L26.3 132.9 L26.6 130.4 L28.5 129.2 L30.2 130.3 L33.8 130.0 L35.6 130.6 L36.2 131.4 L41.0 131.8 L42.1 131.8 L45.0 131.1 L45.1 129.9 L46.4 130.1 L47.5 130.1 L48.6 131.3 L49.3 135.1 L51.8 135.8 L53.4 136.7 L53.1 137.8 L54.4 139.5 L55.1 139.9 L54.7 141.3 L54.0 141.9 L53.5 143.3 L54.8 143.7 L54.4 146.3 L51.3 146.8 L50.3 147.6 L51.0 148.5 L50.5 151.3 L50.4 152.9 L49.1 152.6 L47.2 153.6 L47.8 155.5 L46.3 156.2 L45.8 155.2 L44.1 154.3 L43.4 155.2 L42.3 153.6 L42.6 152.6 L41.5 151.9 L41.2 150.9 L39.1 151.3 L38.6 152.4 L37.1 153.6 L36.3 153.5 L35.3 155.3 L33.3 154.8 L31.0 153.6 L28.7 153.1 L25.9 155.4 L24.7 156.7 L23.3 156.2 L22.0 157.7 L20.3 157.6 L18.5 157.0 L16.6 154.7 L16.7 152.8 L15.5 151.5 L15.1 150.6 L15.5 149.2 L14.8 147.2 L14.5 144.5 L13.4 141.8 L13.3 139.5 L13.6 137.6 L15.2 136.8 L17.2 137.1 L20.7 139.0 L22.7 139.1 L23.5 135.4 L24.2 134.9 L25.0 135.8 L27.2 136.3Z"},{"k":"p","n":"lubartowski","r":"lal","d":"M46.4 70.8 L46.5 69.1 L48.1 69.2 L50.1 64.2 L50.0 63.6 L51.2 63.8 L55.4 65.6 L57.1 68.0 L58.6 69.0 L60.5 69.0 L62.1 71.0 L63.2 71.5 L63.3 72.8 L64.9 73.8 L66.6 75.9 L67.5 75.7 L69.4 76.7 L70.5 77.9 L74.3 78.9 L74.3 82.9 L77.8 83.3 L78.1 81.9 L80.2 82.1 L80.4 78.8 L82.4 79.6 L82.8 80.6 L85.9 82.5 L87.3 82.4 L88.2 82.9 L87.9 83.7 L88.9 84.9 L87.9 85.5 L87.8 86.9 L86.8 88.2 L86.0 88.0 L86.6 91.6 L86.5 92.6 L86.2 95.1 L83.7 94.2 L83.1 95.1 L81.8 95.0 L79.7 96.4 L78.2 96.8 L76.7 96.6 L76.6 95.4 L75.2 94.7 L73.9 94.8 L73.1 93.8 L71.5 96.2 L70.2 96.3 L67.9 97.1 L67.0 98.6 L66.0 99.4 L65.7 97.8 L64.8 97.0 L62.8 97.0 L60.5 95.9 L59.6 96.1 L59.3 97.1 L60.7 97.4 L60.6 98.3 L59.3 98.2 L58.7 96.7 L57.1 97.4 L56.7 96.5 L55.1 96.7 L56.0 95.1 L55.7 94.6 L53.7 94.1 L51.7 95.9 L52.3 97.3 L51.2 98.0 L50.6 96.7 L49.4 95.7 L49.7 92.5 L48.7 93.2 L47.4 92.0 L46.9 92.3 L43.9 92.2 L42.0 91.9 L40.2 92.2 L41.0 91.3 L38.2 89.2 L37.0 86.2 L37.0 85.2 L39.7 83.9 L41.1 84.0 L41.8 83.5 L41.3 82.0 L40.6 81.8 L40.7 79.9 L39.3 78.7 L39.0 77.6 L38.1 76.6 L36.8 76.6 L38.3 74.6 L40.2 74.4 L40.3 73.7 L38.0 72.4 L37.7 71.1 L36.9 70.6 L37.2 69.0 L39.2 70.2 L39.4 69.7 L41.5 70.3 L41.4 70.9 L43.2 71.2 L43.2 70.3 L44.9 68.0 L45.4 69.9 L46.4 70.8Z"},{"k":"p","n":"łęczyński","r":"zeb","d":"M74.2 105.0 L69.0 102.3 L67.5 100.3 L67.8 99.3 L67.0 98.6 L67.9 97.1 L70.2 96.3 L71.5 96.2 L73.1 93.8 L73.9 94.8 L75.2 94.7 L76.6 95.4 L76.7 96.6 L78.2 96.8 L79.7 96.4 L81.8 95.0 L83.1 95.1 L83.7 94.2 L86.2 95.1 L86.5 92.6 L88.0 93.3 L89.0 91.5 L91.1 93.2 L91.7 92.9 L92.3 93.6 L91.4 95.0 L93.1 95.9 L93.0 96.8 L93.5 98.3 L96.5 98.4 L98.1 98.8 L99.0 99.6 L100.0 99.2 L101.3 100.1 L102.4 102.2 L104.6 102.0 L103.0 103.5 L102.4 103.6 L102.2 105.3 L101.5 105.3 L101.2 107.1 L102.5 108.1 L101.9 109.2 L101.0 109.3 L100.7 108.8 L97.9 109.0 L96.4 111.3 L93.5 110.7 L92.7 110.9 L91.1 111.7 L92.2 112.8 L91.6 114.0 L90.3 114.5 L90.3 116.6 L87.7 117.1 L87.8 115.4 L86.2 115.4 L84.2 116.5 L83.8 117.4 L81.6 117.2 L79.9 116.9 L79.0 116.2 L79.1 114.3 L78.0 111.5 L78.9 110.1 L77.8 107.9 L76.7 107.7 L75.7 106.5 L73.3 107.2 L73.4 105.8 L74.2 105.0Z"},{"k":"p","n":"łukowski","r":"por","d":"M59.5 41.6 L60.6 42.1 L60.6 43.5 L61.1 47.0 L60.2 46.0 L59.1 46.4 L57.3 47.7 L55.8 46.4 L55.3 49.4 L53.6 50.8 L51.5 48.5 L49.8 49.6 L49.3 48.4 L47.5 49.0 L48.2 49.6 L47.4 50.8 L48.4 51.6 L47.2 53.7 L48.0 54.4 L49.8 54.8 L50.1 55.8 L50.0 56.7 L51.1 58.0 L52.4 60.4 L51.5 61.4 L50.8 63.1 L49.9 63.6 L50.1 64.2 L48.1 69.2 L46.5 69.1 L46.4 70.8 L45.4 69.9 L44.9 68.0 L43.2 70.3 L43.2 71.2 L41.4 70.9 L41.5 70.3 L39.4 69.7 L39.2 70.2 L37.2 69.0 L36.2 69.5 L34.9 68.2 L35.4 67.2 L33.7 65.5 L33.8 64.5 L32.5 63.0 L30.8 62.7 L29.7 62.2 L28.9 64.1 L28.1 62.5 L28.9 62.1 L28.7 59.0 L29.1 57.0 L25.8 56.8 L23.9 56.4 L22.3 55.6 L21.4 52.4 L19.9 51.0 L18.5 51.7 L17.0 51.4 L15.4 50.5 L17.9 49.0 L19.6 46.4 L19.1 44.6 L17.9 43.8 L18.2 42.2 L16.7 40.7 L17.3 39.6 L17.6 37.9 L18.1 37.7 L19.4 37.2 L21.1 35.8 L23.3 35.7 L25.0 33.8 L25.5 34.1 L26.9 32.8 L28.3 32.9 L29.3 34.2 L32.2 34.9 L33.3 34.6 L34.2 33.5 L34.6 32.2 L38.4 33.6 L41.3 34.4 L42.7 33.3 L43.7 31.3 L45.3 31.3 L45.3 34.3 L46.7 35.3 L48.4 34.3 L48.9 33.3 L50.3 33.6 L52.2 33.3 L53.6 32.1 L54.5 29.6 L55.3 28.3 L57.4 28.2 L58.2 29.9 L61.2 31.2 L63.2 31.3 L63.2 32.3 L64.1 33.1 L63.8 33.9 L64.8 35.1 L64.5 36.8 L64.8 38.1 L62.1 37.7 L61.2 38.2 L60.4 40.9 L59.5 41.6Z"},{"k":"p","n":"opolski","r":"par","d":"M13.0 112.5 L13.6 111.9 L13.0 109.6 L13.9 108.7 L16.3 107.5 L16.7 105.6 L18.2 104.1 L19.8 105.8 L20.4 107.2 L21.1 107.9 L22.1 107.6 L22.0 105.8 L23.8 104.9 L26.3 105.4 L25.8 106.2 L27.6 107.0 L29.0 105.6 L30.3 105.8 L30.6 107.2 L33.3 108.2 L33.1 108.8 L35.0 109.8 L35.6 109.3 L35.8 109.9 L34.0 111.1 L34.5 112.7 L35.3 113.1 L34.9 115.5 L35.5 116.1 L34.1 117.6 L32.6 117.9 L32.7 119.4 L34.7 119.5 L36.2 119.9 L36.1 121.1 L37.9 122.2 L39.4 122.0 L39.4 124.4 L38.9 126.2 L39.6 127.2 L38.6 128.4 L38.6 130.4 L35.6 130.6 L33.8 130.0 L30.2 130.3 L28.5 129.2 L26.6 130.4 L26.3 132.9 L27.1 134.5 L27.2 136.3 L25.0 135.8 L24.2 134.9 L23.5 135.4 L22.7 139.1 L20.7 139.0 L17.2 137.1 L15.2 136.8 L13.6 137.6 L13.9 136.3 L13.7 134.1 L12.7 132.8 L12.9 131.7 L14.2 130.3 L13.9 129.1 L12.7 127.8 L12.4 125.5 L11.9 123.4 L12.5 121.5 L11.7 120.5 L12.0 117.9 L11.6 116.0 L11.8 114.8 L13.0 112.5Z"},{"k":"p","n":"parczewski","r":"maj","d":"M74.2 66.3 L76.6 61.7 L78.6 62.2 L79.8 60.9 L82.1 60.7 L83.0 58.2 L83.6 58.0 L84.2 55.9 L86.7 56.4 L86.3 57.6 L87.8 57.8 L89.2 57.0 L90.2 58.0 L90.2 58.8 L91.4 59.9 L92.1 59.6 L94.9 59.7 L97.1 62.2 L97.4 63.4 L98.5 64.5 L100.0 63.4 L102.2 63.6 L105.5 65.3 L107.3 67.7 L107.8 69.3 L107.7 71.3 L107.2 72.2 L103.6 71.8 L103.8 73.9 L102.0 74.4 L102.0 73.1 L100.4 73.6 L98.9 75.4 L98.5 77.6 L98.0 77.3 L96.9 79.1 L97.4 79.4 L100.7 83.3 L101.3 83.6 L99.8 88.3 L98.8 89.1 L94.0 88.4 L93.4 88.8 L94.0 90.5 L92.7 90.4 L91.7 92.9 L91.1 93.2 L89.0 91.5 L88.0 93.3 L86.5 92.6 L86.6 91.6 L86.0 88.0 L86.8 88.2 L87.8 86.9 L87.9 85.5 L88.9 84.9 L87.9 83.7 L88.2 82.9 L87.3 82.4 L85.9 82.5 L82.8 80.6 L82.4 79.6 L80.4 78.8 L80.2 82.1 L78.1 81.9 L77.8 83.3 L74.3 82.9 L74.3 78.9 L70.5 77.9 L69.4 76.7 L67.5 75.7 L67.9 73.2 L67.0 72.0 L68.8 72.1 L70.6 68.9 L70.4 67.3 L71.8 66.9 L73.6 67.3 L74.2 66.3Z"},{"k":"p","n":"puławski","r":"par","d":"M22.5 80.7 L24.3 78.2 L25.7 77.5 L27.3 77.5 L28.7 78.2 L29.6 77.8 L32.4 77.8 L35.3 77.7 L35.9 76.8 L36.8 76.6 L38.1 76.6 L39.0 77.6 L39.3 78.7 L40.7 79.9 L40.6 81.8 L41.3 82.0 L41.8 83.5 L41.1 84.0 L39.7 83.9 L37.0 85.2 L37.0 86.2 L38.2 89.2 L41.0 91.3 L40.2 92.2 L42.0 91.9 L43.9 92.2 L43.3 93.7 L43.4 95.0 L42.2 96.9 L41.7 98.4 L43.5 100.0 L40.8 101.7 L41.3 102.6 L42.9 103.2 L43.0 104.3 L42.4 105.8 L43.9 106.2 L44.4 107.1 L43.1 108.2 L42.0 108.2 L40.3 108.8 L39.1 108.3 L36.5 108.6 L35.6 109.3 L35.0 109.8 L33.1 108.8 L33.3 108.2 L30.6 107.2 L30.3 105.8 L29.0 105.6 L27.6 107.0 L25.8 106.2 L26.3 105.4 L23.8 104.9 L22.0 105.8 L22.1 107.6 L21.1 107.9 L20.4 107.2 L19.8 105.8 L18.2 104.1 L16.7 105.6 L16.3 107.5 L14.8 106.6 L14.0 106.9 L12.7 105.9 L14.0 104.7 L14.6 101.9 L14.3 101.1 L15.4 99.6 L15.5 98.5 L14.5 97.0 L13.5 97.8 L12.3 96.8 L11.9 95.5 L10.6 95.9 L10.1 94.9 L10.5 93.7 L11.8 93.0 L12.6 92.2 L13.9 92.3 L15.0 93.0 L15.7 91.9 L15.9 90.2 L17.1 87.5 L16.0 87.2 L15.5 86.3 L15.9 83.8 L14.6 81.5 L14.6 80.2 L15.8 80.2 L18.0 81.7 L19.9 81.2 L20.9 80.5 L21.9 81.5 L22.5 80.7Z"},{"k":"p","n":"radzyński","r":"maj","d":"M70.8 52.1 L71.6 53.8 L72.9 53.7 L74.1 51.8 L74.7 49.3 L76.2 49.4 L79.3 48.7 L80.3 48.8 L80.3 50.3 L82.7 48.4 L85.7 45.7 L90.0 45.6 L90.5 46.9 L91.6 48.2 L90.6 50.7 L90.0 53.8 L89.2 57.0 L87.8 57.8 L86.3 57.6 L86.7 56.4 L84.2 55.9 L83.6 58.0 L83.0 58.2 L82.1 60.7 L79.8 60.9 L78.6 62.2 L76.6 61.7 L74.2 66.3 L73.6 67.3 L71.8 66.9 L70.4 67.3 L70.6 68.9 L68.8 72.1 L67.0 72.0 L67.9 73.2 L67.5 75.7 L66.6 75.9 L64.9 73.8 L63.3 72.8 L63.2 71.5 L62.1 71.0 L60.5 69.0 L58.7 69.0 L57.1 68.0 L55.4 65.6 L51.2 63.8 L50.0 63.6 L50.8 63.1 L51.5 61.4 L52.4 60.4 L51.1 58.0 L50.0 56.7 L50.1 55.8 L49.8 54.8 L48.0 54.4 L47.2 53.7 L48.4 51.6 L47.4 50.8 L48.2 49.6 L47.5 49.0 L49.3 48.4 L49.8 49.6 L51.5 48.5 L53.6 50.8 L55.3 49.4 L55.8 46.4 L57.3 47.7 L59.1 46.4 L60.2 46.0 L60.9 47.1 L60.6 43.5 L60.6 42.1 L59.5 41.6 L60.4 40.9 L61.2 38.2 L62.1 37.7 L64.8 38.1 L65.3 40.1 L66.0 41.1 L67.2 40.7 L68.1 41.5 L69.3 40.2 L70.4 41.0 L71.2 40.8 L73.4 41.2 L73.9 43.1 L73.9 44.5 L72.9 44.9 L72.5 47.7 L70.8 51.0 L70.8 52.1Z"},{"k":"p","n":"rycki","r":"por","d":"M13.6 78.6 L11.8 78.1 L9.6 78.9 L6.2 78.0 L3.4 76.4 L3.0 74.7 L1.0 73.2 L2.5 72.4 L2.3 69.6 L3.0 69.0 L7.1 71.5 L7.9 73.2 L9.3 73.8 L10.0 71.0 L12.7 70.3 L14.4 70.2 L15.1 69.1 L17.4 67.3 L17.7 65.6 L18.7 64.9 L17.3 63.8 L17.1 62.1 L14.8 60.6 L15.3 59.2 L16.7 58.1 L18.6 58.1 L18.8 57.2 L20.5 57.1 L22.3 55.6 L23.9 56.4 L25.8 56.8 L29.1 57.0 L28.7 59.0 L28.9 62.1 L28.1 62.5 L28.9 64.1 L29.7 62.2 L30.8 62.7 L32.5 63.0 L33.8 64.5 L33.7 65.5 L35.4 67.2 L34.9 68.2 L36.2 69.5 L37.2 69.0 L36.9 70.6 L37.7 71.1 L38.0 72.4 L40.3 73.7 L40.2 74.4 L38.3 74.6 L36.8 76.6 L35.9 76.8 L35.3 77.7 L32.4 77.8 L29.6 77.8 L28.7 78.2 L27.3 77.5 L25.7 77.5 L24.3 78.2 L22.5 80.7 L21.9 81.5 L20.9 80.5 L19.9 81.2 L18.0 81.7 L15.8 80.2 L14.6 80.2 L13.6 78.6Z"},{"k":"p","n":"świdnicki","r":"zac","d":"M73.7 126.5 L72.8 126.8 L70.6 126.1 L70.8 124.7 L68.3 124.4 L68.4 121.2 L67.9 120.5 L68.2 117.0 L69.0 115.9 L65.1 113.6 L65.8 113.4 L66.1 111.5 L66.7 110.8 L70.1 111.5 L71.5 110.0 L70.4 108.6 L73.3 107.2 L75.7 106.5 L76.7 107.7 L77.8 107.9 L78.9 110.1 L78.0 111.5 L79.1 114.3 L79.0 116.2 L79.9 116.9 L81.6 117.2 L83.8 117.4 L84.2 116.5 L86.2 115.4 L87.8 115.4 L87.7 117.1 L90.3 116.6 L90.3 119.6 L91.5 119.7 L91.0 120.4 L90.8 122.0 L92.0 122.5 L91.0 123.8 L91.8 125.3 L90.0 126.3 L88.1 125.7 L87.7 124.4 L86.1 123.9 L85.2 123.1 L83.9 123.2 L83.3 122.7 L82.5 123.9 L80.7 128.1 L80.2 128.0 L80.2 130.1 L81.1 130.8 L81.6 132.6 L84.7 132.9 L84.8 134.2 L83.1 135.3 L82.5 136.1 L82.6 137.3 L80.1 138.5 L78.0 137.6 L76.0 137.7 L74.4 136.7 L73.6 135.6 L75.8 133.1 L75.9 130.9 L74.3 129.5 L73.5 127.6 L73.7 126.5Z"},{"k":"p","n":"tomaszowski","r":"szc","d":"M104.6 187.6 L105.2 187.2 L106.3 185.0 L107.7 184.7 L107.4 182.2 L108.1 181.0 L106.2 180.3 L106.3 179.3 L107.1 176.9 L107.2 174.0 L111.4 173.9 L112.5 174.1 L113.1 175.4 L114.7 175.8 L118.1 175.7 L122.6 174.9 L124.3 176.6 L124.0 174.5 L125.2 173.6 L125.6 170.5 L125.1 167.3 L126.4 167.4 L126.8 166.6 L128.7 166.9 L131.2 166.0 L133.0 165.7 L131.8 167.7 L132.8 170.1 L133.6 171.3 L134.4 170.6 L136.2 171.0 L135.2 172.6 L135.3 174.1 L134.9 175.2 L136.5 176.1 L138.5 176.2 L140.9 177.4 L141.5 179.4 L143.4 179.3 L144.6 178.6 L145.4 177.2 L147.2 177.9 L148.8 178.6 L149.6 180.1 L147.7 180.5 L148.0 181.7 L146.1 184.5 L145.3 184.6 L144.3 186.9 L142.7 187.4 L142.6 187.9 L145.1 189.4 L146.5 191.0 L149.8 191.8 L150.0 193.1 L148.8 193.7 L146.7 193.6 L143.1 194.2 L138.1 194.5 L136.5 194.9 L134.0 195.9 L131.8 197.5 L131.0 199.7 L130.7 201.8 L127.8 203.0 L127.3 204.5 L126.0 205.1 L124.1 208.4 L122.1 209.8 L120.8 208.8 L119.6 208.9 L120.2 206.0 L118.7 205.0 L117.2 205.6 L116.4 204.7 L114.6 204.8 L113.6 204.2 L113.0 204.9 L115.1 200.5 L113.7 199.9 L113.1 198.6 L111.5 198.2 L110.7 196.1 L110.9 195.0 L112.0 194.5 L110.2 193.9 L109.9 194.8 L107.6 195.7 L106.9 197.0 L105.2 197.4 L103.5 198.5 L101.4 196.6 L99.8 195.6 L98.8 195.8 L96.6 198.3 L95.1 197.0 L90.7 192.8 L93.6 189.3 L95.2 190.9 L95.6 190.3 L95.0 188.3 L97.7 186.6 L98.7 186.8 L99.0 185.4 L99.4 185.9 L101.2 184.4 L102.6 186.3 L104.0 186.4 L104.6 187.6Z"},{"k":"p","n":"włodawski","r":"jar","d":"M98.5 77.6 L98.9 75.4 L100.4 73.6 L102.0 73.1 L102.0 74.4 L103.8 73.9 L103.6 71.8 L107.2 72.2 L107.7 71.3 L107.8 69.3 L108.8 69.3 L108.4 67.4 L110.2 66.4 L113.7 62.8 L112.8 62.2 L112.9 61.2 L113.9 60.7 L115.7 60.8 L115.8 58.5 L116.4 57.2 L116.9 56.9 L120.2 59.0 L119.7 60.0 L121.0 60.7 L120.7 62.0 L122.4 63.5 L122.8 65.2 L122.1 66.3 L122.5 68.2 L121.5 69.3 L121.6 70.0 L122.1 70.9 L121.6 74.9 L123.3 77.4 L123.4 78.3 L123.9 79.4 L123.2 79.9 L123.1 81.6 L126.2 82.6 L126.6 85.4 L127.7 86.4 L129.1 86.0 L129.8 87.5 L128.7 89.1 L128.5 90.4 L130.0 90.9 L130.2 92.2 L131.4 94.7 L130.1 95.6 L130.7 96.3 L130.2 98.1 L128.9 99.0 L128.7 100.3 L127.6 103.1 L128.9 106.1 L130.3 105.8 L132.2 107.3 L131.2 107.7 L128.7 107.3 L127.1 108.5 L125.6 108.4 L124.9 107.9 L124.0 104.9 L122.5 105.5 L122.8 103.3 L119.6 102.5 L119.0 100.2 L119.6 99.2 L117.7 97.6 L117.0 98.0 L115.9 99.9 L114.8 98.6 L111.9 99.7 L109.5 99.9 L107.9 99.1 L105.6 98.8 L105.5 100.4 L104.6 102.0 L102.4 102.2 L101.3 100.1 L100.0 99.2 L99.0 99.6 L98.1 98.8 L96.5 98.4 L93.5 98.3 L93.0 96.8 L93.1 95.9 L91.4 95.0 L92.3 93.6 L91.7 92.9 L92.7 90.4 L94.0 90.5 L93.4 88.8 L94.0 88.4 L98.8 89.1 L99.8 88.3 L101.3 83.6 L100.7 83.3 L97.4 79.4 L96.9 79.1 L98.0 77.3 L98.5 77.6Z"},{"k":"p","n":"zamojski","r":"pau","d":"M83.6 154.6 L84.5 152.6 L87.0 152.8 L88.0 150.5 L89.8 148.1 L92.9 149.8 L92.8 150.7 L96.3 150.8 L97.3 150.1 L97.2 147.4 L100.2 148.5 L100.4 150.0 L101.0 150.1 L103.1 149.5 L103.9 147.8 L102.8 146.8 L104.2 146.3 L105.8 144.3 L106.6 144.2 L107.5 145.0 L111.2 145.9 L112.2 145.4 L114.3 145.7 L115.9 147.2 L116.6 147.0 L117.8 145.2 L117.6 146.1 L119.7 146.2 L119.8 145.5 L121.9 146.6 L123.5 148.0 L124.1 147.7 L125.2 148.7 L126.1 148.7 L128.4 149.6 L127.6 152.7 L127.6 153.7 L128.6 154.7 L128.8 155.8 L129.3 157.6 L129.0 159.7 L128.2 161.1 L129.1 161.9 L129.7 163.4 L126.9 164.1 L126.2 166.2 L126.8 166.6 L126.4 167.4 L125.1 167.3 L125.6 170.5 L125.2 173.6 L124.0 174.5 L124.3 176.6 L122.6 174.9 L118.1 175.7 L114.7 175.8 L113.1 175.4 L112.5 174.1 L111.4 173.9 L107.2 174.0 L107.1 176.9 L106.3 179.3 L106.2 180.3 L108.1 181.0 L107.4 182.2 L107.7 184.7 L106.3 185.0 L105.2 187.2 L104.6 187.6 L104.0 186.4 L102.6 186.3 L101.2 184.4 L99.4 185.9 L99.0 185.4 L97.1 183.0 L94.7 181.6 L93.5 181.6 L89.8 182.7 L89.6 181.7 L88.3 183.1 L87.7 181.4 L86.5 180.4 L87.6 179.9 L86.4 178.6 L85.4 177.7 L84.2 177.7 L83.4 174.9 L81.6 175.5 L79.8 171.4 L80.6 170.6 L77.4 171.9 L76.8 175.3 L76.7 172.9 L73.8 170.8 L75.2 169.3 L74.8 166.2 L75.9 164.5 L77.3 164.7 L77.2 163.5 L74.6 162.8 L73.5 159.9 L72.7 158.7 L73.1 157.9 L75.0 158.1 L76.8 157.2 L77.7 155.9 L79.4 156.6 L79.8 155.7 L80.7 154.2 L82.1 154.0 L83.6 154.6Z"},{"k":"m","n":"Biała Podlaska","r":"por","d":"M95.4 35.4 L93.7 34.4 L92.4 34.7 L92.3 31.5 L93.6 29.6 L96.9 29.0 L97.3 29.8 L100.9 29.3 L101.0 31.7 L100.2 33.1 L98.7 34.3 L97.8 34.4 L95.4 35.4Z"},{"k":"m","n":"Chełm","r":"jar","d":"M122.6 121.9 L121.2 122.2 L120.9 124.0 L119.9 123.7 L118.3 124.5 L118.0 123.7 L116.1 123.4 L114.3 121.3 L114.0 120.1 L116.0 119.5 L116.7 118.2 L118.1 119.4 L119.6 119.7 L120.4 120.5 L121.9 120.9 L122.6 121.9Z"},{"k":"m","n":"Lublin","r":"lal","d":"M56.1 121.0 L55.0 120.1 L54.6 119.1 L57.4 116.4 L54.5 113.7 L54.1 112.8 L54.3 111.3 L55.4 110.7 L55.6 109.5 L54.3 109.5 L55.9 106.8 L57.7 106.4 L61.8 106.5 L63.4 106.9 L64.5 105.3 L65.7 106.0 L64.6 107.4 L64.8 108.8 L65.8 109.5 L67.3 109.7 L66.7 110.8 L66.1 111.5 L65.8 113.4 L65.1 113.6 L63.4 114.1 L64.0 115.5 L63.9 117.0 L59.8 117.4 L59.8 120.1 L57.0 120.3 L56.1 121.0Z"},{"k":"m","n":"Zamość","r":"pau","d":"M106.4 160.5 L106.9 160.6 L106.6 163.4 L106.1 163.5 L105.1 165.5 L103.9 165.8 L101.5 164.7 L101.1 162.6 L102.1 161.7 L104.7 160.2 L106.4 160.5Z"},{"k":"g","n":"Jabłonna","r":"zac","d":"M64.5 131.7 L59.5 129.4 L59.7 127.9 L58.5 126.3 L57.3 126.5 L58.0 125.8 L57.6 124.7 L59.8 125.0 L60.4 123.7 L60.4 122.1 L65.4 120.7 L67.9 120.5 L68.4 121.2 L68.3 124.4 L70.8 124.7 L70.6 126.1 L72.8 126.8 L72.2 127.7 L70.8 128.4 L71.1 129.2 L68.6 130.7 L67.5 129.9 L66.8 130.3 L67.3 131.9 L65.4 133.0 L64.5 131.7Z"},{"k":"g","n":"Strzyżewice","r":"zac","d":"M53.4 136.7 L51.8 135.8 L49.3 135.1 L48.6 131.3 L49.3 130.6 L50.8 127.8 L50.7 127.3 L51.9 125.3 L53.0 125.5 L53.3 122.7 L53.1 121.8 L54.6 121.5 L56.1 121.0 L56.9 121.6 L59.7 121.6 L60.4 122.1 L60.4 123.7 L59.8 125.0 L57.6 124.7 L58.0 125.8 L57.3 126.5 L55.7 127.6 L55.8 131.1 L54.5 132.2 L54.7 135.0 L54.4 137.1 L53.4 136.7Z"},{"k":"g","n":"Niedrzwica Duża","r":"lal","d":"M48.6 131.3 L47.5 130.1 L46.4 130.1 L45.6 127.2 L46.0 125.9 L45.1 124.7 L45.7 123.6 L44.4 122.0 L44.3 121.0 L45.0 120.3 L45.9 121.3 L47.2 121.3 L48.1 118.9 L48.2 116.7 L49.3 116.5 L50.6 117.5 L52.4 117.2 L54.6 119.1 L55.0 120.1 L54.6 121.5 L53.1 121.8 L53.3 122.7 L53.0 125.5 L51.9 125.3 L50.7 127.3 L50.8 127.8 L49.3 130.6 L48.6 131.3Z"},{"k":"g","n":"Konopnica","r":"lal","d":"M48.2 116.7 L47.2 115.9 L46.5 114.2 L46.4 112.9 L46.5 109.8 L46.8 108.8 L48.2 107.9 L51.0 108.8 L51.7 109.4 L54.3 109.5 L55.6 109.5 L55.4 110.7 L54.3 111.3 L54.1 112.8 L54.5 113.7 L57.4 116.4 L54.6 119.1 L52.4 117.2 L50.6 117.5 L49.3 116.5 L48.2 116.7Z"},{"k":"g","n":"Głusk","r":"zac","d":"M54.6 121.5 L55.0 120.1 L56.1 121.0 L54.6 121.5ZM60.4 122.1 L59.7 121.6 L56.9 121.6 L56.1 121.0 L57.0 120.3 L59.8 120.1 L59.8 117.4 L63.9 117.0 L64.0 115.5 L63.4 114.1 L65.1 113.6 L69.0 115.9 L68.2 117.0 L67.9 120.5 L65.4 120.7 L60.4 122.1Z"},{"k":"g","n":"Jastków","r":"lal","d":"M46.5 109.8 L44.7 108.2 L43.1 108.2 L44.4 107.1 L43.9 106.2 L42.4 105.8 L43.0 104.3 L42.9 103.2 L43.2 102.2 L45.7 101.8 L46.6 102.9 L47.7 102.6 L50.1 103.3 L51.1 102.8 L52.4 100.6 L53.1 101.3 L57.9 101.6 L57.1 102.4 L56.6 104.0 L57.7 106.4 L55.9 106.8 L54.3 109.5 L51.7 109.4 L51.0 108.8 L48.2 107.9 L46.8 108.8 L46.5 109.8Z"},{"k":"g","n":"Wojciechów","r":"zac","d":"M34.9 115.5 L35.3 113.1 L34.5 112.7 L34.0 111.1 L35.8 109.9 L35.6 109.3 L36.5 108.6 L39.1 108.3 L40.3 108.8 L42.0 108.2 L43.1 108.2 L44.7 108.2 L46.5 109.8 L46.4 112.9 L45.0 113.6 L42.1 114.0 L40.2 114.9 L38.3 113.4 L37.3 114.6 L35.8 114.6 L34.9 115.5Z"},{"k":"g","n":"Wólka","r":"lal","d":"M70.1 111.5 L66.7 110.8 L67.3 109.7 L65.8 109.5 L64.8 108.8 L64.6 107.4 L65.7 106.0 L64.5 105.3 L63.4 106.9 L61.8 106.5 L61.8 105.1 L63.4 105.8 L64.8 104.3 L64.8 103.2 L65.9 102.8 L66.2 103.7 L69.0 102.3 L74.2 105.0 L73.4 105.8 L73.3 107.2 L70.4 108.6 L71.5 110.0 L70.1 111.5Z"},{"k":"g","n":"Borzechów","r":"lal","d":"M41.0 131.8 L36.2 131.4 L35.6 130.6 L38.6 130.4 L38.6 128.4 L39.6 127.2 L38.9 126.2 L39.4 124.4 L41.3 125.3 L42.6 124.0 L42.5 123.1 L44.4 122.0 L45.7 123.6 L45.1 124.7 L46.0 125.9 L45.6 127.2 L46.4 130.1 L45.1 129.9 L45.0 131.1 L42.1 131.8 L41.0 131.8Z"},{"k":"g","n":"Bełżyce","r":"lal","d":"M46.4 112.9 L46.5 114.2 L47.2 115.9 L48.2 116.7 L48.1 118.9 L47.2 121.3 L45.9 121.3 L45.0 120.3 L44.3 121.0 L44.4 122.0 L42.5 123.1 L42.6 124.0 L41.3 125.3 L39.4 124.4 L39.4 122.0 L37.9 122.2 L36.1 121.1 L36.2 119.9 L34.7 119.5 L32.7 119.4 L32.6 117.9 L34.1 117.6 L35.5 116.1 L34.9 115.5 L35.8 114.6 L37.3 114.6 L38.3 113.4 L40.2 114.9 L42.1 114.0 L45.0 113.6 L46.4 112.9Z"},{"k":"g","n":"Bychawa","r":"zac","d":"M55.1 139.9 L54.4 139.5 L53.1 137.8 L53.4 136.7 L54.4 137.1 L54.7 135.0 L54.5 132.2 L55.8 131.1 L55.7 127.6 L57.3 126.5 L58.5 126.3 L59.7 127.9 L59.5 129.4 L64.5 131.7 L63.8 134.5 L62.7 135.0 L63.7 136.2 L62.9 137.7 L64.1 137.8 L64.0 139.3 L62.4 141.4 L59.5 143.3 L57.8 143.0 L56.5 141.9 L56.6 139.8 L55.1 139.9Z"},{"k":"g","n":"Niemce","r":"lal","d":"M57.7 106.4 L56.6 104.0 L57.1 102.4 L57.9 101.6 L53.1 101.3 L52.4 100.6 L51.2 98.0 L52.3 97.3 L51.7 95.9 L53.7 94.1 L55.7 94.6 L56.0 95.1 L55.1 96.7 L56.7 96.5 L57.1 97.4 L58.7 96.7 L59.3 98.2 L60.6 98.3 L60.7 97.4 L59.3 97.1 L59.6 96.1 L60.5 95.9 L62.8 97.0 L64.8 97.0 L65.7 97.8 L66.0 99.4 L67.0 98.6 L67.8 99.3 L67.5 100.3 L69.0 102.3 L66.2 103.7 L65.9 102.8 L64.8 103.2 L64.8 104.3 L63.4 105.8 L61.8 105.1 L61.8 106.5 L57.7 106.4Z"},{"k":"g","n":"Garbów","r":"lal","d":"M42.9 103.2 L41.3 102.6 L40.8 101.7 L43.5 100.0 L41.7 98.4 L42.2 96.9 L43.4 95.0 L43.3 93.7 L43.9 92.2 L46.9 92.3 L47.4 92.0 L48.7 93.2 L49.7 92.5 L49.4 95.7 L50.6 96.7 L51.2 98.0 L52.4 100.6 L51.1 102.8 L50.1 103.3 L47.7 102.6 L46.6 102.9 L45.7 101.8 L43.2 102.2 L42.9 103.2Z"},{"k":"g","n":"Krzczonów","r":"zac","d":"M64.0 139.3 L64.1 137.8 L62.9 137.7 L63.7 136.2 L62.7 135.0 L63.8 134.5 L64.5 131.7 L65.4 133.0 L67.3 131.9 L66.8 130.3 L67.5 129.9 L68.6 130.7 L71.1 129.2 L70.8 128.4 L72.2 127.7 L72.8 126.8 L73.7 126.5 L73.5 127.6 L74.3 129.5 L75.9 130.9 L75.8 133.1 L73.6 135.6 L74.4 136.7 L76.0 137.7 L74.3 138.5 L74.5 140.0 L74.0 141.4 L72.4 141.7 L72.4 139.7 L71.0 139.3 L69.4 138.1 L67.4 137.4 L64.9 139.0 L64.0 139.3Z"},{"k":"g","n":"Zakrzew","r":"zac","d":"M61.3 151.2 L59.7 151.0 L59.3 150.5 L58.4 150.2 L59.4 148.8 L58.9 147.9 L58.7 144.1 L57.6 143.9 L56.6 144.8 L54.8 143.7 L53.5 143.3 L54.0 141.9 L54.7 141.3 L55.1 139.9 L56.6 139.8 L56.5 141.9 L57.8 143.0 L59.5 143.3 L62.4 141.4 L63.7 141.9 L65.2 143.4 L64.5 145.5 L65.8 147.6 L62.4 149.4 L62.1 150.4 L61.3 151.2Z"},{"k":"g","n":"Wysokie","r":"zac","d":"M62.1 150.4 L62.4 149.4 L65.8 147.6 L64.5 145.5 L65.2 143.4 L63.7 141.9 L62.4 141.4 L64.0 139.3 L64.9 139.0 L67.4 137.4 L69.4 138.1 L71.0 139.3 L72.4 139.7 L72.4 141.7 L74.0 141.4 L75.2 142.4 L73.5 142.9 L72.8 144.3 L73.4 146.6 L69.7 147.0 L69.4 147.8 L67.6 150.2 L65.8 149.2 L62.7 151.1 L62.1 150.4Z"}],"lubOutline":"M53.4 136.7 L51.8 135.8 L49.3 135.1 L48.6 131.3 L47.5 130.1 L46.4 130.1 L45.1 129.9 L45.0 131.1 L42.1 131.8 L41.0 131.8 L36.2 131.4 L35.6 130.6 L38.6 130.4 L38.6 128.4 L39.6 127.2 L38.9 126.2 L39.4 124.4 L39.4 122.0 L37.9 122.2 L36.1 121.1 L36.2 119.9 L34.7 119.5 L32.7 119.4 L32.6 117.9 L34.1 117.6 L35.5 116.1 L34.9 115.5 L35.3 113.1 L34.5 112.7 L34.0 111.1 L35.8 109.9 L35.6 109.3 L36.5 108.6 L39.1 108.3 L40.3 108.8 L42.0 108.2 L43.1 108.2 L44.4 107.1 L43.9 106.2 L42.4 105.8 L43.0 104.3 L42.9 103.2 L41.3 102.6 L40.8 101.7 L43.5 100.0 L41.7 98.4 L42.2 96.9 L43.4 95.0 L43.3 93.7 L43.9 92.2 L46.9 92.3 L47.4 92.0 L48.7 93.2 L49.7 92.5 L49.4 95.7 L50.6 96.7 L51.2 98.0 L52.3 97.3 L51.7 95.9 L53.7 94.1 L55.7 94.6 L56.0 95.1 L55.1 96.7 L56.7 96.5 L57.1 97.4 L58.7 96.7 L59.3 98.2 L60.6 98.3 L60.7 97.4 L59.3 97.1 L59.6 96.1 L60.5 95.9 L62.8 97.0 L64.8 97.0 L65.7 97.8 L66.0 99.4 L67.0 98.6 L67.8 99.3 L67.5 100.3 L69.0 102.3 L74.2 105.0 L73.4 105.8 L73.3 107.2 L70.4 108.6 L71.5 110.0 L70.1 111.5 L66.7 110.8 L67.3 109.7 L65.8 109.5 L64.8 108.8 L64.6 107.4 L65.7 106.0 L64.5 105.3 L63.4 106.9 L61.8 106.5 L57.7 106.4 L55.9 106.8 L54.3 109.5 L55.6 109.5 L55.4 110.7 L54.3 111.3 L54.1 112.8 L54.5 113.7 L57.4 116.4 L54.6 119.1 L55.0 120.1 L56.1 121.0 L57.0 120.3 L59.8 120.1 L59.8 117.4 L63.9 117.0 L64.0 115.5 L63.4 114.1 L65.1 113.6 L69.0 115.9 L68.2 117.0 L67.9 120.5 L68.4 121.2 L68.3 124.4 L70.8 124.7 L70.6 126.1 L72.8 126.8 L73.7 126.5 L73.5 127.6 L74.3 129.5 L75.9 130.9 L75.8 133.1 L73.6 135.6 L74.4 136.7 L76.0 137.7 L74.3 138.5 L74.5 140.0 L74.0 141.4 L75.2 142.4 L73.5 142.9 L72.8 144.3 L73.4 146.6 L69.7 147.0 L69.4 147.8 L67.6 150.2 L65.8 149.2 L62.7 151.1 L62.1 150.4 L61.3 151.2 L59.7 151.0 L59.3 150.5 L58.4 150.2 L59.4 148.8 L58.9 147.9 L58.7 144.1 L57.6 143.9 L56.6 144.8 L54.8 143.7 L53.5 143.3 L54.0 141.9 L54.7 141.3 L55.1 139.9 L54.4 139.5 L53.1 137.8 L53.4 136.7Z"};
/* oddziały wg rozpiski „Zapytaj swojego doradcę” (indeksy BR: 0 Świdnik, 1 Miączyn, 2 Rudnik, 3 Białka) */
const DR_BR={0:{n:'Siedziba Główna Świdnik',a:'ul. Piasecka 208, 21-040 Świdnik'},2:{n:'Oddział Rudnik',a:'Rudnik Kolonia 74, 23-212 Wilkołaz'},
  3:{n:'Oddział Białka',a:'Białka 50c, 21-300 Radzyń Podlaski'},1:{n:'Oddział Miączyn',a:'Miączyn Stacja 59, 22-455 Miączyn'}};
const DR_REP={
  zeb:{n:'Sylwester Żebrowski',b:2,t:'504 044 574',e:'s.zebrowski@rolmax.net.pl',c:'#a855f7'},
  par:{n:'Łukasz Parus',b:2,t:'724 804 902',e:'l.parus@rolmax.net.pl',c:'#0ea5e9'},
  jar:{n:'Cezary Jaroszewski',b:0,t:'698 648 493',e:'c.jaroszewski@rolmax.net.pl',c:'#2563eb'},
  zac:{n:'Sebastian Zacharuk',b:0,t:'726 802 805',e:'s.zacharuk@rolmax.net.pl',c:'#93c5fd'},
  lal:{n:'Jakub Lal',b:3,t:'504 057 905',e:'j.lal@rolmax.net.pl',c:'#14b8a6'},
  maj:{n:'Marcin Majchrzak',b:3,t:'724 804 903',e:'m.majchrzak@rolmax.net.pl',c:'#c4b5fd'},
  szc:{n:'Kamil Szczerbicki',b:1,t:'504 227 127',e:'k.szczerbicki@rolmax.net.pl',c:'#047857'},
  pau:{n:'Aleksander Paul',b:1,t:'723 405 407',e:'a.paul@rolmax.net.pl',c:'#4ade80'},
  por:{n:'Wojciech Portka',b:0,t:'606 363 398',e:'w.portka@rolmax.net.pl',c:'#94a3b8',role:'Dyrektor sprzedaży'}};
/* maszyny dostępne od ręki na placach: {m:'slug produktu', n:'nazwa/wersja', br:indeks oddziału, y:rok, img:'opcjonalne zdjęcie'} */
const DR_STOCK=[];
const DR_SLOTS=['8:30','10:30','12:30','14:30'];
const drKey=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const drTaken=()=>{ try{return JSON.parse(localStorage.getItem('rx_drives')||'[]')}catch(e){return []} };
const drLabel=a=>a.k==='m'?`miasto ${a.n}`:a.k==='g'?`gm. ${a.n} (pow. lubelski)`:`pow. ${a.n}`;
const drShort=a=>a.k==='m'?`m. ${a.n}`:a.k==='g'?`gm. ${a.n}`:`pow. ${a.n}`;
const drTel=t=>`tel:+48${t.replace(/ /g,'')}`;
const drAreasOf=r=>DR_GEO.areas.filter(a=>a.r===r);

function openDrive(pre){
  const S={a:null,r:null,cat:null,m:pre&&pre.m||null,day:null,slot:null,step:1};
  if(S.m){ const [c]=findProd(S.m); if(c) S.cat=c.s; }
  const el=document.createElement('div'); el.className='dr-modal'; el.setAttribute('role','dialog'); el.setAttribute('aria-modal','true'); el.setAttribute('aria-label','Rezerwacja pokazu demonstracyjnego');
  el.innerHTML=`<div class="dr-dlg"><button class="dr-x" aria-label="Zamknij">×</button>
    <header class="dr-top"><div><div class="eyebrow">Rolmax · New Holland</div><h2 class="display chrome">Pokazy demonstracyjne</h2></div>
      <ol class="dr-steps">${['Lokalizacja','Doradca','Maszyna','Termin','Dane'].map((t,i)=>`<li data-s="${i+1}"><b>${i+1}</b><span>${t}</span></li>`).join('')}</ol></header>
    <div class="dr-body"></div>
    <footer class="dr-foot"><div class="dr-sum"></div><div class="dr-nav"><button class="btn btn-ghost dr-back" type="button">← Wstecz</button><button class="btn btn-chrome btn-shine dr-next" type="button">Dalej →</button></div></footer></div>`;
  document.body.appendChild(el); document.documentElement.style.overflow='hidden';
  requestAnimationFrame(()=>el.classList.add('in'));
  const body=el.querySelector('.dr-body'), next=el.querySelector('.dr-next'), back=el.querySelector('.dr-back');
  const close=()=>{ el.classList.remove('in'); setTimeout(()=>el.remove(),280); document.documentElement.style.overflow=''; removeEventListener('keydown',esc); };
  const esc=e=>{ if(e.key==='Escape') close(); }; addEventListener('keydown',esc);
  el.addEventListener('click',e=>{ if(e.target===el||e.target.closest('.dr-x')) close(); });
  const phone=t=>`<a class="dr-tel" href="${drTel(t)}"><svg viewBox="0 0 24 24"><path d="M22 16.9v3a2 2 0 01-2.2 2A19.8 19.8 0 012.1 4.2 2 2 0 014.1 2h3a2 2 0 012 1.7l.7 2.7-1.8 3.4a16 16 0 006 6l3.4-1.8 2.7.7a2 2 0 011.7 2z"/></svg>${t}</a>`;
  const mail=e=>`<a class="dr-mail" href="mailto:${e}"><svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg>${e}</a>`;
  const prod=()=>S.m?findProd(S.m)[1]:null;
  const rep=()=>DR_REP[S.r];
  const ok=()=>({1:S.a!=null,2:true,3:!!S.m,4:!!(S.day&&S.slot),5:true})[S.step];
  const summary=()=>{ const p=prod(); const parts=[];
    if(S.a!=null) parts.push(`<span>📍 ${drShort(DR_GEO.areas[S.a])} → ${rep().n}</span>`);
    if(p) parts.push(`<span>🚜 ${p.n}</span>`);
    if(S.day) parts.push(`<span>📅 ${S.day.toLocaleDateString('pl-PL',{weekday:'short',day:'numeric',month:'long'})}${S.slot?', '+S.slot:''}</span>`);
    el.querySelector('.dr-sum').innerHTML=parts.join(''); };
  const render=()=>{
    el.querySelectorAll('.dr-steps li').forEach(li=>{const n=+li.dataset.s; li.classList.toggle('on',n===S.step); li.classList.toggle('done',n<S.step);});
    back.style.visibility=S.step>1&&S.step<6?'visible':'hidden';
    next.style.display=S.step>=5?'none':''; next.disabled=!ok();
    next.textContent=S.step===2?'Umów pokaz DEMO →':'Dalej →';
    summary(); body.scrollTop=0;
    ({1:step1,2:step2,3:step3,4:step4,5:step5,6:step6})[S.step]();
  };
  /* KROK 1 — mapa powiatów (powiat lubelski podzielony na gminy) */
  function step1(){
    const A=DR_GEO.areas, order=['zeb','par','jar','zac','lal','maj','szc','pau','por'];
    const opts=[...A.keys()].map(i=>[drLabel(A[i]),i]).sort((x,y)=>x[0].localeCompare(y[0],'pl'));
    body.innerHTML=`<div class="dr-s1"><div class="dr-map"><svg viewBox="-12 -4 184 222" role="img" aria-label="Mapa powiatów województwa lubelskiego z podziałem powiatu lubelskiego na gminy">
      ${[...A.keys()].sort((u,v)=>({p:0,g:1,m:2})[A[u].k]-({p:0,g:1,m:2})[A[v].k]).map(i=>[A[i],i]).map(([a,i])=>`<path class="dr-pow k-${a.k}${S.a===i?' sel':''}" data-i="${i}" style="--c:${DR_REP[a.r].c}" d="${a.d}"><title>${drLabel(a)} — ${DR_REP[a.r].n}</title></path>`).join('')}
      <path class="dr-lubo" d="${DR_GEO.lubOutline}"/>
      ${BR_XY.map((xy,i)=>`<g class="dr-pin" transform="translate(${xy[0]} ${xy[1]})"><circle r="3.2"/><circle r="1.3" class="c"/><text y="-5.5">${BR[i].n}</text></g>`).join('')}
      <text class="dr-hover" x="80" y="214" text-anchor="middle"></text></svg></div>
      <div class="dr-side"><div class="dr-intro"><b>Sprawdź maszynę New Holland w praktyce.</b> Wybierz model, którym jesteś zainteresowany — przygotujemy go na pokaz w Twoim gospodarstwie albo w oddziale Rolmax. Zacznij od lokalizacji, aby wskazać, który doradca zajmie się Twoją sprawą.</div><h3>Gdzie znajduje się Twoje gospodarstwo?</h3><p>Wpisz miejscowość, kliknij powiat na mapie albo wybierz go z listy.</p>
      <form class="dr-find" autocomplete="off"><label class="dr-sel"><span>Wpisz swoją miejscowość</span><div class="dr-findrow"><input type="search" name="q" placeholder="np. Kock, Łęczna, Wola Uhruska…" aria-label="Miejscowość"><button class="btn btn-chrome" type="submit">Szukaj</button></div></label><div class="dr-res" hidden></div></form>
      <div class="dr-or"><span>albo wybierz z listy</span></div>
      <label class="dr-sel"><span>Powiat / gmina</span><select><option value="">— wybierz z listy —</option>${opts.map(([l,i])=>`<option value="${i}"${S.a===i?' selected':''}>${l}</option>`).join('')}</select></label>
      <ul class="dr-legend">${order.map(k=>`<li><i style="background:${DR_REP[k].c}"></i>${DR_REP[k].n}<small>${DR_REP[k].role||DR_BR[DR_REP[k].b].n.replace('Siedziba Główna ','')}</small></li>`).join('')}</ul></div></div>`;
    const hv=body.querySelector('.dr-hover');
    const pick=i=>{ S.a=i; S.r=A[i].r; body.querySelectorAll('.dr-pow').forEach(p=>p.classList.toggle('sel',+p.dataset.i===i)); body.querySelector('select').value=i; next.disabled=false; summary(); setTimeout(()=>{S.step=2;render();},450); };
    body.querySelectorAll('.dr-pow').forEach(p=>{ const a=A[+p.dataset.i]; p.addEventListener('mouseenter',()=>hv.textContent=`${drShort(a)} · ${DR_REP[a.r].n}`); p.addEventListener('mouseleave',()=>hv.textContent=''); p.addEventListener('click',()=>pick(+p.dataset.i)); });
    body.querySelector('select').addEventListener('change',e=>{ if(e.target.value!=='') pick(+e.target.value); });
    /* wyszukiwanie miejscowości (OpenStreetMap / Nominatim — tylko po zatwierdzeniu, bez podpowiadania przy każdej literze) */
    const svg=body.querySelector('.dr-map svg'), fm=body.querySelector('.dr-find'), res=fm.querySelector('.dr-res');
    const P=[62.66171231793154,-1353.496903570078,-99.99936306788045,5234.970093630349];
    const at=(lat,lon)=>{ const x=P[0]*lon+P[1], y=P[2]*lat+P[3], pt=new DOMPoint(x,y); let hit=-1;
      const rank={m:0,g:1,p:2}; [...body.querySelectorAll('.dr-pow')].sort((u,v)=>rank[A[+u.dataset.i].k]-rank[A[+v.dataset.i].k]).forEach(p=>{ if(hit<0&&p.isPointInFill(pt)) hit=+p.dataset.i; }); return [hit,x,y]; };
    const mark=(x,y)=>{ let m=svg.querySelector('.dr-me'); if(!m){ m=document.createElementNS('http://www.w3.org/2000/svg','g'); m.setAttribute('class','dr-me'); m.innerHTML='<circle r="5" class="h"/><circle r="2.2"/>'; svg.appendChild(m); } m.setAttribute('transform',`translate(${x} ${y})`); };
    let last=0;
    fm.addEventListener('submit',async e=>{ e.preventDefault(); const q=fm.q.value.trim(); if(q.length<2) return;
      const wait=1100-(Date.now()-last); if(wait>0) await new Promise(r=>setTimeout(r,wait)); last=Date.now();
      res.hidden=false; res.innerHTML='<p class="dr-muted">Szukam…</p>';
      try{
        const u=`https://nominatim.openstreetmap.org/search?format=jsonv2&addressdetails=1&limit=6&countrycodes=pl&accept-language=pl&viewbox=21.55,52.35,24.2,50.2&bounded=1&q=${encodeURIComponent(q)}`;
        const L=(await (await fetch(u,{headers:{'Accept':'application/json'}})).json()).map(r=>{ const [i,x,y]=at(+r.lat,+r.lon); return {r,i,x,y}; }).filter(o=>o.i>=0);
        const seen=new Set(); const L2=L.filter(o=>!(/^gmina /i.test(o.r.name||'')&&L.some(z=>z!==o&&z.i===o.i&&!/^gmina /i.test(z.r.name||'')))); const U=L2.filter(o=>{ const ad=o.r.address||{}; const k=(ad.village||ad.town||ad.city||ad.hamlet||o.r.name)+'|'+o.i; if(seen.has(k)) return false; seen.add(k); return true; });
        if(!U.length){ res.innerHTML='<p class="dr-muted">Nie znaleźliśmy tej miejscowości w województwie lubelskim. Sprawdź pisownię lub wybierz powiat z listy poniżej.</p>'; return; }
        res.innerHTML=U.map((o,k)=>{ const ad=o.r.address||{}; const nm=ad.village||ad.town||ad.city||ad.hamlet||ad.suburb||o.r.name; const gm=(ad.municipality||'').replace(/^gmina /i,'gm. '); const al=drLabel(A[o.i]); const gmS=al.startsWith(gm)?'':gm; return `<button type="button" data-k="${k}"><b>${nm}</b><small>${[gmS,al].filter(Boolean).join(' · ')} → ${DR_REP[A[o.i].r].n}</small></button>`; }).join('')+'<p class="dr-osm">Wyszukiwanie: © OpenStreetMap</p>';
        res.querySelectorAll('button').forEach(b=>{ const o=U[+b.dataset.k]; b.onmouseenter=()=>mark(o.x,o.y); b.onclick=()=>{ mark(o.x,o.y); pick(o.i); }; });
        if(U.length===1) mark(U[0].x,U[0].y);
      }catch(err){ res.innerHTML='<p class="dr-muted">Wyszukiwarka jest chwilowo niedostępna — wybierz powiat z listy lub kliknij na mapie.</p>'; }
    });
  }
  /* KROK 2 — doradca handlowy przypisany do obszaru */
  function step2(){ const r=rep(), br=DR_BR[r.b], a=DR_GEO.areas[S.a], dir=DR_REP.por;
    body.innerHTML=`<div class="dr-s2"><div class="dr-branch"><div class="eyebrow">${drLabel(a)}</div><h3 class="display chrome">Twój doradca</h3>
        <div class="dr-rep big"><i>${r.n.split(' ').map(x=>x[0]).join('')}</i><div><b>${r.n}</b><small>${r.role||'Doradca handlowy'} · Rolmax</small></div></div>
        <div class="dr-call"><span>Wolisz porozmawiać? Zadzwoń lub napisz od razu:</span>${phone(r.t)}${mail(r.e)}</div></div>
      <div class="dr-reps"><h4>Oddział</h4><div class="dr-addr"><b>${br.n}</b><span>${br.a}</span></div>
        <h4>Obszar doradcy</h4><p class="dr-muted">${(()=>{const L=drAreasOf(S.r),o=L.filter(x=>x.k!=='g').map(drLabel),g=L.filter(x=>x.k==='g').map(x=>x.n);return o.concat(g.length?[`gminy powiatu lubelskiego: ${g.join(', ')}`]:[]).join('; ');})()}</p>
        ${S.r!=='por'?`<h4>Dyrektor sprzedaży</h4><div class="dr-rep"><i>${dir.n.split(' ').map(x=>x[0]).join('')}</i><div><b>${dir.n}</b><small><a href="${drTel(dir.t)}">${dir.t}</a> · <a href="mailto:${dir.e}">${dir.e}</a></small></div></div>`:''}</div></div>`;
  }
  /* KROK 3 — wybór maszyny: cała oferta / dostępne od ręki na placu */
  function step3(){ if(!S.cat) S.cat=RX[0].s; if(!S.tab) S.tab='all';
    const pick=(m,stock)=>{ S.m=m; S.stock=stock; body.querySelectorAll('.dr-m').forEach(x=>x.classList.toggle('on',x.dataset.m===m&&String(x.dataset.st||'')===String(stock??''))); next.disabled=false; summary(); };
    const draw=()=>{ body.querySelectorAll('.dr-tabs button').forEach(b=>b.classList.toggle('on',b.dataset.t===S.tab));
      const box=body.querySelector('.dr-tabbody');
      if(S.tab==='all'){ const c=catOf(S.cat);
        box.innerHTML=`<div class="dr-cats">${RX.map(x=>`<button type="button" data-c="${x.s}" class="${x.s===S.cat?'on':''}">${x.c}</button>`).join('')}</div>
          <div class="dr-mgrid">${c.items.map(it=>`<button type="button" class="dr-m${S.m===it.s&&S.stock==null?' on':''}" data-m="${it.s}"><img loading="lazy" src="${IMG(it)}" alt=""><span>${it.n}</span></button>`).join('')}</div>`;
        box.querySelectorAll('.dr-cats button').forEach(b=>b.onclick=()=>{S.cat=b.dataset.c;draw();});
        box.querySelectorAll('.dr-m').forEach(b=>b.onclick=()=>pick(b.dataset.m,null));
      } else {
        box.innerHTML=DR_STOCK.length?`<p class="dr-muted">Te maszyny stoją na placach Rolmax — pokaz możemy zorganizować najszybciej.</p><div class="dr-mgrid">${DR_STOCK.map((x,k)=>{ const [,it]=findProd(x.m)||[]; return `<button type="button" class="dr-m stock${S.stock===k?' on':''}" data-m="${x.m}" data-st="${k}"><img loading="lazy" src="${x.img||(it?IMG(it):'')}" alt=""><span>${x.n}</span><em>${DR_BR[x.br]?DR_BR[x.br].n.replace('Siedziba Główna ',''):''}${x.y?' · '+x.y:''}</em></button>`; }).join('')}</div>`
          :`<div class="dr-empty"><b>Lista maszyn na placu jest właśnie uzupełniana.</b><p>Zapytaj swojego doradcę <b>${rep().n}</b>, które maszyny są dostępne od ręki: <a href="${drTel(rep().t)}">${rep().t}</a>. Możesz też wybrać model z całej oferty — doradca potwierdzi termin pokazu.</p></div>`;
        box.querySelectorAll('.dr-m').forEach(b=>b.onclick=()=>pick(b.dataset.m,+b.dataset.st));
      }
    };
    body.innerHTML=`<div class="dr-s3"><h3>Którą maszynę chcesz zobaczyć na pokazie?</h3><p class="dr-muted">Wybierz model z całej oferty New Holland albo jedną z maszyn dostępnych od ręki na naszych placach.</p>
      <div class="dr-tabs"><button type="button" data-t="all">Cała oferta New Holland</button><button type="button" data-t="stock">Dostępne od ręki na placu${DR_STOCK.length?` <i>${DR_STOCK.length}</i>`:''}</button></div><div class="dr-tabbody"></div></div>`;
    body.querySelectorAll('.dr-tabs button').forEach(b=>b.onclick=()=>{S.tab=b.dataset.t;draw();});
    draw(); }
  /* KROK 4 — kalendarz i godzina (terminy doradcy) */
  function step4(){ const today=new Date(); today.setHours(0,0,0,0); let mo=new Date((S.day||today).getFullYear(),(S.day||today).getMonth(),1);
    const minD=new Date(today); minD.setDate(minD.getDate()+1); const maxD=new Date(today); maxD.setDate(maxD.getDate()+70);
    const taken=drTaken(); const isT=(k,s)=>taken.some(t=>t.r===S.r&&t.day===k&&t.slot===s);
    const draw=()=>{ const y=mo.getFullYear(), m=mo.getMonth(), first=(new Date(y,m,1).getDay()+6)%7, dim=new Date(y,m+1,0).getDate();
      let cells=''; for(let i=0;i<first;i++) cells+='<span></span>';
      for(let d=1;d<=dim;d++){ const dt=new Date(y,m,d), wd=dt.getDay(), k=drKey(dt);
        const off=dt<minD||dt>maxD||wd===0||wd===6; const free=off?0:DR_SLOTS.filter(s=>!isT(k,s)).length; const full=!off&&!free;
        cells+=`<button type="button" class="dr-d${off?' off':''}${full?' full':''}${S.day&&drKey(S.day)===k?' on':''}" data-k="${k}" ${off||full?'disabled':''}><b>${d}</b>${off?'':`<small>${full?'brak miejsc':free+' wolne'}</small>`}</button>`; }
      body.querySelector('.dr-cal').innerHTML=`<div class="dr-calh"><button type="button" class="pv">‹</button><b>${mo.toLocaleDateString('pl-PL',{month:'long',year:'numeric'})}</b><button type="button" class="nx">›</button></div>
        <div class="dr-wd">${['Pn','Wt','Śr','Cz','Pt','So','Nd'].map(x=>`<span>${x}</span>`).join('')}</div><div class="dr-grid">${cells}</div>`;
      const pv=body.querySelector('.pv'), nx=body.querySelector('.nx');
      pv.disabled=new Date(y,m,0)<minD; nx.disabled=new Date(y,m+1,1)>maxD;
      pv.onclick=()=>{mo=new Date(y,m-1,1);draw();}; nx.onclick=()=>{mo=new Date(y,m+1,1);draw();};
      body.querySelectorAll('.dr-d:not([disabled])').forEach(b=>b.onclick=()=>{ const [yy,mm,dd]=b.dataset.k.split('-').map(Number); S.day=new Date(yy,mm-1,dd); S.slot=null; draw(); slots(); next.disabled=true; summary(); });
    };
    const slots=()=>{ const box=body.querySelector('.dr-slots'); if(!S.day){ box.innerHTML=`<p class="dr-muted">Wybierz dzień w kalendarzu — pokażemy wolne godziny u doradcy <b>${rep().n}</b>.</p>`; return; }
      const k=drKey(S.day);
      box.innerHTML=`<h4>${S.day.toLocaleDateString('pl-PL',{weekday:'long',day:'numeric',month:'long'})}</h4><p class="dr-muted">Doradca: <b>${rep().n}</b></p>
        <div class="dr-slotg">${DR_SLOTS.map(s=>{const t=isT(k,s);return `<button type="button" class="${t?'taken':''}${S.slot===s?' on':''}" data-s="${s}" ${t?'disabled':''}>${s}${t?'<small>zajęte</small>':''}</button>`;}).join('')}</div>
        <p class="dr-muted">Pokaz trwa ok. 1,5 h — w oddziale (${DR_BR[rep().b].n}) lub u Ciebie w gospodarstwie (ustalimy telefonicznie).</p>`;
      box.querySelectorAll('button:not([disabled])').forEach(b=>b.onclick=()=>{S.slot=b.dataset.s; box.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b)); next.disabled=false; summary();}); };
    body.innerHTML=`<div class="dr-s4"><div class="dr-cal"></div><div class="dr-slots"></div></div>`; draw(); slots(); }
  /* KROK 5 — dane kontaktowe */
  function step5(){ const p=prod(), r=rep(), br=DR_BR[r.b];
    body.innerHTML=`<form class="dr-s5" novalidate><div class="dr-recap chrome-frame"><div class="eyebrow">Twoja rezerwacja</div>
        <dl><dt>Maszyna</dt><dd>${p.n}</dd><dt>Termin</dt><dd>${S.day.toLocaleDateString('pl-PL',{weekday:'long',day:'numeric',month:'long',year:'numeric'})}, godz. ${S.slot}</dd><dt>Doradca</dt><dd>${r.n}, tel. ${r.t}</dd><dt>Oddział</dt><dd>${br.n}, ${br.a}</dd></dl></div>
      <div class="dr-fields">
        <label><span>Imię i nazwisko *</span><input name="name" required autocomplete="name"></label>
        <label><span>Telefon *</span><input name="phone" type="tel" required autocomplete="tel" placeholder="np. 600 100 200"></label>
        <label><span>E-mail</span><input name="email" type="email" autocomplete="email"></label>
        <label><span>Miejscowość / gospodarstwo</span><input name="place" autocomplete="address-level2"></label>
        <label class="wide"><span>Uwagi (np. maszyna, którą obecnie użytkujesz, preferowane miejsce pokazu)</span><textarea name="note" rows="3"></textarea></label>
        <label class="dr-check wide"><input type="checkbox" name="rodo" required><span>Wyrażam zgodę na kontakt ze strony Rolmax w sprawie pokazu demonstracyjnego i przetwarzanie podanych danych w tym celu. *</span></label>
        <p class="dr-err wide" hidden>Uzupełnij imię i nazwisko, poprawny numer telefonu i zaznacz zgodę.</p>
        <button class="btn btn-chrome btn-shine wide" type="submit">Zarezerwuj termin</button></div></form>`;
    const f=body.querySelector('form');
    f.addEventListener('submit',e=>{ e.preventDefault(); const v=Object.fromEntries(new FormData(f)); const okp=(v.phone||'').replace(/\D/g,'').length>=9;
      if(!v.name||!okp||!v.rodo){ f.querySelector('.dr-err').hidden=false; return; }
      const rec={r:S.r,rep:r.n,repEmail:r.e,day:drKey(S.day),slot:S.slot,m:S.m,area:drLabel(DR_GEO.areas[S.a]),...v,ts:Date.now()};
      try{ const t=drTaken(); t.push(rec); localStorage.setItem('rx_drives',JSON.stringify(t)); }catch(err){}
      if(typeof window.rxSendDrive==='function') window.rxSendDrive(rec); /* tu podłączymy wysyłkę do doradcy (e-mail / CRM) */
      S.rec=rec; S.step=6; render(); });
  }
  /* POTWIERDZENIE */
  function step6(){ const p=prod(), rc=S.rec, r=rep(), br=DR_BR[r.b];
    el.querySelectorAll('.dr-steps li').forEach(li=>li.classList.add('done'));
    const ics=()=>{ const [h,mi]=S.slot.split(':').map(Number); const st=new Date(S.day); st.setHours(h,mi); const en=new Date(st.getTime()+90*60000);
      const f=d=>d.toISOString().replace(/[-:]/g,'').replace(/\.\d+/,'');
      const txt=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Rolmax//Pokaz DEMO//PL','BEGIN:VEVENT',`UID:${rc.ts}@rolmax.net.pl`,`DTSTAMP:${f(new Date())}`,`DTSTART:${f(st)}`,`DTEND:${f(en)}`,`SUMMARY:Pokaz DEMO — New Holland ${p.n}`,`LOCATION:${br.n}, ${br.a}`,`DESCRIPTION:Doradca: ${r.n}, tel. ${r.t}, ${r.e}`,'END:VEVENT','END:VCALENDAR'].join('\r\n');
      const a=document.createElement('a'); a.href=URL.createObjectURL(new Blob([txt],{type:'text/calendar'})); a.download='pokaz-demo-rolmax.ics'; a.click(); };
    body.innerHTML=`<div class="dr-done"><div class="dr-tick"><svg viewBox="0 0 52 52"><circle cx="26" cy="26" r="24"/><path d="M15 27l7 7 15-16"/></svg></div>
      <h3 class="display chrome">Termin zarezerwowany</h3>
      <p>${rc.name.split(' ')[0]}, czekamy na Ciebie <b>${S.day.toLocaleDateString('pl-PL',{weekday:'long',day:'numeric',month:'long'})} o ${S.slot}</b> — pokaz demonstracyjny <b>New Holland ${p.n}</b>.</p>
      <p class="dr-muted">Twój doradca <b>${r.n}</b> zadzwoni na numer ${rc.phone}, aby potwierdzić szczegóły i miejsce pokazu.</p>
      <div class="dr-done-act"><button type="button" class="btn btn-ghost dr-ics">Dodaj do kalendarza</button><a class="btn btn-chrome btn-shine" href="${drTel(r.t)}">Zadzwoń: ${r.t}</a></div></div>`;
    body.querySelector('.dr-ics').onclick=ics; el.querySelector('.dr-foot').style.display='none'; }
  next.addEventListener('click',()=>{ if(!ok()) return; S.step++; render(); });
  back.addEventListener('click',()=>{ if(S.step>1){ S.step--; render(); } });
  render();
}
document.addEventListener('click',e=>{ const a=e.target.closest('.hdr-drive,[data-drive]'); if(!a) return; e.preventDefault(); e.stopPropagation(); openDrive({m:a.dataset.drive||null}); },true);


/* ===================== KONTAKT — zespół Rolmax ===================== */
const TEAM_PHOTOS=new Set([]); /* tu dopisujemy slug osoby, gdy zdjęcie trafi do assets/team/<slug>.jpg */
const TEAM_BIO={
  zeb:'Doradza przy wyborze ciągników i maszyn uprawowych. Przygotuje konfigurację, ofertę z finansowaniem i umówi pokaz DEMO w Twoim gospodarstwie.',
  par:'Pomoże dobrać ciągnik, prasę lub maszynę zielonkową do skali gospodarstwa i przygotuje porównanie ofert z finansowaniem CNH Capital.',
  jar:'Opiekuje się klientami ze wschodniej części regionu — od pierwszej rozmowy, przez pokaz maszyny, po odbiór i wsparcie posprzedażowe.',
  zac:'Doradza przy zakupie ciągników, kombajnów i maszyn towarzyszących, pomaga w konfiguracji i finansowaniu inwestycji.',
  lal:'Zajmuje się klientami z Lublina i okolic oraz powiatu lubartowskiego — konfiguracja maszyn, oferty, pokazy DEMO i finansowanie.',
  maj:'Opiekuje się gospodarstwami z północy regionu — doradztwo przy zakupie ciągników, kombajnów i pras oraz organizacja pokazów.',
  szc:'Doradza klientom z południowo-wschodniej Lubelszczyzny: dobór maszyn, oferta z finansowaniem, pokaz i przekazanie maszyny.',
  pau:'Opiekuje się klientami z Zamojszczyzny i powiatu biłgorajskiego — od konfiguracji maszyny po finansowanie i pokaz DEMO.',
  por:'Kieruje zespołem sprzedaży Rolmax. Zajmuje się dużymi inwestycjami, flotami i klientami z obszarów bez przypisanego doradcy.'};
const teamSlug=n=>n.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/ł/g,'l').replace(/[^a-z]+/g,'-').replace(/^-|-$/g,'');
function teamArea(k){ const L=drAreasOf(k), o=L.filter(x=>x.k!=='g').map(drLabel), g=L.filter(x=>x.k==='g').map(x=>x.n);
  return o.concat(g.length?[`gminy pow. lubelskiego: ${g.join(', ')}`]:[]).join(', '); }
function teamCard(k){ const r=DR_REP[k], sl=teamSlug(r.n), ini=r.n.split(' ').map(x=>x[0]).join('');
  return `<article class="tm-card chrome-frame reveal" id="tm-${k}">
    <div class="tm-ph">${TEAM_PHOTOS.has(sl)?`<img src="${RXT}assets/team/${sl}.jpg" alt="${r.n}" loading="lazy">`:`<span>${ini}</span>`}</div>
    <div class="tm-body"><small class="tm-role">${r.role||'Doradca handlowy'}</small><h3>${r.n}</h3>
      <p class="tm-bio">${TEAM_BIO[k]||''}</p>
      ${drAreasOf(k).length?`<p class="tm-area"><b>Obszar:</b> ${teamArea(k)}</p>`:''}
      <div class="tm-act"><a class="tm-btn" href="${drTel(r.t)}"><svg viewBox="0 0 24 24"><path d="M22 16.9v3a2 2 0 01-2.2 2A19.8 19.8 0 012.1 4.2 2 2 0 014.1 2h3a2 2 0 012 1.7l.7 2.7-1.8 3.4a16 16 0 006 6l3.4-1.8 2.7.7a2 2 0 011.7 2z"/></svg>${r.t}</a>
        <a class="tm-btn ghost" href="mailto:${r.e}"><svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg>${r.e}</a></div></div></article>`; }
function contactPage(){
  const order=[0,2,3,1];
  const opts=[...DR_GEO.areas.keys()].map(i=>[drLabel(DR_GEO.areas[i]),i]).sort((a,b)=>a[0].localeCompare(b[0],'pl'));
  return `
<section class="page-hero"><div class="wrap"><div class="crumbs"><a href="#home">Home</a><i>/</i>Kontakt</div>
<h1 class="display h2 chrome-sheen">Kontakt</h1><p class="lead" style="margin-top:14px">Nasi doradcy handlowi, serwis i dział części są do Twojej dyspozycji w czterech oddziałach Rolmax na Lubelszczyźnie. Każdy powiat ma swojego doradcę — znajdź osobę, która zajmie się Twoją sprawą.</p>
<form class="tm-find chrome-frame" onsubmit="return false"><label><span>Znajdź swojego doradcę</span><select id="tmFind"><option value="">— wybierz powiat lub gminę —</option>${opts.map(([l,i])=>`<option value="${i}">${l}</option>`).join('')}</select></label>
<a class="btn btn-chrome btn-shine" href="#" data-drive="">Umów pokaz DEMO</a></form></div></section>
<section class="sec tm-sec"><div class="wrap">
  <div class="tm-head"><div class="eyebrow">Kierownictwo sprzedaży</div></div>
  <div class="tm-grid one">${teamCard('por')}</div>
  ${order.map(b=>{ const B=BR[b], X=DR_BR[b], reps=Object.keys(DR_REP).filter(k=>k!=='por'&&DR_REP[k].b===b);
    return `<div class="tm-branch" id="kontakt-${slugify(B.n)}">
      <div class="tm-bhead"><div><div class="eyebrow">${X.n.startsWith('Siedziba')?'Siedziba główna':'Oddział'}</div><h2 class="display chrome">Rolmax ${B.n}</h2><p>${X.a}</p></div>
        <a class="btn btn-ghost" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent('Rolmax '+X.a)}" target="_blank" rel="noopener">Nawiguj ↗</a></div>
      ${reps.length?`<h4 class="tm-sub">Doradcy handlowi</h4><div class="tm-grid">${reps.map(teamCard).join('')}</div>`:''}
      <h4 class="tm-sub">Działy oddziału</h4><div class="tm-depts">${B.d.map(d=>`<div class="tm-dept"><b>${d[0]}</b><small>${d[1]||''}</small>${(d[2]||[]).map(t=>`<a href="${drTel(t)}">${t}</a>`).join('')}${d[3]?`<a class="m" href="mailto:${d[3]}">${d[3]}</a>`:''}</div>`).join('')}</div>
    </div>`; }).join('')}
  <div class="tm-branch"><h4 class="tm-sub">Finansowanie CNH Capital</h4><div class="tm-depts"><div class="tm-dept"><b>Doradca ds. finansowania</b><small>Leasing, pożyczka, finansowanie pomostowe</small><a href="tel:+48513024012">513 024 012</a><a class="m" href="mailto:finansowanie@rolmax.net.pl">finansowanie@rolmax.net.pl</a></div></div></div>
</div></section>`;}
function mountContact(){ const s=document.getElementById('tmFind'); if(!s) return;
  s.addEventListener('change',()=>{ if(s.value==='') return; const k=DR_GEO.areas[+s.value].r, c=document.getElementById('tm-'+k); if(!c) return;
    document.querySelectorAll('.tm-card.hl').forEach(x=>x.classList.remove('hl')); c.classList.add('hl','in','visible','show');
    const hh=(document.querySelector('.site-header')||{}).offsetHeight||0; window.scrollTo({top:c.getBoundingClientRect().top+scrollY-hh-30,behavior:'smooth'}); }); }
/* ===================== MASZYNY UŻYWANE — ogłoszenia Rolmax i rolników ===================== */
/* src: 'rolmax' (maszyna Rolmax) lub 'private' (ogłoszenie rolnika). demo:true = przykładowe ogłoszenie do podmiany na prawdziwe. */
const USED=[
  {id:'u-t5-2019',src:'rolmax',demo:true,cat:'Ciągniki',brand:'New Holland',model:'T5.100 Electro Command',y:2019,h:3150,price:259000,vat:true,area:'świdnicki',br:0,img:[''+RXT+'assets/img/p_t5-electro-command.webp'],
   feat:['Ładowacz czołowy','Klimatyzacja','Przedni TUZ','Pneumatyka 2-obwodowa'],desc:'Ciągnik po przeglądzie w serwisie Rolmax, komplet dokumentacji serwisowej. Możliwe finansowanie CNH Capital i rozliczenie Twojej maszyny w rozliczeniu.'},
  {id:'u-cx6-2017',src:'rolmax',demo:true,cat:'Kombajny',brand:'New Holland',model:'CX6.80',y:2017,h:1840,price:0,vat:true,area:'zamojski',br:1,img:[''+RXT+'assets/img/p_cx5-i-cx6-stage-v.webp'],
   feat:['Heder 6,1 m z wózkiem','Rozdrabniacz słomy','Monitor plonu'],desc:'Kombajn przygotowany do sezonu, przegląd posezonowy wykonany. Cena do uzgodnienia — zapytaj doradcę.'},
  {id:'u-pras-2015',src:'private',demo:true,cat:'Prasy',brand:'New Holland',model:'Roll-Belt 150',y:2015,h:0,price:68000,vat:false,area:'lubartowski',seller:'Pan Marek',phone:'',img:[],
   feat:['Siatka i sznurek','Rotor CropCutter'],desc:'Prasa w dobrym stanie, garażowana, ok. 18 000 bel. Do obejrzenia w gospodarstwie.'},
  {id:'u-opr-2012',src:'private',demo:true,cat:'Maszyny uprawowe',brand:'Inna marka',model:'Opryskiwacz zawieszany 1000 l',y:2012,h:0,price:14500,vat:false,area:'krasnostawski',seller:'Gospodarstwo rolne',phone:'',img:[],
   feat:['Belka 15 m','Komputer sterujący'],desc:'Opryskiwacz po przeglądzie, sprawny technicznie, gotowy do pracy.'}];
const USED_CATS=['Ciągniki','Kombajny','Ładowarki','Prasy','Maszyny zielonkowe','Maszyny uprawowe','Inne'];
const usedPrice=u=>u.price?`${u.price.toLocaleString('pl-PL')} zł${u.src==='rolmax'?(u.vat?' netto':' brutto'):''}`:'Cena do uzgodnienia';
const usedAreaLabel=a=>{ const x=DR_GEO.areas.find(z=>z.n===a); return x?drLabel(x):a; };
const usedRep=u=>{ const x=DR_GEO.areas.find(z=>z.n===u.area); return x?DR_REP[x.r]:DR_REP.por; };
const USED_PH=`<svg class="u-ph" viewBox="0 0 120 70" aria-hidden="true"><circle cx="32" cy="50" r="15"/><circle cx="32" cy="50" r="5"/><circle cx="96" cy="55" r="9"/><path d="M18 36V14h26l4 22M47 36h42l3 14M60 36V24M47 50h40"/></svg>`;
function usedCard(u){ return `<a class="u-card chrome-frame reveal" href="#uzywane-${u.id}">
  <div class="u-img">${u.img[0]?`<img loading="lazy" src="${u.img[0]}" alt="${u.brand} ${u.model}">`:USED_PH}
    <span class="u-badge ${u.src}">${u.src==='rolmax'?'Od Rolmax':'Ogłoszenie prywatne'}</span>${u.demo?'<span class="u-demo">Przykład</span>':''}</div>
  <div class="u-body"><small>${u.cat} · ${u.brand}</small><h3>${u.model}</h3>
    <p class="u-meta">${u.y}${u.h?` · ${u.h.toLocaleString('pl-PL')} mth`:''} · ${usedAreaLabel(u.area)}</p>
    <b class="u-price">${usedPrice(u)}</b></div></a>`; }
function usedPage(){
  return `<section class="page-hero"><div class="wrap"><div class="crumbs"><a href="#home">Home</a><i>/</i>Maszyny używane</div>
  <h1 class="display h2 chrome-sheen">Maszyny używane</h1>
  <p class="lead" style="margin-top:14px">Sprawdzone maszyny z placów Rolmax i ogłoszenia rolników z całej Lubelszczyzny — w jednym miejscu. Masz maszynę na sprzedaż? Wystaw ją bezpłatnie albo poproś nas o ofertę odkupu.</p>
  <div class="u-cta"><button class="btn btn-chrome btn-shine" type="button" data-sell="1">Wystaw swoją maszynę — bezpłatnie</button><button class="btn btn-ghost" type="button" data-sell="buy">Sprzedaj maszynę Rolmax (odkup)</button></div></div></section>
  <section class="sec u-sec"><div class="wrap">
    ${USED.some(u=>u.demo)?'<p class="u-note">Na razie widzisz <b>przykładowe ogłoszenia</b> pokazujące wygląd zakładki — zastąpimy je prawdziwymi maszynami.</p>':''}
    <div class="u-tools">
      <div class="u-tabs" role="tablist"><button data-src="all" class="on">Wszystkie</button><button data-src="rolmax">Od Rolmax</button><button data-src="private">Od rolników</button></div>
      <div class="u-filters">
        <label><span>Rodzaj</span><select data-f="cat"><option value="">Wszystkie</option>${USED_CATS.map(c=>`<option>${c}</option>`).join('')}</select></label>
        <label><span>Rok od</span><select data-f="y"><option value="">Dowolny</option>${[2024,2022,2020,2018,2015,2010,2005].map(y=>`<option>${y}</option>`).join('')}</select></label>
        <label><span>Cena do</span><select data-f="p"><option value="">Dowolna</option>${[20000,50000,100000,250000,500000,1000000].map(p=>`<option value="${p}">${p.toLocaleString('pl-PL')} zł</option>`).join('')}</select></label>
        <label class="u-q"><span>Szukaj</span><input type="search" data-f="q" placeholder="np. T5, prasa, opryskiwacz"></label>
        <label><span>Sortuj</span><select data-f="s"><option value="new">Najnowsze</option><option value="pa">Cena rosnąco</option><option value="pd">Cena malejąco</option><option value="y">Rocznik</option></select></label>
      </div></div>
    <p class="u-count"></p><div class="u-grid"></div>
    <div class="u-band chrome-frame"><div><div class="eyebrow">Dla sprzedających</div><h2 class="display chrome">Sprzedajesz ciągnik lub maszynę?</h2>
      <p>Dodaj ogłoszenie bezpłatnie — trafi do rolników, którzy szukają maszyn na stronie Rolmax. Wolisz szybko i bez kłopotu? Wycenimy Twoją maszynę i złożymy ofertę odkupu albo rozliczymy ją przy zakupie nowej.</p></div>
      <div class="u-band-act"><button class="btn btn-chrome btn-shine" type="button" data-sell="1">Wystaw maszynę</button><button class="btn btn-ghost" type="button" data-sell="buy">Poproś o wycenę</button></div></div>
  </div></section>`; }
function mountUsed(){ const grid=document.querySelector('.u-grid'); if(!grid) return; const st={src:'all'};
  const f=k=>document.querySelector(`[data-f="${k}"]`).value;
  const draw=()=>{ const q=f('q').toLowerCase().trim();
    let L=USED.filter(u=>(st.src==='all'||u.src===st.src)&&(!f('cat')||u.cat===f('cat'))&&(!f('y')||u.y>=+f('y'))&&(!f('p')||(u.price&&u.price<=+f('p')))&&(!q||`${u.brand} ${u.model} ${u.cat} ${u.desc}`.toLowerCase().includes(q)));
    const s=f('s'); if(s==='pa') L.sort((a,b)=>(a.price||9e9)-(b.price||9e9)); else if(s==='pd') L.sort((a,b)=>(b.price||0)-(a.price||0)); else if(s==='y') L.sort((a,b)=>b.y-a.y); else L.sort((a,b)=>(a.src==='rolmax'?0:1)-(b.src==='rolmax'?0:1));
    document.querySelector('.u-count').textContent=`${L.length} ${L.length===1?'ogłoszenie':(L.length%10>=2&&L.length%10<=4&&(L.length%100<12||L.length%100>14))?'ogłoszenia':'ogłoszeń'}`;
    grid.innerHTML=L.length?L.map(usedCard).join(''):`<div class="u-empty"><b>Brak ogłoszeń dla wybranych filtrów.</b><p>Zmień kryteria albo zostaw nam zapytanie — doradca poszuka maszyny dla Ciebie.</p></div>`;
    grid.querySelectorAll('.reveal').forEach(e=>e.classList.add('in','visible','show')); };
  document.querySelectorAll('.u-tabs button').forEach(b=>b.onclick=()=>{ st.src=b.dataset.src; document.querySelectorAll('.u-tabs button').forEach(x=>x.classList.toggle('on',x===b)); draw(); });
  document.querySelectorAll('[data-f]').forEach(e=>e.addEventListener(e.tagName==='INPUT'?'input':'change',draw));
  draw(); }
function usedDetail(id){ const u=USED.find(x=>x.id===id); if(!u) return usedPage(); const r=usedRep(u), pr=u.src==='private';
  return `<section class="page-hero u-dhero"><div class="wrap"><div class="crumbs"><a href="#home">Home</a><i>/</i><a href="#uzywane">Maszyny używane</a><i>/</i>${u.model}</div></div></section>
  <section class="sec u-detail"><div class="wrap u-dgrid">
    <div class="u-gal chrome-frame">${u.img[0]?`<img class="u-main" src="${u.img[0]}" alt="${u.brand} ${u.model}">`:`<div class="u-main ph">${USED_PH}<span>Zdjęcia wkrótce</span></div>`}
      ${u.img.length>1?`<div class="u-thumbs">${u.img.map((s,i)=>`<img src="${s}" data-i="${i}" alt="">`).join('')}</div>`:''}</div>
    <div class="u-info"><span class="u-badge ${u.src}">${pr?'Ogłoszenie prywatne':'Od Rolmax'}</span>${u.demo?'<span class="u-demo static">Przykładowe ogłoszenie</span>':''}
      <small class="u-kicker">${u.cat} · ${u.brand}</small><h1 class="display chrome">${u.model}</h1>
      <b class="u-price big">${usedPrice(u)}</b>
      <dl class="u-params"><div><dt>Rok produkcji</dt><dd>${u.y}</dd></div>${u.h?`<div><dt>Motogodziny</dt><dd>${u.h.toLocaleString('pl-PL')}</dd></div>`:''}<div><dt>Lokalizacja</dt><dd>${usedAreaLabel(u.area)}</dd></div>${pr?'':`<div><dt>Oddział</dt><dd>${DR_BR[u.br].n}</dd></div>`}</dl>
      ${u.feat.length?`<ul class="u-feat">${u.feat.map(x=>`<li>${x}</li>`).join('')}</ul>`:''}
      <p class="u-desc">${u.desc}</p>
      ${pr?`<div class="u-contact"><h4>Sprzedający</h4><b>${u.seller}</b>${u.phone?`<button class="btn btn-chrome" type="button" onclick="this.outerHTML='<a class=&quot;btn btn-chrome&quot; href=&quot;tel:${u.phone.replace(/ /g,'')}&quot;>${u.phone}</a>'">Pokaż numer telefonu</button>`:'<p class="dr-muted">Kontakt do sprzedającego pojawi się po publikacji ogłoszenia.</p>'}
          <p class="u-disc">Ogłoszenie prywatne — Rolmax udostępnia miejsce na stronie, ale nie jest stroną transakcji i nie odpowiada za stan maszyny. Przed zakupem obejrzyj maszynę i sprawdź dokumenty. Chcesz, żeby nasz serwis ocenił stan techniczny? <a href="#usluga-serwis">Zamów przegląd</a>.</p></div>`
        :`<div class="u-contact"><h4>Twój doradca</h4><div class="dr-rep"><i>${r.n.split(' ').map(x=>x[0]).join('')}</i><div><b>${r.n}</b><small>${r.role||'Doradca handlowy'}</small></div></div>
          <div class="u-cact"><a class="btn btn-chrome btn-shine" href="${drTel(r.t)}">Zadzwoń: ${r.t}</a><a class="btn btn-ghost" href="mailto:${r.e}?subject=${encodeURIComponent('Maszyna używana: '+u.brand+' '+u.model)}">Napisz e-mail</a></div>
          <ul class="u-perks"><li>Sprawdzona przez serwis Rolmax</li><li>Finansowanie CNH Capital</li><li>Możliwe rozliczenie Twojej maszyny</li></ul></div>`}
    </div></div>
    <div class="wrap"><div class="u-more"><h2 class="display chrome">Inne maszyny używane</h2><div class="u-grid">${USED.filter(x=>x.id!==u.id).slice(0,3).map(usedCard).join('')}</div></div></div></section>`; }
/* kreator „Wystaw swoją maszynę” / „Odkup” */
function openSell(mode){ const buy=mode==='buy'; const S={step:1,photos:[]};
  const el=document.createElement('div'); el.className='dr-modal u-modal'; el.setAttribute('role','dialog'); el.setAttribute('aria-modal','true');
  const steps=buy?['Maszyna','Zdjęcia','Kontakt']:['Maszyna','Zdjęcia','Cena','Kontakt'];
  el.innerHTML=`<div class="dr-dlg"><button class="dr-x" aria-label="Zamknij">×</button>
    <header class="dr-top"><div><div class="eyebrow">Maszyny używane</div><h2 class="display chrome">${buy?'Wycena i odkup':'Wystaw swoją maszynę'}</h2></div>
    <ol class="dr-steps">${steps.map((t,i)=>`<li data-s="${i+1}"><b>${i+1}</b><span>${t}</span></li>`).join('')}</ol></header>
    <form class="dr-body u-form" novalidate></form>
    <footer class="dr-foot"><div class="dr-sum">${buy?'Doradca Rolmax przygotuje wycenę i zadzwoni do Ciebie.':'Ogłoszenie jest bezpłatne. Opublikujemy je po krótkiej weryfikacji.'}</div><div class="dr-nav"><button class="btn btn-ghost dr-back" type="button">← Wstecz</button><button class="btn btn-chrome btn-shine dr-next" type="button">Dalej →</button></div></footer></div>`;
  document.body.appendChild(el); document.documentElement.style.overflow='hidden'; requestAnimationFrame(()=>el.classList.add('in'));
  const form=el.querySelector('form'), next=el.querySelector('.dr-next'), back=el.querySelector('.dr-back'); const V={};
  const close=()=>{ el.classList.remove('in'); setTimeout(()=>el.remove(),280); document.documentElement.style.overflow=''; removeEventListener('keydown',esc); };
  const esc=e=>{ if(e.key==='Escape') close(); }; addEventListener('keydown',esc);
  el.addEventListener('click',e=>{ if(e.target===el||e.target.closest('.dr-x')) close(); });
  const save=()=>new FormData(form).forEach((v,k)=>{ if(!(v instanceof File)) V[k]=v; });
  const fld=(n,l,t='text',x='')=>`<label${x?` class="${x}"`:''}><span>${l}</span><input name="${n}" type="${t}" value="${(V[n]||'').replace(/"/g,'&quot;')}"></label>`;
  const opts=[...DR_GEO.areas.keys()].map(i=>[drLabel(DR_GEO.areas[i]),DR_GEO.areas[i].n]).sort((a,b)=>a[0].localeCompare(b[0],'pl'));
  const pages={
    1:()=>`<div class="dr-fields"><label><span>Rodzaj maszyny *</span><select name="cat">${USED_CATS.map(c=>`<option${V.cat===c?' selected':''}>${c}</option>`).join('')}</select></label>
      ${fld('brand','Marka *')}${fld('model','Model *')}${fld('y','Rok produkcji *','number')}${fld('h','Motogodziny','number')}
      <label class="wide"><span>Opis i wyposażenie</span><textarea name="desc" rows="4" placeholder="np. ładowacz czołowy, klimatyzacja, stan opon, historia serwisowa">${V.desc||''}</textarea></label></div>`,
    2:()=>`<div class="u-up"><label class="u-drop"><input type="file" accept="image/*" multiple><b>Dodaj zdjęcia</b><small>Do 10 zdjęć: przód, tył, bok, kabina, licznik motogodzin, opony</small></label><div class="u-prev">${S.photos.map((p,i)=>`<figure><img src="${p}"><button type="button" data-rm="${i}">×</button></figure>`).join('')}</div></div>`,
    3:()=>buy?contact():`<div class="dr-fields">${fld('price','Cena (zł) *','number')}<label><span>Lokalizacja maszyny *</span><select name="area"><option value="">— powiat lub gmina —</option>${opts.map(([l,n])=>`<option value="${n}"${V.area===n?' selected':''}>${l}</option>`).join('')}</select></label>
      <label class="dr-check wide"><input type="checkbox" name="nego"${V.nego?' checked':''}><span>Cena do negocjacji</span></label>
      <label class="dr-check wide"><input type="checkbox" name="buyoffer"${V.buyoffer?' checked':''}><span>Chcę też otrzymać od Rolmax ofertę odkupu tej maszyny</span></label></div>`,
    4:()=>contact()};
  function contact(){ return `<div class="dr-fields">${fld('name','Imię i nazwisko / gospodarstwo *')}${fld('phone','Telefon *','tel')}${fld('email','E-mail','email')}
    ${buy?`<label><span>Lokalizacja maszyny *</span><select name="area"><option value="">— powiat lub gmina —</option>${opts.map(([l,n])=>`<option value="${n}"${V.area===n?' selected':''}>${l}</option>`).join('')}</select></label>`:''}
    <label class="dr-check wide"><input type="checkbox" name="rodo"><span>Wyrażam zgodę na przetwarzanie danych w celu ${buy?'przygotowania wyceny':'publikacji ogłoszenia i kontaktu z kupującymi'}. *</span></label>
    ${buy?'':'<label class="dr-check wide"><input type="checkbox" name="terms"><span>Akceptuję regulamin ogłoszeń: ogłoszenie prywatne, Rolmax nie jest stroną transakcji, ogłoszenie wygasa po 60 dniach. *</span></label>'}
    <p class="dr-err wide" hidden>Uzupełnij pola oznaczone gwiazdką i zaznacz wymagane zgody.</p>
    <button class="btn btn-chrome btn-shine wide" type="submit">${buy?'Poproś o wycenę':'Wyślij ogłoszenie do publikacji'}</button></div>`; }
  const last=steps.length;
  const render=()=>{ el.querySelectorAll('.dr-steps li').forEach(li=>{const n=+li.dataset.s; li.classList.toggle('on',n===S.step); li.classList.toggle('done',n<S.step);});
    back.style.visibility=S.step>1?'visible':'hidden'; next.style.display=S.step>=last?'none':''; form.innerHTML=pages[S.step](); form.scrollTop=0;
    const inp=form.querySelector('input[type=file]');
    if(inp) inp.onchange=()=>{ [...inp.files].slice(0,10-S.photos.length).forEach(f=>{ const r=new FileReader(); r.onload=()=>{ S.photos.push(r.result); render(); }; r.readAsDataURL(f); }); };
    form.querySelectorAll('[data-rm]').forEach(b=>b.onclick=()=>{ S.photos.splice(+b.dataset.rm,1); render(); }); };
  const valid=()=>{ save(); if(S.step===1) return V.brand&&V.model&&V.y; if(S.step===3&&!buy) return V.price&&V.area; return true; };
  next.onclick=()=>{ if(!valid()){ form.querySelectorAll('input[name=brand],input[name=model],input[name=y],input[name=price],select[name=area]').forEach(i=>i.classList.toggle('bad',!i.value)); return; } S.step++; render(); };
  back.onclick=()=>{ save(); if(S.step>1){ S.step--; render(); } };
  form.addEventListener('submit',e=>{ e.preventDefault(); save(); const okp=(V.phone||'').replace(/\D/g,'').length>=9;
    if(!V.name||!okp||!V.rodo||(!buy&&!V.terms)||(buy&&!V.area)){ form.querySelector('.dr-err').hidden=false; return; }
    const rec={type:buy?'odkup':'ogloszenie',...V,photos:S.photos.length,ts:Date.now()};
    try{ const t=JSON.parse(localStorage.getItem('rx_used')||'[]'); t.push(rec); localStorage.setItem('rx_used',JSON.stringify(t)); }catch(err){}
    if(typeof window.rxSendListing==='function') window.rxSendListing(rec,S.photos); /* tu podłączymy wysyłkę do moderacji (e-mail / panel) */
    const ar=DR_GEO.areas.find(z=>z.n===V.area), rep=ar?DR_REP[ar.r]:DR_REP.por;
    el.querySelectorAll('.dr-steps li').forEach(li=>li.classList.add('done')); el.querySelector('.dr-foot').style.display='none';
    form.outerHTML=`<div class="dr-body"><div class="dr-done"><div class="dr-tick"><svg viewBox="0 0 52 52"><circle cx="26" cy="26" r="24"/><path d="M15 27l7 7 15-16"/></svg></div>
      <h3 class="display chrome">${buy?'Dziękujemy — wycena w drodze':'Ogłoszenie przyjęte'}</h3>
      <p>${buy?`Twój doradca <b>${rep.n}</b> obejrzy zgłoszenie i zadzwoni z propozycją wyceny lub odkupu.`:`Sprawdzimy ogłoszenie <b>${V.brand} ${V.model}</b> i opublikujemy je w zakładce Maszyny używane. Damy znać SMS-em lub e-mailem.`}</p>
      <p class="dr-muted">${buy?`Masz pytania? Zadzwoń: <a href="${drTel(rep.t)}">${rep.t}</a>`:'Ogłoszenie jest bezpłatne i wygaśnie po 60 dniach — przypomnimy Ci o przedłużeniu.'}</p></div></div>`; });
  render(); }
document.addEventListener('click',e=>{ const b=e.target.closest('[data-sell]'); if(!b) return; e.preventDefault(); openSell(b.dataset.sell); });

/* ===== Finansowanie fabryczne — strony CNH Capital (wytyczne New Holland / CNH Capital, wdrożenie 1:1) ===== */
/* Zmieniać wolno wyłącznie: dane doradcy (CNH_DORADCA) oraz przekierowania przycisków. */
const CNH_DORADCA={ imie:'Doradca ds. finansowania', stanowisko:'Finansowanie fabryczne CNH Capital — GK Rolmax', tel:'513 024 012', mail:'finansowanie@rolmax.net.pl', foto:''+RXT+'assets/cnh/cnh-doradca.jpg' };
const CNH_DEALER='GK Rolmax';
const CNH_PORTAL='https://portalklienta-cnh.fineasy.pl';
const CNH_PAGES=[['cnh-finansowanie','Finansowanie CNH Capital'],['cnh-produkty','Produkty CNH Capital'],['cnh-portal','Portal Klienta CNH Capital']];
const CNH_LOGO=''+RXT+'assets/cnh/cnh-capital-logo.png';
const cnhIco={
  chk:'<svg class="cnh-chk" viewBox="0 0 26 24" aria-hidden="true"><rect x="2" y="5" width="16" height="16" rx="1.5" fill="none" stroke="#c4241f" stroke-width="2.2"/><path d="M6 12.5l4.2 4L24 2.5" fill="none" stroke="#c4241f" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  user:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="7" r="4.5" fill="#c4241f"/><path d="M3 22c0-5.2 4-8.5 9-8.5s9 3.3 9 8.5z" fill="#c4241f"/></svg>',
  tel:'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#c4241f" d="M6.6 10.8a15.1 15.1 0 006.6 6.6l2.2-2.2a1 1 0 011-.25 11.4 11.4 0 003.6.57 1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.45.57 3.6a1 1 0 01-.25 1z"/></svg>',
  at:'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="#c4241f" stroke-width="2.2" stroke-linecap="round" d="M16 12a4 4 0 11-1.2-2.85M16 8.5V13a2.5 2.5 0 005 0v-1a9 9 0 10-3.5 7.1"/></svg>',
  globe:'<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="#fff" stroke-width="1.6"><circle cx="12" cy="12" r="9.5"/><path d="M2.5 12h19M12 2.5c2.8 2.8 4 6 4 9.5s-1.2 6.7-4 9.5c-2.8-2.8-4-6-4-9.5s1.2-6.7 4-9.5zM4.2 6.8h15.6M4.2 17.2h15.6"/></svg>'
};
function cnhTop(cur){ return `
<section class="cnh-hero"><img src="${RXT}assets/cnh/cnh-hero.jpg" alt="Rolnik z tabletem na polu zbóż — CNH Capital">
  <div class="cnh-hero-brand"><img class="cnh-logo" src="${CNH_LOGO}" alt="CNH Capital"><p class="cnh-tags"><span>Solidny fundament</span><span>stworzony do rozwoju</span></p></div>
</section>
<nav class="cnh-tabs" aria-label="CNH Capital">${CNH_PAGES.map(p=>`<a href="#${p[0]}"${p[0]===cur?' class="on" aria-current="page"':''}>${p[1]}</a>`).join('')}</nav>`; }
function cnhFoot(){ return `
<footer class="cnh-foot"><div class="cnh-foot-l"><i class="cnh-globe">${cnhIco.globe}</i><p class="p2">CNH Industrial Capital SAS Oddział w Polsce<br>ul. Grzybowska 78, 00-844 Warszawa<br>tel.: +48 22 501 82 88</p></div>
<div class="cnh-foot-r"><img class="cnh-logo" src="${CNH_LOGO}" alt="CNH Capital"><p>Podmiotem finansującym jest CNH Industrial Capital Europe S.A.S. Spółka Akcyjna Uproszczona, Oddział w Polsce, z siedzibą w Warszawie. Szczegółowych informacji udzielają autoryzowani Dealerzy ${CNH_DEALER}.</p></div></footer>`; }
function cnhContact(){ const d=CNH_DORADCA; return `
<section class="cnh-sec cnh-grey"><div class="cnh-wrap cnh-2col">
  <div><h1 class="cnh-h1">Masz dodatkowe pytania?</h1><h2 class="cnh-h2">Aby uzyskać więcej informacji o naszej ofercie, skontaktuj się ze swoim Doradcą ds. finansowania.</h2>
    <ul class="cnh-contact"><li><i>${cnhIco.user}</i><span><b>${d.imie}</b>${d.stanowisko?`<small>${d.stanowisko}</small>`:''}</span></li><li><i>${cnhIco.tel}</i><a href="tel:+48${d.tel.replace(/\D/g,'')}">Tel.: ${d.tel}</a></li><li><i>${cnhIco.at}</i><a href="mailto:${d.mail}">E-mail: ${d.mail}</a></li></ul></div>
  <figure class="cnh-photo"><img src="${d.foto}" alt="Doradca ds. finansowania"></figure>
</div></section>`; }
function cnhPage(k){
  const wrap=b=>`<div class="cnh">${cnhTop(k)}${b}${cnhFoot()}</div>`;
  if(k==='cnh-produkty') return wrap(`
<section class="cnh-sec cnh-grey"><div class="cnh-wrap">
  <h1 class="cnh-h1 cnh-dark">Ubezpieczenie od wszelkich ryzyk</h1>
  <h2 class="cnh-h2">Zapewnia szeroki zakres ochrony, w przypadku wystąpienia nieprzewidzianych zdarzeń oraz uszkodzenia Twojego sprzętu.</h2>
  <div class="cnh-boxes">
    <div><h3 class="cnh-h3">Główne cechy</h3><div class="cnh-box"><ul>
      <li>Ubezpieczenie AC - ubezpieczenie szkód powstałych w ubezpieczonym sprzęcie, spowodowanych uszkodzeniem, zniszczeniem lub utratą sprzętu lub jego części wskutek wszelakich zdarzeń niezależnych od woli Ubezpieczającego, Ubezpieczonego, lub osoby uprawnionej do korzystania ze sprzętu.</li>
      <li>W ramach ubezpieczenia NNW ochroną objęte są następstwa nieszczęśliwego wypadku, któremu uległ kierowca lub pasażerowie ubezpieczonego pojazdu, mających związek z użytkowaniem ubezpieczonego pojazdu.</li>
      <li>Ubezpieczenie OC zapewnia ochronę odpowiedzialności cywilnej posiadacza pojazdu mechanicznego oraz każdej osoby, która kierując ubezpieczonym pojazdem mechanicznym wyrządziła szkodę w związku z ruchem tego pojazdu.</li>
      <li>Ubezpieczenie:<ol class="cnh-dash"><li>ochrony prawnej, w ramach którego Ubezpieczyciel podejmie starania i poniesie koszty w celu umożliwienia ochrony interesów prawnych Ubezpieczonego,</li><li>porady prawnej, w ramach którego Ubezpieczony posiada prawo do skorzystania z usług świadczonych przez Kancelarię Prawną w zakresie umów cywilno-prawnych związanych z prowadzoną działalnością rolniczą.</li></ol></li>
    </ul></div></div>
    <div><h3 class="cnh-h3">Zalety</h3><div class="cnh-box"><ul>
      <li>Atrakcyjne pakiety ubezpieczeń</li>
      <li>Składka ubezpieczeniowa roczna lub wieloletnia; płatna jednorazowo lub w ratach</li>
      <li>Niezmienna składka ubezpieczeniowa – w przypadku polisy wieloletniej składka nie zmieni się przez cały okres trwania polisy</li>
      <li>Brak okresu oczekiwania – ochrona ubezpieczeniowa rozpoczyna się wraz z zawarciem Umowy, po zapłaceniu składki ubezpieczeniowej lub jej pierwszej raty</li>
      <li>Łatwość zgłaszania szkody – maksymalnie uproszczony proces</li>
      <li>Terminowa obsługa szkód – świadczona przez dedykowany zespół doświadczonych profesjonalistów</li>
    </ul></div></div>
  </div>
</div></section>${cnhContact()}`);
  if(k==='cnh-portal') return wrap(`
<section class="cnh-sec"><div class="cnh-wrap cnh-center">
  <h1 class="cnh-h1">Portal Klienta CNH Capital</h1>
  <p class="cnh-cta-wrap"><a class="cnh-cta" href="${CNH_PORTAL}" target="_blank" rel="noopener">Zaloguj się do Portalu Klienta »</a></p>
</div></section>${cnhContact()}`);
  /* strona 1 — Finansowanie CNH Capital */
  const rows=[['Spłata do 10 lat','Wydłużony czas spłaty dopasowany do Twoich potrzeb','Niskie raty, które nie ograniczają Twoich bieżących wydatków'],
    ['Udział własny od 0%','Możliwość uruchomienia inwestycji bez konieczności angażowania środków własnych','Większa zdolność zakupowa'],
    ['Indywidualny harmonogram','Elastyczny harmonogram spłat dopasowany do specyfiki działania Twojego gospodarstwa','Twoje spłaty są zgodne w czasie z zyskiem generowanym przez gospodarstwo'],
    ['Procedura uproszczona','Szybka, automatyczna decyzja kredytowa','Oszczędzasz czas – wymagamy minimalnej ilości dokumentów'],
    ['Wszystko w jednym miejscu','Maszyna, finansowanie fabryczne i ubezpieczenie u Twojego Dealera.','Profesjonalna obsługa, pełny komfort, kompleksowa obsługa, opcja załatwienia formalności on-line'],
    ['Portal Klienta 24 / 7','Dostęp online do Twoich dokumentów, umowy oraz harmonogramu spłat','Pełna kontrola nad finansami z dowolnego miejsca na świecie']];
  return wrap(`
<section class="cnh-sec"><div class="cnh-wrap cnh-2col">
  <div><h1 class="cnh-h1">CNH Industrial Capital</h1><h2 class="cnh-h2">Globalny ekspert, który oferuje rozwiązania dopasowane do Twoich potrzeb</h2>
    <p>Jesteśmy zaangażowani w tworzeniu solidnych podstaw dla rozwoju Twojej działalności.</p>
    <p>Aby być bliżej Ciebie, w 2014 roku utworzyliśmy polski oddział CNH Industrial Capital Europe SAS. Oferujemy specjalistyczne usługi finansowe, w tym dopasowane do Twoich potrzeb produkty finansowe i ubezpieczeniowe, pomoc oraz doradztwo przy zakupie i użytkowaniu nowego lub używanego sprzętu, a także związanych z tym części zamiennych i usług CNH, takich jak przedłużona gwarancja oraz pakiety serwisowe.</p></div>
  <figure class="cnh-photo"><img src="${RXT}assets/cnh/cnh-handshake.jpg" alt="Uścisk dłoni — CNH Industrial Capital"></figure>
</div></section>
<section class="cnh-sec cnh-grey cnh-promo"><div class="cnh-wrap">
  <h1 class="cnh-h1">Zapoznaj się z naszą ofertą promocyjną</h1>
  <div class="cnh-promo-logo"><span class="cnh-logobox"><img class="cnh-logo" src="${CNH_LOGO}" alt="CNH Capital"></span><p class="cnh-tags"><span>Solidny fundament</span><span>stworzony do rozwoju</span></p></div>
  <div class="cnh-big"><b>Finansowanie 0%<sup>*</sup></b><span>W pakiecie nieograniczone możliwości wyboru.</span></div>
  <p class="p3">* Finansowanie CNH Industrial Capital w formie pożyczki w PLN, dostępnej dla przedsiębiorców. Przykładowe warunki: okres umowy 24 miesiące, opłata wstępna 40%, raty miesięczne lub kwartalne, finansowanie VAT do 4 miesięcy, stała stopa procentowa, obligatoryjne ubezpieczenie CNH Capital. Przyznanie finansowania uzależnione jest m.in. od pozytywnej oceny zdolności kredytowej i ryzyka oraz spełnienia dodatkowych wymogów formalnych. Materiał ma charakter informacyjny i promocyjny i nie stanowi oferty w rozumieniu kodeksu cywilnego. Podmiotem finansującym jest CNH Industrial Capital Europe S.A.S. Spółka Akcyjna Uproszczona, Oddział w Polsce, z siedzibą w Warszawie. Szczegółowych informacji udzielają autoryzowani Dealerzy ${CNH_DEALER}.</p>
</div></section>
<section class="cnh-sec"><div class="cnh-wrap">
  <h1 class="cnh-h1">Zalety naszego finansowania</h1>
  <div class="cnh-tbl-wrap"><table class="cnh-tbl"><thead><tr><th>Rozwiązanie</th><th>Korzyść dla Ciebie</th><th>Twój zysk biznesowy</th></tr></thead>
  <tbody>${rows.map(r=>`<tr><td>${cnhIco.chk}<b>${r[0]}</b></td><td data-l="Korzyść dla Ciebie">${r[1]}</td><td data-l="Twój zysk biznesowy">${r[2]}</td></tr>`).join('')}</tbody></table></div>
  <p class="cnh-cta-wrap"><a class="cnh-cta" href="#cnh-produkty">Sprawdź naszą aktualną ofertę<br>na Produkty CNH Capital »</a></p>
</div></section>${cnhContact()}`);
}

function route(){
  if(!RXWP.front||rxGo()) return;
  const h=location.hash.slice(1); const app=$('#app');
  document.querySelectorAll('[data-mega]').forEach(x=>x.classList.remove('open'));
  if(h.startsWith('oferta-') && h!=='oferta-home') app.innerHTML=catPage(h.slice(7));
  else if(h==='oferta') app.innerHTML=allOffer();
  else if(h.startsWith('maszyna-')){ app.innerHTML=prodPage(h.slice(8)); setTimeout(mountNhx,0); }
  else if(h.startsWith('usluga-')) app.innerHTML=svcPage(h.slice(7));
  else if(h==='blog') app.innerHTML=blogPage();
  else if(h.startsWith('blog-')) app.innerHTML=blogPage([...new Set(BLOG.map(b=>b.topic))].find(t=>slugify(t)===h.slice(5)));
  else if(h.startsWith('wpis-')) app.innerHTML=postPage(h.slice(5));
  else if(h==='promocje') app.innerHTML=promoPage();
  else if(h==='kontakt'){ app.innerHTML=contactPage(); setTimeout(mountContact,0); }
  else if(h==='uzywane'){ app.innerHTML=usedPage(); setTimeout(mountUsed,0); }
  else if(h.startsWith('uzywane-')) app.innerHTML=usedDetail(h.slice(8));
  else if(/^cnh-(finansowanie|produkty|portal)$/.test(h)) app.innerHTML=cnhPage(h);
  else { if(app.dataset.view!=='home'){ rxRestoreHome(app); app.dataset.view='home'; mountHome(); animate(); }
         if(h && document.getElementById(h)) scrollToSec(h); else window.scrollTo(0,0); return; }
  app.dataset.view='sub'; rxHydrate(app); mountHome(); animate(); window.scrollTo(0,0);
}


/* telefon: mega menu tuż pod wstążką; klik poza menu zamyka */
/* ===== Języki: rozwijana lista wszystkich języków świata (tłumaczenie automatyczne Google) ===== */
(()=>{
const G={"Europa": [["Albania", "sq"], ["Andora", "ca"], ["Austria", "de"], ["Belgia", "nl"], ["Białoruś", "be"], ["Bośnia i Hercegowina", "bs"], ["Bułgaria", "bg"], ["Chorwacja", "hr"], ["Cypr", "el"], ["Czarnogóra", "sr"], ["Czechy", "cs"], ["Dania", "da"], ["Estonia", "et"], ["Finlandia", "fi"], ["Francja", "fr"], ["Grecja", "el"], ["Hiszpania", "es"], ["Holandia", "nl"], ["Irlandia", "en"], ["Islandia", "is"], ["Kosowo", "sq"], ["Liechtenstein", "de"], ["Litwa", "lt"], ["Luksemburg", "lb"], ["Łotwa", "lv"], ["Macedonia Północna", "mk"], ["Malta", "mt"], ["Monako", "fr"], ["Mołdawia", "ro"], ["Niemcy", "de"], ["Norwegia", "no"], ["Polska", "pl"], ["Portugalia", "pt"], ["Rosja", "ru"], ["Rumunia", "ro"], ["San Marino", "it"], ["Serbia", "sr"], ["Szwajcaria", "de"], ["Szwecja", "sv"], ["Słowacja", "sk"], ["Słowenia", "sl"], ["Ukraina", "uk"], ["Watykan", "it"], ["Wielka Brytania", "en"], ["Węgry", "hu"], ["Włochy", "it"]], "Azja": [["Afganistan", "ps"], ["Arabia Saudyjska", "ar"], ["Armenia", "hy"], ["Azerbejdżan", "az"], ["Bahrajn", "ar"], ["Bangladesz", "bn"], ["Bhutan", "dz"], ["Brunei", "ms"], ["Chiny", "zh-CN"], ["Filipiny", "tl"], ["Gruzja", "ka"], ["Indie", "hi"], ["Indonezja", "id"], ["Irak", "ar"], ["Iran", "fa"], ["Izrael", "iw"], ["Japonia", "ja"], ["Jemen", "ar"], ["Jordania", "ar"], ["Kambodża", "km"], ["Katar", "ar"], ["Kazachstan", "kk"], ["Kirgistan", "ky"], ["Korea Południowa", "ko"], ["Korea Północna", "ko"], ["Kuwejt", "ar"], ["Laos", "lo"], ["Liban", "ar"], ["Malediwy", "dv"], ["Malezja", "ms"], ["Mjanma", "my"], ["Mongolia", "mn"], ["Nepal", "ne"], ["Oman", "ar"], ["Pakistan", "ur"], ["Palestyna", "ar"], ["Singapur", "en"], ["Sri Lanka", "si"], ["Syria", "ar"], ["Tadżykistan", "tg"], ["Tajlandia", "th"], ["Tajwan", "zh-TW"], ["Timor Wschodni", "pt"], ["Turcja", "tr"], ["Turkmenistan", "tk"], ["Uzbekistan", "uz"], ["Wietnam", "vi"], ["Zjednoczone Emiraty Arabskie", "ar"]], "Afryka": [["Algieria", "ar"], ["Angola", "pt"], ["Benin", "fr"], ["Botswana", "en"], ["Burkina Faso", "fr"], ["Burundi", "rn"], ["Czad", "fr"], ["Demokratyczna Republika Konga", "fr"], ["Dżibuti", "fr"], ["Egipt", "ar"], ["Erytrea", "ti"], ["Eswatini", "en"], ["Etiopia", "am"], ["Gabon", "fr"], ["Gambia", "en"], ["Ghana", "en"], ["Gwinea", "fr"], ["Gwinea Bissau", "pt"], ["Gwinea Równikowa", "es"], ["Kamerun", "fr"], ["Kenia", "sw"], ["Komory", "fr"], ["Kongo", "fr"], ["Lesotho", "st"], ["Liberia", "en"], ["Libia", "ar"], ["Madagaskar", "mg"], ["Malawi", "ny"], ["Mali", "fr"], ["Maroko", "ar"], ["Mauretania", "ar"], ["Mauritius", "en"], ["Mozambik", "pt"], ["Namibia", "en"], ["Niger", "fr"], ["Nigeria", "en"], ["Republika Południowej Afryki", "af"], ["Republika Środkowoafrykańska", "fr"], ["Republika Zielonego Przylądka", "pt"], ["Rwanda", "rw"], ["Senegal", "fr"], ["Seszele", "en"], ["Sierra Leone", "en"], ["Somalia", "so"], ["Sudan", "ar"], ["Sudan Południowy", "en"], ["Tanzania", "sw"], ["Togo", "fr"], ["Tunezja", "ar"], ["Uganda", "en"], ["Wybrzeże Kości Słoniowej", "fr"], ["Wyspy Świętego Tomasza i Książęca", "pt"], ["Zambia", "en"], ["Zimbabwe", "sn"]], "Ameryka Północna": [["Antigua i Barbuda", "en"], ["Bahamy", "en"], ["Barbados", "en"], ["Belize", "en"], ["Dominika", "en"], ["Dominikana", "es"], ["Grenada", "en"], ["Gwatemala", "es"], ["Haiti", "ht"], ["Honduras", "es"], ["Jamajka", "en"], ["Kanada", "en"], ["Kostaryka", "es"], ["Kuba", "es"], ["Meksyk", "es"], ["Nikaragua", "es"], ["Panama", "es"], ["Saint Kitts i Nevis", "en"], ["Saint Lucia", "en"], ["Saint Vincent i Grenadyny", "en"], ["Salwador", "es"], ["Stany Zjednoczone", "en"], ["Trynidad i Tobago", "en"]], "Ameryka Południowa": [["Argentyna", "es"], ["Boliwia", "es"], ["Brazylia", "pt"], ["Chile", "es"], ["Ekwador", "es"], ["Gujana", "en"], ["Kolumbia", "es"], ["Paragwaj", "es"], ["Peru", "es"], ["Surinam", "nl"], ["Urugwaj", "es"], ["Wenezuela", "es"]], "Australia i Oceania": [["Australia", "en"], ["Fidżi", "en"], ["Kiribati", "en"], ["Mikronezja", "en"], ["Nauru", "en"], ["Nowa Zelandia", "en"], ["Palau", "en"], ["Papua-Nowa Gwinea", "en"], ["Samoa", "sm"], ["Tonga", "to"], ["Tuvalu", "en"], ["Vanuatu", "en"], ["Wyspy Marshalla", "en"], ["Wyspy Salomona", "en"]]};
const getCur=()=>{ const m=document.cookie.match(/googtrans=\/[^/]+\/([^;]+)/); return m?decodeURIComponent(m[1]):'pl'; };
const cur=getCur();
const setCookie=v=>{ const h=location.hostname, parts=h.split('.'); const doms=['',h]; if(parts.length>1) doms.push('.'+parts.slice(-2).join('.'));
  doms.forEach(d=>{ document.cookie='googtrans='+(v||'')+';path=/'+(d?';domain='+d:'')+(v?'':';expires=Thu, 01 Jan 1970 00:00:00 GMT'); }); };
function setLang(code){ if(code===getCur()) return close(); if(code==='pl') setCookie(''); else setCookie('/pl/'+code); try{localStorage.setItem('rx_lang',code)}catch(e){} location.reload(); }
document.querySelectorAll('.langs a[data-lang]').forEach(a=>{ a.classList.toggle('on',a.dataset.lang===cur); a.addEventListener('click',e=>{e.preventDefault(); setLang(a.dataset.lang);}); });
const btn=document.getElementById('langMore'), panel=document.getElementById('langPanel'), list=document.getElementById('langList'), q=document.getElementById('langSearch');
const curName=cur.replace(/-(CN|TW)$/i,'').toUpperCase();
const lc=document.getElementById('langCur'); lc.textContent=curName; lc.classList.toggle('quick',['pl','en','de','uk'].includes(cur));
let curCountry=''; try{ curCountry=localStorage.getItem('rx_lang_country')||''; }catch(e){}
list.innerHTML=Object.entries(G).map(([reg,ls])=>`<div class="lp-group"><h6>${reg}</h6>${ls.map(([n,c])=>`<button type="button" data-c="${c}" data-n="${n}" data-k="${(n+' '+reg).toLowerCase()}" class="${(cur!=='pl'&&n===curCountry&&c===cur)?'on':''}">${n}</button>`).join('')}</div>`).join('');
list.addEventListener('click',e=>{ const b=e.target.closest('button[data-c]'); if(!b) return; try{localStorage.setItem('rx_lang_country',b.dataset.n)}catch(_){} setLang(b.dataset.c); });
function open(){ panel.hidden=false; btn.setAttribute('aria-expanded','true'); btn.classList.add('open'); setTimeout(()=>q.focus(),30); }
function close(){ panel.hidden=true; btn.setAttribute('aria-expanded','false'); btn.classList.remove('open'); }
btn.addEventListener('click',e=>{ e.stopPropagation(); panel.hidden?open():close(); });
document.addEventListener('click',e=>{ if(!panel.hidden && !e.target.closest('.lang-box')) close(); });
document.addEventListener('keydown',e=>{ if(e.key==='Escape') close(); });
q.addEventListener('input',()=>{ const v=q.value.trim().toLowerCase(); list.querySelectorAll('.lp-group').forEach(g=>{ let any=0; g.querySelectorAll('button').forEach(b=>{ const ok=!v||b.dataset.k.includes(v); b.hidden=!ok; any|=ok; }); g.hidden=!any; }); });
if(cur!=='pl'){ const tw=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT); const re=/(New Holland|Rolmax|GK Rolmax|CNH|CASE|STEYR)/; const hits=[]; while(tw.nextNode()){ const n=tw.currentNode; if(re.test(n.nodeValue)&&!n.parentElement.closest('script,style,.notranslate')) hits.push(n); }
  hits.forEach(n=>{ const f=document.createDocumentFragment(); n.nodeValue.split(/(New Holland|GK Rolmax|Rolmax|CNH|CASE|STEYR)/).forEach((t,i)=>{ if(!t) return; if(i%2){ const sp=document.createElement('span'); sp.className='notranslate'; sp.setAttribute('translate','no'); sp.textContent=t; f.appendChild(sp);} else f.appendChild(document.createTextNode(t)); }); n.parentNode.replaceChild(f,n); });
  window.gtInit=()=>{ new google.translate.TranslateElement({pageLanguage:'pl',autoDisplay:false},'gt_el'); };
  const d=document.createElement('div'); d.id='gt_el'; d.style.display='none'; document.body.appendChild(d);
  const sc=document.createElement('script'); sc.src='https://translate.google.com/translate_a/element.js?cb=gtInit'; document.body.appendChild(sc); }
})();

/* ===== Pasek nowości: sekcja zatrzymuje się na ekranie, przewijanie strony przesuwa maszyny w bok, potem strona jedzie dalej ===== */
const railPin={raf:0};
function railLayout(){ const pin=$('#railPin'); if(!pin) return; const sec=pin.firstElementChild, r=pin.querySelector('.rail-auto'); if(!sec||!r) return;
  if(matchMedia('(prefers-reduced-motion: reduce)').matches||innerWidth<700){ pin.classList.add('off'); pin.style.height=''; sec.style.top=''; return; }
  pin.classList.remove('off'); const max=r.scrollWidth-r.clientWidth; const hh=($('.site-header')?.getBoundingClientRect().height)||84;
  const secH=sec.offsetHeight; const T=Math.max(Math.min(hh, innerHeight-secH), hh+(innerHeight-hh-secH)/2|0);
  railPin.L=Math.max(0,Math.round(max*0.7)); { const rt=r.getBoundingClientRect().top-sec.getBoundingClientRect().top, rh=r.offsetHeight; railPin.T=Math.round(hh+(innerHeight-hh)/2-(rt+rh/2)); }
  sec.style.top=railPin.T+'px'; pin.style.height=(secH+railPin.L)+'px'; railFrame(); }
function railFrame(){ railPin.raf=0; const pin=$('#railPin'); if(!pin||pin.classList.contains('off')) return; const r=pin.querySelector('.rail-auto'); if(!r) return;
  const max=r.scrollWidth-r.clientWidth; const p=railPin.L?Math.max(0,Math.min(1,(railPin.T-pin.getBoundingClientRect().top)/railPin.L)):0;
  r.scrollLeft=p*max; }
addEventListener('scroll',()=>{ if(!railPin.raf) railPin.raf=requestAnimationFrame(railFrame); },{passive:true});
addEventListener('resize',railLayout); addEventListener('load',railLayout);
/* ===== Przycisk „na górę” ===== */
(()=>{ const b=document.getElementById('toTop'); if(!b) return; let raf=0;
  const upd=()=>{ raf=0; b.classList.toggle('show',scrollY>innerHeight*.8); };
  addEventListener('scroll',()=>{ if(!raf) raf=requestAnimationFrame(upd); },{passive:true}); upd();
  b.addEventListener('click',()=>{ const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches; window.scrollTo({top:0,behavior:reduce?'auto':'smooth'}); }); })();
/* ===== Stopka: plakietka „30 lat” wyśrodkowana nad tekstem ===== */
(()=>{ const fit=()=>{ const f=document.querySelector('.f-brand'); if(!f) return; const chip=f.querySelector('.jubilee-chip'), ps=[...f.querySelectorAll('p')]; if(!chip||!ps.length) return;
    const R=document.createRange(); let L=1e9,Rr=-1e9;
    ps.forEach(p=>{ R.selectNodeContents(p); [...R.getClientRects()].forEach(r=>{ if(r.width){ L=Math.min(L,r.left); Rr=Math.max(Rr,r.right);} }); });
    if(innerWidth<=700){ [chip,f.querySelector(':scope>a'),f.querySelector('.f-icons')].forEach(el=>el&&(el.style.marginLeft='')); return; }
    const mid=(L+Rr)/2; [chip,f.querySelector(':scope>a'),f.querySelector('.f-icons')].forEach(el=>{ if(!el) return; el.style.marginLeft='0'; const c=el.getBoundingClientRect(); el.style.marginLeft=Math.max(0,mid-c.width/2-c.left).toFixed(1)+'px'; }); };
  addEventListener('load',fit); addEventListener('resize',fit); if(document.fonts) document.fonts.ready.then(fit); setTimeout(fit,300); })();
/* odliczanie do jubileuszu 30-lecia — 24 lutego 2027, 00:00 czasu polskiego */
(()=>{ const el=document.getElementById('jubCount'); if(!el) return; const T=Date.parse((window.RXWP&&RXWP.jub)||'2027-02-24T00:00:00+01:00');
  const q=u=>el.querySelector(`[data-u="${u}"]`), p=n=>String(n).padStart(2,'0'); let last={};
  const set=(u,v)=>{ if(last[u]===v) return; last[u]=v; const b=q(u); b.textContent=v; b.classList.remove('tick'); void b.offsetWidth; b.classList.add('tick'); };
  function tick(){ let ms=T-Date.now(); if(ms<=0){ el.innerHTML='<span class="jc-lbl jc-now">Świętujemy 30 lat Rolmax!</span>'; return; }
    const d=Math.floor(ms/864e5); ms%=864e5; const h=Math.floor(ms/36e5); ms%=36e5; const m=Math.floor(ms/6e4); const s=Math.floor(ms%6e4/1e3);
    set('d',String(d)); set('h',p(h)); set('m',p(m)); set('s',p(s)); setTimeout(tick,1000-Date.now()%1000+10); }
  tick(); })();
/* pływające przyciski: pod „Zapytaj o cenę”, na wysokości nagłówka „Klasa premium” */
function placeDock(){ const d=document.querySelector('.cta-dock'), c=document.querySelector('.hdr-cta'), hd=document.querySelector('.site-header'); if(!d||!c||!hd) return;
  const cr=c.getBoundingClientRect(); d.style.right=Math.max(8,Math.round(innerWidth-cr.right))+'px';
  d.style.top=Math.round(Math.max(0,hd.getBoundingClientRect().bottom)+(innerWidth<700?24:44))+'px'; }
addEventListener('scroll',placeDock,{passive:true});
addEventListener('resize',placeDock); addEventListener('load',placeDock); addEventListener('hashchange',()=>setTimeout(placeDock,60)); setTimeout(placeDock,300);
(()=>{const h=document.querySelector('.site-header');if(!h)return;const set=()=>document.documentElement.style.setProperty('--hh',h.getBoundingClientRect().bottom+'px');
['load','resize','scroll'].forEach(e=>addEventListener(e,set,{passive:true}));set();
document.addEventListener('click',e=>{if(!e.target.closest('.site-header'))document.querySelectorAll('.site-header .open').forEach(x=>x.classList.remove('open'))});})();

/* klik w logo Rolmax (i każdy link #home) = powrót na górę strony głównej */
document.addEventListener('click',e=>{const a=e.target.closest('a[href="#home"]'); if(!a) return; e.preventDefault(); if(!RXWP.front){ location.href=RXWP.home; return; }
  document.querySelectorAll('.open').forEach(x=>x.classList.remove('open'));
  if(location.hash!=='#home') location.hash='home'; else route();
  window.scrollTo({top:0,behavior:'smooth'}); });
/* ===== WordPress / Elementor ===== */
const RXH={
 kategorie:t=>{ const w=t.dataset.wheel!=='0'; const on=w&&!document.body.classList.contains('elementor-editor-active')&&catWheelOn();
   return `${on?catWheel():''}<nav class="catstrip${on?' cw-hidden':''}" id="kategorie" aria-label="Kategorie maszyn"><div class="wrap">
  ${RX.filter(c=>c.items.length).map(c=>`<a href="${CU(c.s)}">${(it=>`<img${PH(it)} src="${IMG(it)}" alt="${c.c}">`)(c.items.find(x=>!x.photo)||c.items[0])}<span>${c.c}</span></a>`).join('')}
</div></nav>${(w&&!on)?`<div class="cw-replay"><button onclick="replayWheel()">▶ Zobacz kategorie w trybie pokazu</button></div>`:''}`; },
 svc:()=>SVC.map((c,i)=>`<div class="svc flip ${i<2?'wide':''}" style="--d:${i*110}ms" tabindex="0">
        <div class="flip-in">
          <div class="face front chrome-frame"><img src="${c.img}" alt="${c.n}"><div class="body"><span class="tag">${c.tag}</span><h3 class="chrome">${c.n}</h3><p>${c.d}</p><span class="more flip-hint">Najedź, aby zobaczyć więcej</span></div><a class="flip-link" href="#usluga-${c.s}" aria-label="${c.n} — szczegóły"></a></div>
          <div class="face back chrome-frame"><span class="tag">${c.tag}</span><h3 class="chrome">${c.n}</h3>
            <ul>${(c.li||[]).slice(0,3).map(x=>`<li>${x}</li>`).join('')}</ul>
            <div class="back-cta"><a class="btn btn-chrome" href="tel:+48817216785">Zadzwoń</a><a class="btn btn-ghost" href="#usluga-${c.s}">Szczegóły</a></div></div>
        </div></div>`).join(''),
 rail:()=>NEWS_ITEMS().map(it=>`<a class="rcard" href="${MU(it.s)}"><div class="rimg"><img src="${IMG(it)}" alt="New Holland ${it.n}">${BADGE(it)}</div><b>${it.n}</b><small>${it.pw}</small></a>`).join(''),
 blog3:()=>BLOG.slice(0,3).map(blogCard).join(''),
 news:()=>NEWS.map((n,i)=>`<article class="news chrome-frame reveal" style="transition-delay:${i*90}ms"><time>${n[0]}</time><h3 class="chrome">${n[1]}</h3><p>${n[2]}</p><a class="more" href="#aktualnosci">Czytaj więcej →</a></article>`).join(''),
 gal:()=>GAL.slice(0,5).map((g,i)=>`<figure data-i="${i}" tabindex="0" role="button" aria-label="Powiększ: ${g}"><div class="gph"><img src="${RXT}assets/img/g_${i}.webp" alt="${g}"></div><figcaption>${g}</figcaption><span class="gpol">${g}</span></figure>`).join('')
};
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
  if(/^maszyna-/.test(h0)) go=MU(h0.slice(8)); else if(h0==='oferta') go=CU(''); else if(/^oferta-/.test(h0)&&h0!=='oferta-home') go=CU(h0.slice(7));
  if(go&&go.indexOf('#')<0){ location.replace(go); return true; }
  return false;
}
function rxBoot(){
  if(rxGo()) return;
  const app=$('#app'); window.RX_HOME=app.innerHTML; rxHydrate(app);
  const h=location.hash.slice(1);
  if(RXWP.front){ if(!h||h==='home'||document.getElementById(h)){ app.dataset.view='home'; mountHome(); animate(); } }
  else { app.dataset.view='wp'; mountHome(); animate(); if(document.getElementById('nhx')) mountNhx(); }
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

rxBoot(); window.addEventListener('hashchange',route); route(); newsletter();
