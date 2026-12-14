# Rolmax 2027 — przekazanie projektu (stan: 25.11.2026, etap 2 maszyn)

Nowa strona **rolmax.net.pl**. GK Rolmax to autoryzowany dealer i serwis New Holland z 4 oddziałami w woj. lubelskim. W 2027 obchodzi 30-lecie, jubileusz przypada 24.02.2027.
Właściciel komunikuje się po polsku, krótko i bezpośrednio. Woli od razu zobaczyć efekt. Gdy coś mu się nie podoba, prosi o „cofnij”, a wtedy trzeba przywrócić poprzednią wersję co do znaku.

## 1. Cel i założenia strony
- Klient ma znaleźć **wszystko na stronie Rolmax**, bez odsyłania na newholland.com: modele, specyfikacje, broszury i finansowanie.
- Strona generuje kontakty: pokazy DEMO, serwis, części (sklep rolmax-sklep.pl), finansowanie i maszyny używane.
- Budowa marki premium na 30-lecie. Styl: **granat, chrom i srebro, „luksusowo”, bez tandety**.
- Docelowo strona ma działać na **WordPressie i być edytowalna w Elementorze** (na razie w wersji darmowej, Pro jest możliwe później).

## 2. Podjęte decyzje i dlaczego

### Design
- Paleta granat i chrom, czcionki Barlow / Barlow Condensed. Plik: `docs/assets/rolmax.css`.
- **Wstążka na górze** w stylu „A”: napisy wersalikami, szerokie odstępy liter, bez ikon nad pozycjami. Na wierzchu są **Oferta, Usługi, Części, Serwis, Kontakt, Finansowanie**, reszta pod przyciskiem „Więcej”. Wstążka sama dopasowuje rozmiar (klasy nav-l … nav-xxs), a na wąskim ekranie zamienia się w menu z trzema kreskami.
  - Oferta, Usługi i Części mają mega‑menu. Kliknięcie „Części” otwiera sklep.
  - „Finansowanie” rozwija listę 3 stron CNH, a kliknięcie otwiera pierwszą.
- Przycisk w nagłówku ma napis **„Pokazy DEMO”** z ikoną kalendarza.
- Napis nad hero to **„Napędzani pasją”**, a licznik odlicza do **24.02.2027**.
- Mapa doradców używa tylko zimnych kolorów, bez czerwieni, pomarańczu i różu.
- **Stopka zostaje w obecnej, 4-kolumnowej wersji.** Próba wersji kompaktowej została odrzucona i cofnięta, o czym więcej w sekcji 5.

### Struktura (SPA w `docs/index.html`, routing po `#`)
- **Strona główna** składa się z sekcji: hero z wideo, kategorie, usługi, jubileusz, pasek wideo NH, eksplorator oferty, serwis 24/7, nowości, promocje, blog, aktualności, galeria i oddziały.
- **Adresy podstron:**
  - maszyny: `#oferta-<kategoria>`, `#maszyna-<slug>`;
  - usługi: `#usluga-<slug>`;
  - treści: `#blog`, `#wpis-<slug>`, `#promocje`;
  - kontakt i jubileusz: `#kontakt`, `#jubileusz`;
  - używane: `#uzywane`, `#uzywane-<id>`;
  - finansowanie: `#cnh-finansowanie`, `#cnh-produkty`, `#cnh-portal`.
- **Karta maszyny** pokazuje dane New Holland z plików `docs/assets/specs/<slug>.json` w zakładkach Przegląd, Modele, Specyfikacje, Funkcje i Broszury. Zakładka Modele pokazuje 4 kafelki i przycisk „Pokaż więcej”.
- **Pokazy DEMO** to okno w 5 krokach: lokalizacja (mapa powiatów i gmin powiatu lubelskiego plus wyszukiwarka miejscowości OSM Nominatim), doradca, maszyna (zakładki „cała oferta” i „od ręki na placu”), termin i dane. Przypisanie obszarów do doradców jest w `DR_REP` i `DR_GEO` w `index.html`.
- **Kontakt** to osobna podstrona z doradcami według oddziałów. Zdjęcia trafiają do `assets/team/<slug>.jpg`, a ich listę włącza zbiór `TEAM_PHOTOS`.
- **Maszyny używane** to jedna lista z dwoma oznaczonymi źródłami („Od Rolmax” i „Od rolników”), filtrami, kreatorem „Wystaw maszynę” i ścieżką „Odkup”.
- **Finansowanie fabryczne CNH Capital** to 3 strony według wytycznych New Holland, zakodowane 1:1: czcionka Montserrat oraz kolory #c4241f, #383838 i #e2e2e1. Wolno zmieniać tylko dane doradcy (`CNH_DORADCA`) i przekierowania przycisków:
  - strona 1 → strona 2;
  - strona 3 → portalklienta-cnh.fineasy.pl.

