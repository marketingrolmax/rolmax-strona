# Instrukcje dla Claude'a – strona www Rolmax

Nowa strona rolmax.net.pl (dealer New Holland, 30 lat 1997–2027). Język: polski.
Stan prac i decyzje → `HANDOFF.md` (czytaj sekcje potrzebne do zadania, nie całość).
Ustalenia zapisuj też w bazie wiedzy: `rolmax-wiedza/zespol/patryk-marketing/watki/2026-11-25_strona-www.md`.

## Gdzie co jest
- `docs/` – podgląd statyczny (GitHub Pages: marketingrolmax.github.io/rolmax-strona). `index.html` (cały front + JS), `data.js` (oferta `window.RX` + `window.BLOG`), `assets/specs/*.json` (dane NH).
- `wp-theme-2027/` – AKTUALNY motyw WordPress: `src/` (PHP, `inc/machines.php`, `inc/seo.php`), `build_wp.py` buduje z `docs/` → `build/rolmax-2027.zip`.
- `rolmax-2027.zip` + `blueprint.json` (katalog główny) – podgląd WordPress Playground (link w README). Po zmianach motywu: zbuduj i skopiuj ZIP do katalogu głównego.
- `nh/` – dane New Holland; `nh/opisy-rolmax.json` – własne opisy maszyn; `nh/check_opisy.py` – kontrola liczb z danymi NH.
- `seo/` – mapa starych adresów i przekierowania 301.
- `wp-theme/rolmax-30/` – stary motyw, NIE rozwijać.

## Zasady
- Zmiany w treści/oferta: edytuj `docs/` (źródło), potem `python3 wp-theme-2027/build_wp.py` i skopiuj ZIP do katalogu głównego – podgląd SPA i WordPress mają być 1:1.
- Adresy maszyn bez zmian: `/pl/maszyny/{kategoria}/{model}` (bez „/” na końcu). Usunięty model → 301 w `rx_retired()` i w `seo/`.
- Parametry maszyn tylko z danych New Holland; po zmianie opisów uruchom `python3 nh/check_opisy.py`.
- Nie czytaj w całości dużych plików (`docs/index.html`, `data.js`, `assets/specs/`, `data/`) – szukaj grep-em potrzebnego fragmentu.
- Zero danych osobowych klientów w repo.
- Pracuj na `main` tylko po zgodzie Patryka; większe zmiany na osobnej gałęzi.
