# Rolmax – strona na WordPressie

Motyw WordPress **rolmax-2027** – wierna (1:1) wersja podglądu https://papeiroo.github.io/rolmax/
z ofertą maszyn pod prawdziwymi adresami (`/pl/maszyny/{kategoria}/{model}`) i SEO.

## Podgląd działającej strony (WordPress w przeglądarce)

👉 **https://playground.wordpress.net/?blueprint-url=https://raw.githubusercontent.com/marketingrolmax/rolmax-strona/main/blueprint.json**

- Uruchamia prawdziwy WordPress w przeglądarce (WordPress Playground), instaluje motyw, importuje 73 maszyny i ustawia adresy.
- Pierwsze otwarcie trwa kilkanaście sekund. Zmiany wprowadzone w podglądzie nie są zapisywane – to tylko pokaz.
- Kokpit: `/wp-admin` (w podglądzie zalogowany automatycznie).

## Zawartość
- `rolmax-2027/` – motyw (gotowy do skopiowania do `wp-content/themes/`)
- `rolmax-2027.zip` – ten sam motyw do wgrania w WordPressie (Wygląd → Motywy → Dodaj → Wyślij motyw)
- `blueprint.json` – konfiguracja podglądu WordPress Playground

## Instalacja na hostingu
1. Wgraj `rolmax-2027.zip` i włącz motyw (maszyny zaimportują się same).
2. Ustawienia → Bezpośrednie odnośniki → Własna struktura: `/%postname%` (bez „/” na końcu – jak na starej stronie).
3. Przekierowania 301 ze starej strony: pliki w repo źródłowym `papeiroo/rolmax`, folder `seo/`.

Źródło motywu i skrypt budowania: `papeiroo/rolmax` → `wp-theme-2027/`.