### SEO
- Plan „nic nie tracimy”: przekierowania 301 ze starych adresów, robots.txt i usunięcie martwych linków. Pliki są w `seo/` (url-map.csv, redirection-wordpress.csv, nginx-redirects.conf, robots.txt, dead-links.csv). Analiza starej strony jest w `README.md` i `data/`.
- Porównanie oferty z katalogiem New Holland PL oraz plan bloga są w `NH-SYNC.md` i `nh/`.
- **Porządek SEO (30.11.2026, gałąź `seo-porzadek`):** motyw ma `inc/redirects.php` – 301 tylko przy 404: `/en|de|uk/…` → `/pl/…` (stara strona miała tam polską treść = duplikaty), `/galeria/` → `/galerie/`, galerie przeniesione w całości (etap 3), błędne linki `/strony/https://…` → adres zewnętrzny, wycofane modele od razu do następcy (bez łańcuchów). Do tego wirtualny robots.txt (sitemapa `wp-sitemap.xml`, blokada `?s=`) i `noindex` dla wyszukiwarki i 404. `seo/url-map.csv` (1173 adresy), `nginx-redirects.conf` i `redirection-wordpress.csv` dają identyczne cele – sprawdzone skryptem. Stara strona nie miała robots.txt ani sitemapy.
- Testy na WordPressie trzeba robić na **subdomenie** z wyłączonym indeksowaniem, najlepiej z hasłem, żeby nie powstała zduplikowana treść.

### Technologia i hosting
- **Podgląd:** GitHub Pages z folderu `docs/` oraz prywatny artefakt na claude.ai.
  - Po każdej zmianie CSS podbij `?v=` w linku do `rolmax.css`.
  - Lokalnie testuj Playwrightem przy szerokości 1536 i 390 px.
- **WordPress:** motyw `rolmax-2027` (sekcja 3). Do testów: PHP 8.4 (8.5 daje ostrzeżenia w Elementorze), SSL Let's Encrypt, czysta instalacja WordPressa i Elementor.
- **Brak backendu.** Rezerwacje DEMO i ogłoszenia z „Używanych” zapisują się w `localStorage` (`rx_drives`, `rx_used`). W kodzie są przygotowane punkty podpięcia `window.rxSendDrive` i `window.rxSendListing`.

## 3. Co jest zrobione (pliki w repozytorium)
| Obszar | Pliki |
|---|---|
| Cała strona (SPA) | `docs/index.html` (kod i szablony), `docs/data.js` (kategorie i maszyny `window.RX`), `docs/assets/rolmax.css` |
| Dane NH na kartach maszyn | `docs/assets/specs/*.json` (54 pliki i `index.json`), źródło w `nh/specs/`. Zdjęcia NH są linkowane bezpośrednio z CDN NH |
| Media | `docs/assets/hero.mp4`, `hero.webm`, `poster.jpg`, `img/`, logotypy `logo-rolmax.png`, `nh-logo.svg` |
| Strony CNH Capital | moduł `cnhPage()` w `index.html`, grafiki `docs/assets/cnh/`, czcionki `docs/assets/fonts/montserrat-*` |
| Motyw WP (etap 1) | `wp-theme-2027/src/` i skrypt budujący `wp-theme-2027/build_wp.py` |
| Stary motyw WP | `wp-theme/rolmax-30/` jest **nieaktualny**, nie rozwijać go |
| Repo `papeiroo/rolmax-strona` | do usunięcia, nie brać pod uwagę |
| SEO / analiza | `seo/`, `scraper/`, `data/`, `README.md`, `NH-SYNC.md` |

