# Cherche les traductions douteuses : décalées, restées en français, nombres perdus, tutoiement mélangé.
# python langues/verifier.py unites.json en,de [--modele] [--retirer]     --modele : le modèle local relit aussi chaque paire ; --retirer : les enlève pour que traduire.py les refasse
import json, sys, re, collections, difflib, os, urllib.request as W
from concurrent.futures import ThreadPoolExecutor
sys.stdout.reconfigure(encoding='utf8'); ici = os.path.dirname(os.path.abspath(__file__)); lire = lambda p: json.load(open(p, encoding='utf8'))
U = lire(sys.argv[1]); C = lire(f'{ici}/corrections.json'); EN = lire(f'{ici}/en.json'); NOM = {'en': 'English', 'de': 'German', 'es': 'Spanish', 'it': 'Italian'}
nu = lambda t: re.sub(r'`[^`]*`|\{\d+\}|<[^>]+>', ' ', t); mots = lambda t: re.findall(r'[a-zà-ÿœß]+', nu(t).lower())
FR = set('le les est une dans avec pour sur pas qui que au aux ton cette et ou où à il'.split()); decimales = lambda t: sorted(re.findall(r'\d+[.,]\d+', nu(t).replace('.', ',')))
def juge(l, lot):
    s = f'Each line has a French text and its supposed {NOM[l]} translation. Find the lines whose translation clearly belongs to another text, has the opposite meaning, or is still in French. Ignore style and small differences. Reply with only a JSON array of line numbers, [] if none.'
    b = {'model': 'qwen3.8-9b-distill', 'temperature': 0, 'reasoning_effort': 'none', 'max_tokens': 200, 'messages': [{'role': 'system', 'content': s}, {'role': 'user', 'content': '\n'.join(f'{i}. {f[:220]!r} => {v[:220]!r}' for i, (f, v) in enumerate(lot))}]}
    try:
        r = json.load(W.urlopen(W.Request('http://localhost:1234/v1/chat/completions', json.dumps(b).encode(), {'Content-Type': 'application/json'}), timeout=240))['choices'][0]['message']['content']
        return [lot[i][0] for i in json.loads(re.search(r'\[[\d,\s]*\]', r)[0]) if i < len(lot)]
    except Exception: return []
for l in sys.argv[2].split(','):
    d = lire(f'{ici}/{l}.json'); inv = collections.defaultdict(list); vu, mal = set(), {}
    for f, t in U:
        if t in vu or t in C[l]: continue
        vu.add(t)
        if t not in d: continue
        v = d[t]; a, b = len(nu(t)), len(nu(v)); m = mots(v); inv[v.strip(' .!').lower()].append(t); guide = f == 'guide'
        if t.strip() == v.strip():
            if l != 'en' and EN.get(t, t) != t: mal[t] = 'IDENTIQUE'
        elif len(m) > 2 and sum(x in FR for x in m) / len(m) > (.3 if l in ('en', 'de') else .5): mal[t] = 'FRANCAIS'
        elif a > 25 and not .45 < b / a < 2.1: mal[t] = 'LONGUEUR'
        elif decimales(t) != decimales(v): mal[t] = 'NOMBRES'
        elif l == 'de' and (re.search(r'\b(du|dein\w*|dich|dir)\b', v) if guide else re.search(r'\w+n Sie\b|\bIhnen\b|, (dass|wenn|ob) Sie\b', v)): mal[t] = 'TU/VOUS'
    for v, ts in inv.items():
        if len(ts) > 1 and any(difflib.SequenceMatcher(None, ts[0].lower(), x.lower()).ratio() < .5 and min(len(ts[0]), len(x)) > 14 for x in ts[1:]): mal.update({t: 'DOUBLE' for t in ts})
    if '--modele' in sys.argv:
        p = [(t, d[t]) for t in vu if t in d and t not in mal and len(mots(t)) > 1 and d[t] != t]; lots = [p[i:i + 20] for i in range(0, len(p), 20)]
        with ThreadPoolExecutor(4) as x:
            for r in x.map(lambda q: juge(l, q), lots): mal.update({t: 'SENS' for t in r})
    for t, pb in mal.items(): print(l, pb, '|', t[:160], '=>', d[t][:160])
    print(l, len(mal), 'douteuses :', dict(collections.Counter(mal.values())), flush=True)
    if '--retirer' in sys.argv:
        for t in mal: del d[t]
        json.dump(d, open(f'{ici}/{l}.json', 'w', encoding='utf8', newline='\n'), ensure_ascii=False, indent=0)
