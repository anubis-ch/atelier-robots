# Range des traductions faites à la main, dans l'ordre de « node langues/manque.mjs en » : python langues/ajouter.py fichiers…  → langues/ajouts.txt
import subprocess, sys, re, os
D = os.path.dirname(os.path.abspath(__file__)); m = subprocess.run(['node', 'langues/manque.mjs', 'en'], capture_output=True, encoding='utf8', cwd=os.path.dirname(D)).stdout; F, k = {}, None
MEME = re.compile(r'^\w+\(\d?\)$|⏎|^NC IOREF|^`[^`]*`$|^`[^`]*` (→|`)|^`\w+`? `|^python `|^`ValueError')
for l in m.split('\n'):
    if l.startswith('## '): k = l[3:]; F[k] = []
    elif l: F[k].append(l)
O, N = [], {}
for f in sys.argv[1:]:
    k = None
    for l in open(f, encoding='utf8').read().split('\n'):
        if l.startswith('## '): k = l[3:]; N[k] = []
        elif l: N[k].append(l)
for k, T in N.items():
    L = [x for x in F.get(k, []) if not MEME.search(x)]
    if len(L) != len(T): print('COMPTE', k, len(L), len(T)); [print('  ', a[:60], '=>', b[:60]) for a, b in list(zip(L, T))[-3:]]; continue
    for a, b in zip(L, T):
        c = b.split('|'); n = lambda s: sorted(re.findall(r'\{\d\}|`[^`]*`|\d+', s.replace('°', '')))
        if len(c) != 4: print('COLONNES', k, len(c), b[:80]); continue
        for x in c:
            if n(x) != n(a): print('CHIFFRES', a[:70], '=>', x[:90])
        O.append('|'.join([a] + c))
open(os.path.join(D, 'ajouts.txt'), 'a', encoding='utf8', newline='\n').write(''.join(x + '\n' for x in O)); print(len(O), 'ajoutées')