**Motyw `rolmax-2027` (etap 1, szkielet):**
- `header.php` i `footer.php` są generowane przez `build_wp.py` z `docs/index.html`, więc źródłem prawdy pozostaje SPA.
- `js/app.js` to kod SPA. Ścieżki `assets/` są w nim przepisane na `RXT` (adres katalogu motywu), a dołączona jest warstwa WordPress z funkcjami `rxHydrate`, `rxRestoreHome` i `rxBoot`.
- Strona główna składa się z **13 widżetów Elementora „Rolmax · …”**:
  - pola i wartości domyślne opisuje `inc/sections.php`;
  - markup jest w `sections/*.php`;
  - klasy widżetów są w `inc/elementor-widget.php`.
- Po aktywacji motyw tworzy stronę „Strona główna Rolmax” z danymi Elementora i ustawia ją jako główną (`inc/setup.php`, panel Wygląd → Rolmax).
- Bez Elementora `front-page.php` wyświetla sekcje domyślne.
- W Customizerze (`inc/customizer.php`) ustawia się datę licznika, napis na przycisku w nagłówku oraz telefon i e-mail w stopce.
- Podstrony działają na razie przez `#` na stronie głównej, 1:1 z SPA.
- **Test:** lokalny WordPress (SQLite) z Elementorem. Strona główna wygląda identycznie jak SPA przy 1536 i 390 px, a zmiany ustawień widżetów dają poprawny HTML. **Samego edytora Elementora nie testowano w przeglądarce.**
- **Budowanie:** `python3 wp-theme-2027/build_wp.py` — ścieżki liczone względem repo (`docs/` → `wp-theme-2027/build/rolmax-2027` + gotowy `rolmax-2027.zip`). Folder `build/` jest w .gitignore.

**Motyw `rolmax-2027` (etap 2, maszyny — 25.11.2026):**
- Typ wpisu `maszyna` + taksonomia `kategoria_maszyn` (kokpit → Maszyny). Adresy 1:1 ze starą stroną: `/pl/maszyny`, `/pl/maszyny/{kategoria}`, `/pl/maszyny/{kategoria}/{model}` (`inc/machines.php`, filtr `rx_machines_base`).
- **Bezpośrednie odnośniki: ustaw `/%postname%` (bez końcowego `/`)** — stare adresy nie mają ukośnika na końcu.
- Import: przy aktywacji motywu automatycznie z `data/machines.json` (generowany z `docs/data.js`); ręcznie: Wygląd → Rolmax → „Importuj brakujące maszyny” albo `wp rolmax maszyny [--update]`.
- Karta, kategoria i oferta renderowane w PHP (`single-maszyna.php`, `taxonomy-kategoria_maszyn.php`, `archive-maszyna.php`, markup z `inc/machines-view.php`). Dane NH (modele, specyfikacje, broszury) są w HTML statycznie; `mountNhx()` zamienia je na interaktywne zakładki.
- `window.RX` w WordPressie budowany z bazy (pamięć `rx_rx_data`), więc mega‑menu i kafelki pokazują to, co jest w kokpicie. Linki `#maszyna-…`/`#oferta-…` z SPA są przy budowaniu zamieniane na `MU()`/`CU()` (prawdziwe adresy); stare linki z # przekierowują (`rxGo()`).
- SEO (`inc/seo.php`): tytuły, meta description, canonical, Open Graph, JSON-LD (Organization + 4× AutoDealer na stronie głównej i w ofercie, Product + BreadcrumbList na kartach). Gdy działa Yoast/Rank Math, tytuły/opisy/OG/okruszki zostawiamy wtyczce. Sitemapa WP (`/wp-sitemap.xml`) zawiera maszyny i kategorie.
- 301 dla modeli wycofanych przez NH: `rx_retired()` w `inc/machines.php` (działa bez wtyczki) + pliki w `seo/`.
- Test (lokalny WP 7.3 + SQLite, bez Elementora): wszystkie 64 stare adresy `/pl/maszyny/…` z `seo/url-map.csv` dają 200 albo 301, brak błędów PHP i JS, widok 1536/390 px jak w SPA.
- Uwaga: ostatnio wysłany użytkownikowi ZIP ma jeszcze cofniętą stopkę kompaktową. Przed wgraniem trzeba zbudować go od nowa.

