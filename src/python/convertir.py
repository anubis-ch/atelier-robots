# Transforme le document Word du guide Python en données pour le site : python -I python-guide.py chemin.docx
import zipfile, re, sys, json, io
from xml.etree import ElementTree as T
W = '{http://schemas.openxmlformats.org/wordprocessingml/2006/main}'
z = zipfile.ZipFile(sys.argv[1]); corps = T.fromstring(z.read('word/document.xml')).find(W + 'body')
def txt(p): return ''.join((n.text or '') if n.tag == W + 't' else '\t' if n.tag == W + 'tab' and not n.get(W + 'val') else '\n' if n.tag == W + 'br' else '' for n in p.iter())
def police(r): f = r.find(f'{W}rPr/{W}rFonts'); return (f.get(W + 'ascii') or '') if f is not None else ''
def riche(p): # le code dans une phrase est mis entre accents graves
    o = []
    for r in p.iter(W + 'r'):
        t = txt(r)
        if t: o.append((t, 'Consolas' in police(r) or 'Mono' in police(r) or 'Courier' in police(r)))
    s = ''.join(('\x01' + t + '\x01') if m and t.strip() else t for t, m in o).replace('\x01\x01', ''); return s.replace('\x01', '`')
def style(p): s = p.find(f'{W}pPr/{W}pStyle'); return s.get(W + 'val') if s is not None else ''
PRENOM, AGE = (sys.argv[3:5] + ['', ''])[:2] # en option : le prénom et l'âge à remplacer
AGE = AGE or '(?!)'
def anonyme(s): # le site est public : pas de prénom ni d'âge réels dans les exemples
    if 'ZIP qui acco' in s: s = 'Copiez chaque fichier avec le bouton Copier, puis enregistrez-le sous le nom indiqué.'
    if PRENOM: s = s.replace(PRENOM, 'Alice').replace(PRENOM.lower(), 'alice')
    return re.sub(r'(age\s*==?\s*"?|tapez |tape |if age == |if age = )' + AGE + r'\b', lambda m: m[1] + '14', s)
def fenetre(t): # une fenêtre de code
    l = [[c for c in r.findall(W + 'tc')] for r in t.findall(W + 'tr')]; ps = [txt(p) for r in l for c in r for p in c.iter(W + 'p')]
    if not ps or '●' not in ps[0] and not (len(ps) > 1 and '●' in ps[1]): return None
    i = next(i for i, p in enumerate(ps) if '●' in p); k = ps[i].replace('●', '').strip(); code = '\n'.join(ps[i + 1:]).replace('\xa0', ' ').strip('\n')
    return ['code', 'py' if k.startswith('Python') and 'script' in k else 'repl' if k.startswith('Python') else 'sortie' if k.startswith('Console') else 'ps' if k.startswith('Power') else k.split()[0].lower(), anonyme('\n'.join(x.rstrip() for x in code.split('\n')))]
def bloc(e):
    if e.tag == W + 'p':
        t = anonyme(riche(e)).strip(); s = style(e)
        if not t or t.startswith(('NIVEAU', 'Exemple pratique', 'CHAPITRE ')): return None
        if s in ('Heading3', 'Heading4'): return [s[-1] == '3' and 'h3' or 'h4', re.sub(r'^\d+\.\d+\.\s*', '', t)]
        if s == 'ListParagraph': return ['li', t]
        m = re.match(r'^(\d+)\.\s+(.*)$', t, re.S)
        if m: return ['num', m[2]]
        return ['p', t]
    if e.tag != W + 'tbl': return None
    f = fenetre(e)
    if f: return f
    R = [r.findall(W + 'tc') for r in e.findall(W + 'tr')]
    if len(R) == 1 and len(R[0]) == 2 and not txt(R[0][0]).strip():
        d = [b for b in (bloc(x) for x in R[0][1]) if b]
        if d and d[0][0] == 'p' and d[0][1] == d[0][1].upper(): return ['boite', d[0][1], d[1:]]
    if len(R) == 1 and len(R[0]) == 1: return ['boite', '', [b for b in (bloc(x) for x in R[0][0]) if b]]
    return ['table', [['\n'.join(anonyme(riche(p)).rstrip() for p in c.iter(W + 'p')).strip('\n') for c in r] for r in R]]
