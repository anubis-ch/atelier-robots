// Les exercices où le programme Python fait bouger un robot. D : départ, A : drapeau, # : mur, * : étoile à ramasser.
// Un même programme doit réussir tous les terrains de l'exercice.
const py = (s, ...v) => String.raw(s, ...v).replace(/^\n/, '').replace(/\s+$/, '');
export const ORDRES = [['avancer()', 'avance d’une case'], ['avancer(3)', 'avance de trois cases'], ['gauche()', 'tourne à gauche'], ['droite()', 'tourne à droite'], ['mur()', 'vrai s’il y a un mur devant'], ['distance()', 'nombre de cases libres devant'], ['etoile()', 'vrai s’il est sur une étoile'], ['ramasser()', 'ramasse l’étoile'], ['arrive()', 'vrai s’il est au drapeau']];
export const ROBOT_EXOS = [
  { id: 'r-avance', ch: 3, nom: 'Le robot démarre', but: 'Conduis le robot jusqu’au drapeau.', terrains: [['.....', 'D..A.', '.....']], depart: py`
from robot import *

avancer()
`, sol: py`
from robot import *

avancer()
avancer()
avancer()
`, indice: 'Une ligne `avancer()` fait une case. Compte les cases jusqu’au drapeau.' },
  { id: 'r-virage', ch: 3, nom: 'Le virage', but: 'Le robot tourne sur place, puis repart. Fais-lui prendre le virage.', terrains: [['D..##', '##.##', '##..A']], depart: py`
from robot import *

avancer(2)
droite()
`, sol: py`
from robot import *

avancer(2)
droite()
avancer(2)
gauche()
avancer(2)
`, indice: 'Mets-toi à la place du robot : quand il descend, sa gauche est du côté droit de l’écran.' },
  { id: 'r-escalier', ch: 8, nom: 'L’escalier', but: 'Quatre marches pareilles. Écris une seule marche, dans une boucle `for`.', terrains: [['D.###', '#..##', '##..#', '###..', '####A']], tests: [['"for " in code', 'Le robot arrive, mais sans boucle. Range une marche dans `for i in range(4):`']], depart: py`
from robot import *

avancer()
droite()
avancer()
gauche()
`, sol: py`
from robot import *

for i in range(4):
    avancer()
    droite()
    avancer()
    gauche()
`, indice: 'Les quatre lignes de la marche se décalent toutes sous le `for`.' },
  { id: 'r-couloir', ch: 8, nom: 'Le couloir inconnu', but: 'La longueur du couloir change. Avance tant que le robot n’est pas arrivé : les trois terrains doivent réussir.', terrains: [['D..A'], ['D.....A'], ['DA']], depart: py`
from robot import *

avancer(3)
`, sol: py`
from robot import *

while not arrive():
    avancer()
`, indice: '`while not arrive():` se lit « tant qu’il n’est pas arrivé ».' },
  { id: 'r-etoiles', ch: 7, nom: 'La récolte', but: 'Ramasse toutes les étoiles du chemin. Leur place change d’un terrain à l’autre.', terrains: [['D.*.*A'], ['D*..*.*A'], ['D..**A']], depart: py`
from robot import *

while not arrive():
    avancer()
    ramasser()
`, sol: py`
from robot import *

while not arrive():
    avancer()
    if etoile():
        ramasser()
`, indice: 'Avant de ramasser, il faut vérifier : `if etoile():`' },
  { id: 'r-repare', ch: 10, repare: 1, nom: 'Répare : le robot fonce dans le mur', but: 'Il doit s’arrêter juste avant le mur, puis descendre au drapeau. Trouve l’erreur.', terrains: [['D...#', '###.#', '###A#'], ['D.#..', '#.#..', '#A#..']], depart: py`
from robot import *

while mur():
    avancer()
droite()
avancer(2)
`, sol: py`
from robot import *

while not mur():
    avancer()
droite()
avancer(2)
`, indice: 'Lis la condition à voix haute : « tant qu’il y a un mur, avance ». Est-ce bien ce qu’on veut ?' },
  { id: 'r-fonction', ch: 9, nom: 'Un ordre de plus', but: 'Le robot ne sait pas faire demi-tour. Apprends-le-lui avec une fonction `demi_tour()`, puis va chercher l’étoile derrière lui et reviens.', terrains: [['*..D..A']], tests: [['callable(globals().get("demi_tour"))', 'Il manque la fonction : `def demi_tour():`'], ['code.count("demi_tour()") >= 3', 'Utilise ta fonction deux fois : pour partir, et pour revenir.']], depart: py`
from robot import *

def demi_tour():
    droite()

demi_tour()
`, sol: py`
from robot import *

def demi_tour():
    droite()
    droite()

demi_tour()
avancer(3)
ramasser()
demi_tour()
avancer(6)
`, indice: 'Un demi-tour, c’est deux quarts de tour.' },
  { id: 'r-distance', ch: 7, nom: 'Le capteur de distance', but: 'Au bout du couloir, il faut choisir : à gauche ou à droite, du côté où la voie est libre.', terrains: [['####A', '####.', 'D....', '#####'], ['#####', 'D....', '####.', '####A'], ['##A##', '##.##', 'D..##', '#####']], depart: py`
from robot import *

avancer(distance())
gauche()
avancer(distance())
`, sol: py`
from robot import *

avancer(distance())
gauche()
if mur():
    droite()
    droite()
avancer(distance())
`, indice: 'Tourne à gauche et regarde : `if mur():` Si c’est bouché, combien de quarts de tour faut-il pour être de l’autre côté ?' },
  { id: 'r-labyrinthe', ch: 13, nom: 'Le labyrinthe', but: 'Un seul programme pour trois labyrinthes. Le secret : garder toujours la main droite sur le mur.', terrains: [['D..##', '##.##', '#...#', '#.#.#', '#.#.A'], ['D.#..', '#.#.#', '#...#', '#.###', '#...A'], ['###A', '##..', 'D..#', '##.#', '##.#']], depart: py`
from robot import *

while not arrive():
    if mur():
        gauche()
    else:
        avancer()
`, sol: py`
from robot import *

while not arrive():
    droite()
    while mur():
        gauche()
    avancer()
`, indice: 'À chaque case : tourne à droite. Tant qu’il y a un mur devant, tourne à gauche. Puis avance.' },
];