## Etap 3 (14.12.2026, gałąź `etap3-tresci`): adresy i treści ze starej strony
- Strona główna pod `/pl`, `/` daje jedno 301 (`inc/home.php`). Linki `#…` zamieniane na prawdziwe adresy (`inc/linki.php`).
- Usługi, kontakt, O nas, Praca, aktualności (`rx_news`) i galerie (`rx_gal`) mają własne adresy 1:1 ze starą stroną (`inc/tresci.php`, parser w `inc/tresci-parser.php`). Migawka treści: `data/tresci.json`, importuje się przy włączeniu motywu.
- Widoki serwisu, części i kontaktu generuje z `docs/` skrypt `prerender.py` (do `src/widoki/`) – uruchomić po każdej zmianie tych widoków, przed `build_wp.py`.
- **Przed przełączeniem domeny (stara strona musi jeszcze działać):** Wygląd → „Rolmax: stara strona” → 1. pobierz aktualne treści, 2. pobierz zdjęcia i pliki (można przerwać i wznowić). WP-CLI: `wp rolmax tresci`, potem `wp rolmax zdjecia`. Po przełączeniu domeny starych plików nie da się już pobrać.
- Jedno źródło przekierowań: motyw obsługuje je sam; `seo/.htaccess` / `nginx-redirects.conf` to wariant na serwerze (te same cele).
- Sprawdzone lokalnie (WP + SQLite, bez Elementora): 1173 adresy z `url-map.csv` → 200 albo jedno 301. Nie sprawdzone: hosting, Elementor, PageSpeed, pełne pobranie zdjęć.
- Nadal pod `#`: blog, promocje, Używane, CNH, polityki. Formularze niczego nie wysyłają; brak GA4/Ads i zgód.

## 4. Co zostało do zrobienia (w kolejności)
1. ✅ **Pliki CNH z Google Drive** (01.12.2026): oryginalne slidery 3 stron, baner promocji, zdjęcia modułów, logo i ikony są w `assets/cnh/`. Strona 2 ma tabelę produktów („Kompleksowa oferta”), a strona 3 ma moduły portalu i przycisk w sekcji kontaktu. Przypis promocji: opłata wstępna 30%, tak jak na makiecie. Baner i przypis CNH wymienia okresowo (Poczta Dealerska) — trzeba wtedy podmienić `cnh-promocja.jpg` i tekst `.p3`.
2. **Dane doradcy CNH** od użytkownika: imię i nazwisko, stanowisko i zdjęcie, do wpisania w `CNH_DORADCA`.
3. **Motyw WP, etap 2:** ✅ maszyny (karta, kategorie, oferta) — patrz sekcja 3. Dalej: usługi, blog/aktualności (`/pl/aktualnosci/…`), kontakt, CNH i używane pod prawdziwymi adresami.
   - **SEO – treść:** ✅ 49 starszych modeli ma własne opisy Rolmax (30.11.2026) w `nh/opisy-rolmax.json`, z polem `own:1` w `data.js`. Parametry pochodzą 1:1 z danych NH (`docs/assets/specs`, stan 08.11). Kontrola: `python3 nh/check_opisy.py`, która sprawdza, czy każda liczba występuje w danych NH. 17 maszyn spoza katalogu NH PL (zielonkowe, pługi, uprawowe) ma opisy bez liczb, do potwierdzenia z działem sprzedaży.
   - Po zmianie opisów w istniejącym WordPressie: Wygląd → Rolmax → import z zaznaczonym „nadpisz” albo `wp rolmax maszyny --update`.
   - Po EIMA (10.11) sprawdzić na stronie NH: T7 HD, T7 LWB, T4 F/N/V (Auto Command) i porównać z `specs`.
   - Rozważyć nazwę kategorii „Ciągniki” zamiast „Traktory” (adres `/traktory` zostaje) — „ciągnik” to częstsze wyszukiwanie.
   - Nowości z EIMA (10.11.2026): T2S, odświeżone T7 LWB/T7 HD, T4 F/N/V Auto Command, ładowarki przegubowe (Norcar) — dodać, jeśli Rolmax je sprzedaje.
