# Le module « robot » : l'élève écrit from robot import *, et son programme déplace le robot dessiné dans la page.
import json as _json
__all__ = ['avancer', 'gauche', 'droite', 'mur', 'etoile', 'ramasser', 'arrive', 'distance']
class ChocMur(Exception): pass
class SansEtoile(Exception): pass
class BatterieVide(Exception): pass
with open('terrain.json', encoding='utf-8') as _f: _g = [list(l) for l in _json.load(_f)]
_x, _y = next((i, j) for j, l in enumerate(_g) for i, c in enumerate(l) if c == 'D')
_d, _pas = 1, []
_DIRS = ((0, -1), (1, 0), (0, 1), (-1, 0))
def _note(quoi=''):
    _pas.append([_x, _y, _d, quoi])
    if len(_pas) > 400: raise BatterieVide('batterie')
def _case(n):
    x, y = _x + _DIRS[_d][0] * n, _y + _DIRS[_d][1] * n
    return _g[y][x] if 0 <= y < len(_g) and 0 <= x < len(_g[0]) else '#'
def _bilan(): return {'pas': _pas, 'arrive': _g[_y][_x] == 'A', 'reste': sum(l.count('*') for l in _g)}
def avancer(cases=1):
    global _x, _y
    for _ in range(int(cases)):
        if _case(1) == '#': _pas.append([_x, _y, _d, 'choc']); raise ChocMur('mur')
        _x += _DIRS[_d][0]; _y += _DIRS[_d][1]; _note()
def gauche():
    global _d
    _d = (_d + 3) % 4; _note()
def droite():
    global _d
    _d = (_d + 1) % 4; _note()
def mur(): return _case(1) == '#'
def distance():
    n = 0
    while _case(n + 1) != '#': n += 1
    return n
def etoile(): return _g[_y][_x] == '*'
def ramasser():
    if not etoile(): raise SansEtoile('rien ici')
    _g[_y][_x] = '.'; _note('etoile')
def arrive(): return _g[_y][_x] == 'A'