ch, cur, partie = [], None, ''
for e in corps:
    if e.tag == W + 'p' and style(e) == 'Heading2': cur = {'t': txt(e).strip(), 'b': [], 'n': 1}; ch.append(cur); continue
    if e.tag == W + 'p' and cur:
        m = re.search(r'NIVEAU\s*([●○]+)?.*?(Débutant|Intermédiaire|Avancé)?\s+(\d+) min', txt(e)) if 'NIVEAU' in txt(e) else None
        if m: cur['niveau'], cur['min'] = m[2], int(m[3]); continue
    b = bloc(e)
    if b and cur: cur['b'].append(b)

# ---------- mise en forme pour le site ----------
K = {'DANS CE CHAPITRE': 'but', 'PARCOURS': 'parcours', 'ASTUCE DU CHAT': 'chat', 'ATTENTION': 'gare', 'BON À SAVOIR': 'savoir', 'POUR ALLER PLUS LOIN': 'loin', 'AVEC L’IA': 'ia', 'DOCUMENTATION OFFICIELLE': 'doc', 'L’ESSENTIEL': 'retenir', 'EXERCICE': 'exo', 'CORRIGÉ': 'corrige', 'TESTEZ-VOUS': 'quiz', '': 'note'}
PART = [('Les bases de Python', 1, 15), ('Construire un vrai projet', 16, 24), ('Jusqu’au logiciel Windows', 25, 30), ('Ateliers', 31, 36), ('Projet final : un tableau de bord', 37, 39), ('Code complet et aide-mémoire', 40, 41)]
titres = [c['t'] for c in ch]; rep, k = {}, None
for b in ch[titres.index('Réponses des quiz')]['b']:
    if b[0] == 'h3': m = re.match(r'Chapitre (\d+)', b[1]); k = int(m[1]) if m else None; rep[k] = []
    elif b[0] == 'num' and k: rep[k].append(b[1])
glos, g = [], None
for b in ch[titres.index('Glossaire technique')]['b']:
    if b[0] == 'h4': continue
    m = re.match(r'^(.+?)\s{2,}(Ch\. .+)$', b[1])
    if m: g = [m[1].strip('` '), [int(x) for x in re.findall(r'\d+', m[2])], '']; glos.append(g)
    elif g: g[2] += (' ' if g[2] else '') + b[1]
out = []; premier = titres.index('Pourquoi apprendre Python ?')
for n in range(1, 42):
    c = ch[premier + n - 1]; L, i = [], 0
    for b in c['b']:
        if b[0] == 'boite':
            k = K.get(b[1], 'note'); d = b[2]
            if k == 'quiz': r = rep.get(n, []); q = [x[1] for x in d if x[0] in ('num', 'p')]; assert len(q) == len(r), (n, len(q), len(r)); L.append(['quiz', [list(x) for x in zip(q, r)]]); continue
            if k == 'corrige' and L[-1][0] == 'exo': L[-1].append(d); continue
            if k == 'exo': L.append(['exo', d]); continue
            if k == 'note' and any(x[0] == 'p' and x[1].startswith(('PARTIE', 'ATELIERS', 'PROJET FINAL', 'ANNEXES', 'POUR FINIR')) for x in d): continue
            L.append([k, d]); continue
        if b[0] == 'p' and re.match(r'^(PARTIE|ATELIERS|PROJET FINAL|ANNEXES|POUR FINIR)\b', b[1]) and b[1] == b[1].upper(): continue
        if b[0] == 'p' and b[1] == 'Les fonctions appelées par Enregistrer': continue
        L.append(b)
    out.append({'n': n, 't': c['t'], 'niveau': c.get('niveau'), 'min': c.get('min'), 'b': L})
json.dump({'parties': PART, 'chapitres': out, 'glossaire': glos}, open(sys.argv[2], 'w', encoding='utf8', newline='\n'), ensure_ascii=False, separators=(',', ':'))
print(len(out), 'chapitres', len(glos), 'mots', sum(1 for c in out for b in c['b'] if b[0] == 'exo'), 'exercices', sum(len(b[1]) for c in out for b in c['b'] if b[0] == 'quiz'), 'questions'); print([b[0] for c in out for b in c['b'] if b[0] == 'corrige'], [(c['n'], b[1][:2]) for c in out for b in c['b'] if b[0] == 'note'][:6])