4. **Test na hostingu:** wgrać motyw na subdomenę testową, sprawdzić edytor Elementora (podgląd na żywo, przypinane sekcje przy przewijaniu, kategorie z animacją) i rozmiar ZIP-a (około 15 MB).
5. **Maszyny używane:** prawdziwe ogłoszenia Rolmax (model, rok, motogodziny, cena netto lub brutto, oddział, wyposażenie, zdjęcia) w miejsce 4 przykładowych. Usunąć przy tym `demo:true` i notkę „Przykład”.
6. **Backend** dla rezerwacji DEMO i ogłoszeń: moderacja, maile do doradcy z kopią do dyrektora, potem flota demo w czasie rzeczywistym. Opcje: A to mały backend lub pilot, B to kalendarze zasobów Google/M365, C to wtyczka WordPress. Decyzja należy do użytkownika.
7. **Kontakt:** zdjęcia i opisy doradców, ewentualnie także działów serwisu i części.
8. **Mapa DEMO:** potwierdzić przypisanie obszarów, które na razie obsługuje dyrektor sprzedaży (bialski, łukowski, rycki, Biała Podlaska), oraz miast Chełm i Zamość.
9. **Elementor Pro (jeśli zostanie kupiony):** nagłówek, stopka i szablon karty maszyny w Theme Builderze.

## 5. Otwarte pytania i rzeczy odrzucone

**Otwarte:**
- Czy „Używane” mają trafić do głównej wstążki albo mieć sekcję na stronie głównej? Na razie są pod „Więcej” i w stopce.
- Jaki system poczty i kalendarza ma Rolmax (Google, M365, inny), jaka jest lista maszyn demo i na placu oraz ile trwa przygotowanie maszyny do pokazu?
- Czy będzie Elementor Pro?
- Napis na wstążce to „Finansowanie”, choć wytyczne NH mówią o „Finansowaniu fabrycznym”. W stopce i na liście rozwijanej zostaje pełna nazwa. Jeśli NH zgłosi uwagę, trzeba przywrócić „Finansowanie fabryczne”.

**Odrzucone, nie wracać:**
- **Elementy promujące New Holland bez potrzeby** (np. przycisk „New Holland Top Service” w stopce): strona promuje Rolmax; NH tylko tam, gdzie wymagają tego wytyczne (CNH Capital) lub status dealera (01.12.2026).
- **Osobna karta „CR Revelation – Stage V”:** NH połączył ją z „Serią CR” → usunięta, 301 na `seria-cr` (25.11.2026).
- **Kompaktowa stopka.** Wersja „jak wstążka” i wersja z kolumnami zostały odrzucone i cofnięte. Zmieniać stopkę tylko na wyraźną prośbę i najpierw pokazać podgląd.
- **Przesunięcie logo Rolmax** do srebrnej kreski: cofnięte.
- **Szklany nagłówek w wariancie C**, pełna szerokość (podgląd `preview-navC`): użytkownik zrezygnował. Wybrany został styl A.
- **Ikony nad pozycjami wstążki, osobne przyciski „CZĘŚCI” i „Serwis” obok logo NH, zakładka SKLEP i zakładka Galeria w menu:** usunięte.
- **Przycisk „Jazda próbna” i „Zapytaj o cenę”:** zastąpione przyciskiem „Pokazy DEMO”.
- **Mapa wyłącznie z gminami:** zostaje podział na powiaty, gminy tylko dla powiatu lubelskiego, do tego wyszukiwarka miejscowości.
- **Ogłoszenie w zamian za pozytywną opinię:** odradzone ze względu na zasady Google i prawo konsumenckie. Można jedynie neutralnie prosić o opinię po transakcji.
- **Pobieranie plików z Google Drive przez przeglądarkę użytkownika:** użytkownik odmówił. Pliki ma dosyłać sam.
