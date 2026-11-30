"""Kontrola opisów Rolmax: każda liczba i nazwa modelu w opisie musi występować w danych New Holland (docs/assets/specs)."""
import json, re, sys
from pathlib import Path
R = Path(__file__).resolve().parent.parent
O = json.load(open(R / 'nh/opisy-rolmax.json', encoding='utf-8'))
bad = 0
def norm(s):  # 10.927 / 10 927 / 10927 → 10927 ; 8,7 zostaje
    s = s.replace(' ', ' ')
    return re.sub(r'(?<=\d)[ .](?=\d{3}\b)', '', s)
for slug, o in O.items():
    if slug.startswith('_'): continue
    if o.get('nh') is False:
        if o.get('nh') is False and re.search(r'\d', o['t']): print('!', slug, 'opis bez danych NH zawiera liczby'); bad += 1
        continue
    spec = norm(json.dumps(json.load(open(R / f'docs/assets/specs/{slug}.json', encoding='utf-8')), ensure_ascii=False))
    nums = {float(x.replace(',', '.')) for x in re.findall(r'\d+(?:[.,]\d+)?', spec)}
    for txt in (o['t'], o.get('pw', '')):
        for n in re.findall(r'\d+(?:[.,]\d+)?', norm(txt)):
            v = float(n.replace(',', '.'))
            if v < 10 and n.isdigit(): continue                       # liczebniki: 2 m, 5 lub 6
            ok = n in spec or n.replace(',', '.') in spec
            # przeliczenia jednostek: l→cm³, t→kg (×1000, zaokrąglenie), m→cm (×100)
            ok = ok or (',' in n and any(abs(v * 1000 - x) <= 60 or abs(v * 100 - x) < 0.5 for x in nums))
            if not ok:
                print(f'? {slug}: „{n}” nie występuje w danych NH'); bad += 1
print('OK' if not bad else f'{bad} do sprawdzenia'); sys.exit(1 if bad else 0)
