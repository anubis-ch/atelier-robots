# Traduit les phrases manquantes avec un modèle local (LM Studio, port 1234), puis contrôle chaque réponse.
# python langues/traduire.py unites.json en,es,it,de [minutes] [taille des lots]     (unites.json : liste de [fichier, phrase])
import json, sys, re, time, urllib.request as U, os
from concurrent.futures import ThreadPoolExecutor
ICI = os.path.dirname(os.path.abspath(__file__)); L = {'en': 'English', 'es': 'Spanish (Spain)', 'it': 'Italian', 'de': 'standard High German (Hochdeutsch, never dialect; spelling with ss, never ß)'}
G = json.load(open(os.path.join(ICI, 'glossaire.json'), encoding='utf8')); MODELE = 'qwen3.8-9b-distill'
unites = json.load(open(sys.argv[1], encoding='utf8')); fin = time.time() + 60 * float(sys.argv[3] if len(sys.argv) > 3 else 600)
signes = lambda s: (sorted(re.findall(r'\{\d+\}', s)), sorted(re.findall(r'</?[a-zA-Z][^>]*>', s)), sorted(re.findall(r'`[^`]*`', s)))
FR = re.compile(r"\b(les|une|est|avec|pour|dans|vous|cette|sont|être|qui|chaque|votre|tu|ton)\b", re.I)
def defaut(f, t, l):
    if not isinstance(t, str) or not t.strip(): return 'vide'
    if signes(f) != signes(t): return 'signes'
    if len(f) > 25 and not .42 < len(t) / len(f) < 2.4: return 'longueur'
    if len(FR.findall(t)) >= (3 if l in ('es', 'it') else 2) and len(f) > 20: return 'français'
    if t.strip() == f.strip() and (len(f) > 30 or (l != 'en' and ANGLAIS.get(f, f) != f)): return 'identique'
ANGLAIS = json.load(open(os.path.join(ICI, 'en.json'), encoding='utf8')) if os.path.exists(os.path.join(ICI, 'en.json')) else {}
GUIDE = {t for f, t in unites if f == 'guide'}; TAILLE = int(sys.argv[4]) if len(sys.argv) > 4 else 22  # petits lots pour une reprise
def demande(l, lot, note=''):
    j = ' '.join(lot).lower(); g = [f'{k} = {v[l]}' for k, v in G.items() if re.search(r'(?<!\w)' + re.escape(k.lower()), j)]
    s = (f'You are a professional translator. Translate the French texts of a website that teaches electronics, robotics and Python to children and beginners into natural, correct, simple {L[l]}. '
      '' + ('Address the reader formally with "Sie". ' if l == 'de' and lot[0] in GUIDE else 'Always address the reader informally (es: tú, it: tu, de: du), even when the French says "vous". ') + 'Keep exactly: placeholders like {0}, HTML tags, anything between `backticks`, code, Python keywords, file names, units, and the robot names Luma, Bouille, Roulo, Pince, Quatro, Pousse, Filou, Plume, Lueur, Vigie, Mirette, Bipo, Poigne, Dandy, Tisse. '
      + ('Use a decimal point. ' if l == 'en' else '') + ('Use « » quotation marks. ' if l == 'de' else 'Use natural quotation marks. ') + 'Never add explanations. Short labels stay short. ' + (f'Glossary: {"; ".join(g)}. ' if g else '') + note + 'Reply with only a JSON object with the same keys.')
    b = {'model': MODELE, 'temperature': 0.1 if not note else .4, 'reasoning_effort': 'none', 'max_tokens': 3500, 'messages': [{'role': 'system', 'content': s}, {'role': 'user', 'content': json.dumps({str(i): t for i, t in enumerate(lot)}, ensure_ascii=False)}]}
    try:
        r = json.load(U.urlopen(U.Request('http://localhost:1234/v1/chat/completions', json.dumps(b).encode(), {'Content-Type': 'application/json'}), timeout=240))['choices'][0]['message']['content']
        r = json.loads(r[r.index('{'):r.rindex('}') + 1]); return [r.get(str(i)) for i in range(len(lot))]
    except Exception: return [None] * len(lot)
for l in sys.argv[2].split(','):
    p = os.path.join(ICI, l + '.json'); D = json.load(open(p, encoding='utf8')) if os.path.exists(p) else {}; reste = [f for _, f in unites if f not in D]; ecrit = lambda: json.dump(D, open(p, 'w', encoding='utf8', newline='\n'), ensure_ascii=False, indent=0)
    for f in reste[:]:
        if re.fullmatch(r'\d+,\d+\s?\w+', f): D[f] = f.replace(',', '.') if l == 'en' else f; reste.remove(f)
    lots, c = [], []
    for f in reste:
        if c and (sum(map(len, c)) + len(f) > 1500 or len(c) >= TAILLE or (f in GUIDE) != (c[0] in GUIDE)): lots.append(c); c = []
        c.append(f)
    if c: lots.append(c)
    t0 = time.time(); rates = []
    def fait(lot):
        if time.time() > fin: return
        for f, t in zip(lot, demande(l, lot)):
            for essai in range(3):
                d = defaut(f, t, l)
                if not d: break
                t = demande(l, [f], 'Be careful: keep every placeholder, tag and `code` span exactly once. ')[0]
            if defaut(f, t, l): rates.append(f)
            else: D[f] = t.strip()
    with ThreadPoolExecutor(4) as x:
        for i, _ in enumerate(x.map(fait, lots)):
            if i % 8 == 7: ecrit(); print(l, i + 1, '/', len(lots), int(time.time() - t0), 's', len(rates), 'à revoir', flush=True)
    ecrit(); print('FINI', l, len(D), 'manquent', len([1 for _, f in unites if f not in D]), int(time.time() - t0), 's', flush=True)
