# Exécute le programme de l'élève, note chaque étape, puis passe les contrôles de l'exercice.
import sys, io, json, builtins, traceback, random, time, os, shutil, types, logging, pydoc
DOSSIER, NOM = '/home/eleve', 'programme.py'
class _Entree(BaseException): pass
class _Trop(BaseException): pass
class _Fini(BaseException): pass
_vrai_input = builtins.input
def _aide(x): print(pydoc.render_doc(x, renderer=pydoc.plaintext))
class _Sortie(io.StringIO):
    def write(self, s):
        if self.tell() > 30000: raise _Trop()
        return super().write(s)
def _valeur(v, prof=0):
    t = type(v).__name__
    def court(x): 
        try: r = repr(x)
        except Exception: r = '…'
        return r if len(r) < 61 else r[:58] + '…'
    if isinstance(v, (types.FunctionType, types.BuiltinFunctionType, type)): return ['fn', getattr(v, '__name__', '?')]
    if isinstance(v, (list, tuple)): return [t, [court(x) for x in v[:14]], len(v)]
    if isinstance(v, dict): return [t, [[court(a), court(b)] for a, b in list(v.items())[:10]], len(v)]
    if isinstance(v, (set, frozenset)): return ['set', sorted(court(x) for x in v)[:14], len(v)]
    return [t, court(v)]
def _variables(d): return {k: _valeur(v) for k, v in list(d.items()) if not k.startswith('_') and not isinstance(v, types.ModuleType) and getattr(v, '__module__', '') != 'robot'}
def _range(fichiers):
    os.chdir('/'); shutil.rmtree(DOSSIER, ignore_errors=True); os.makedirs(DOSSIER); os.chdir(DOSSIER)
    if DOSSIER not in sys.path: sys.path.insert(0, DOSSIER)
    for n in [n for n, m in list(sys.modules.items()) if str(getattr(m, '__file__', '') or '').startswith(DOSSIER)]: del sys.modules[n]
    for n, t in (fichiers or {}).items():
        os.makedirs(os.path.dirname(n) or '.', exist_ok=True)
        with open(n, 'w', encoding='utf-8') as f: f.write(t)
def _execute(code, entrees, graine, trace=False):
    reste, sortie, pas, r = list(entrees), _Sortie(), [], {}
    def lit(invite=''):
        sortie.write(str(invite))
        if not reste: raise _Entree(str(invite))
        x = str(reste.pop(0)); sortie.write(x + '\n'); return x
    def suit(f, ev, arg):
        if f.f_code.co_filename != NOM: return None
        if ev in ('line', 'return', 'call') and not (ev == 'call' and f.f_code.co_name == '<module>'):
            if len(pas) >= 700: raise _Fini()
            pile, x = [], f
            while x and x.f_code.co_filename == NOM: pile.append([x.f_code.co_name, _variables(x.f_locals)]); x = x.f_back
            pas.append({'l': f.f_lineno, 'e': ev, 'p': pile[::-1], 's': sortie.tell(), 'r': _valeur(arg) if ev == 'return' and f.f_code.co_name != '<module>' else None})
        return suit
    mod = types.ModuleType('__main__'); g = mod.__dict__; g.update({'__file__': DOSSIER + '/' + NOM, '__builtins__': builtins}); ancien = sys.modules.get('__main__'); sys.modules['__main__'] = mod; builtins.help = _aide; logging.getLogger().handlers.clear(); sys.argv = [NOM]; random.seed(graine); builtins.input = lit; dort = time.sleep; time.sleep = lambda s: None
    so, se = sys.stdout, sys.stderr; sys.stdout = sys.stderr = sortie
    try:
        c = compile(code, NOM, 'exec')
        if trace: sys.settrace(suit)
        try: exec(c, g)
        finally: sys.settrace(None)
    except _Entree as e: r['attend'] = str(e)
    except _Trop: r['trop'] = True
    except _Fini: r['coupe'] = True
    except SystemExit as e:
        if e.code not in (None, 0) and not isinstance(e.code, bool): sortie.write(str(e.code))
    except BaseException as e:
        tb = [x for x in traceback.extract_tb(e.__traceback__) if x.filename == NOM]; syn = isinstance(e, SyntaxError) and e.filename == NOM
        l = e.lineno if syn else tb[-1].lineno if tb else None; m = str(e.msg if syn else e)
        texte = ''.join(traceback.format_exception_only(e)).strip(); derniere = texte.split('\n')[-1]
        src = code.split('\n'); t = ['Traceback (most recent call last):'] if not syn else []
        t += [f'  File "{NOM}", line {x.lineno}, in {x.name}\n    {src[x.lineno - 1].strip() if x.lineno and x.lineno <= len(src) else ""}' for x in tb] if not syn else []
        r['erreur'] = {'type': type(e).__name__, 'message': m, 'suggestion': derniere[len(type(e).__name__) + 2 + len(m):] if not syn else '', 'ligne': l, 'col': e.offset if syn else None, 'trace': '\n'.join(t + [texte]), 'fonctions': [x.name for x in tb]}
    finally:
        sys.stdout, sys.stderr = so, se; builtins.input = _vrai_input; time.sleep = dort; sys.modules['__main__'] = ancien
    r['sortie'] = sortie.getvalue(); r['restant'] = len(reste)
    if trace: r['pas'] = pas
    rob = sys.modules.get('robot')
    if hasattr(rob, '_bilan'): r['robot'] = rob._bilan()
    return r, g
def lance(j):
    d = json.loads(j); _range(d.get('fichiers')); code = d['code'].replace('\r\n', '\n').replace('\u00a0', ' ')
    if d.get('prepare'): _execute(d['prepare'], [], 1)
    r, g = _execute(code, d.get('entrees') or [], d.get('graine', 1), d.get('trace'))
    if d.get('tests') and not r.get('erreur') and 'attend' not in r and not r.get('trop'):
        def relance(*e): x, _ = _execute(code, [str(i) for i in e], 1); return x['sortie'] + ('\nERREUR ' + x['erreur']['type'] if x.get('erreur') else '')
        def leve(erreur, f, *a):
            try: f(*a)
            except erreur: return True
            return False
        env = dict(g); env.update(sortie=r['sortie'], lignes=[x.strip() for x in r['sortie'].split('\n') if x.strip()], relance=relance, leve=leve, code=code, os=os); r['test'] = -1
        for i, t in enumerate(d['tests']):
            try:
                v = io.StringIO(); so, sys.stdout = sys.stdout, v
                try: ok = eval(t, env)
                finally: sys.stdout = so
            except BaseException as e: ok = False; r['teste'] = [type(e).__name__, str(e)]
            if not ok: r['test'] = i; break
    return json.dumps(r, default=str)
