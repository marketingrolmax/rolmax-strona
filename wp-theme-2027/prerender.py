#!/usr/bin/env python3
"""Zapisuje widoki serwis / części / kontakt z projektu (docs/) do src/widoki/*.html,
żeby WordPress wstawiał je w HTML po stronie serwera. Uruchom po zmianie tych stron: python3 wp-theme-2027/prerender.py"""
import http.server, threading, functools
from pathlib import Path
from playwright.sync_api import sync_playwright
HERE = Path(__file__).resolve().parent
h = functools.partial(http.server.SimpleHTTPRequestHandler, directory=str(HERE.parent / 'docs'))
h.log_message = lambda *a: None
srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), h)
threading.Thread(target=srv.serve_forever, daemon=True).start()
out = HERE / 'src' / 'widoki'; out.mkdir(exist_ok=True)
with sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_page()
    pg.route('**/*', lambda r: r.continue_() if r.request.url.startswith('http://127.0.0.1') else r.abort())
    pg.goto('http://127.0.0.1:%d/index.html' % srv.server_port, wait_until='domcontentloaded')
    for name, fn in (('serwis', 'serwisPage()'), ('czesci', 'czesciPage()'), ('kontakt', 'contactPage()')):
        (out / (name + '.html')).write_text(pg.evaluate(fn), encoding='utf-8'); print('widok', name)
    b.close()
srv.shutdown()
