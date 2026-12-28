// Les exercices corrigés. tests : [expression Python qui doit être vraie, explication si elle est fausse].
// Dans les tests : sortie (tout ce qui est affiché), lignes, code, relance(saisies…) et leve(Erreur, fonction, valeurs…).
const py = (s, ...v) => String.raw(s, ...v).replace(/^\n/, '').replace(/\s+$/, '');
const affiche = (...l) => ({ attendu: l.join('\n') });
import { ROBOT_EXOS } from './robot-exos.js';
export const EXOS = [
  { id: 'bonjour', ch: 3, nom: 'Mon premier message', but: 'Affiche exactement : `Bonjour, monde !`', depart: py`
# Écris ton programme ici
`, sol: py`
print("Bonjour, monde !")
`, ...affiche('Bonjour, monde !'), indice: 'La fonction s’appelle print. Le texte va entre guillemets, dans les parenthèses.' },
  { id: 'calcul', ch: 3, nom: 'Texte ou calcul ?', but: 'Affiche d’abord le texte `4 + 6`, puis le résultat du calcul.', depart: py`
print("4 + 6")
print("4 + 6")
`, sol: py`
print("4 + 6")
print(4 + 6)
`, ...affiche('4 + 6', '10'), indice: 'Entre guillemets, c’est du texte. Sans guillemets, Python calcule.' },
  { id: 'guillemet', ch: 3, repare: 1, nom: 'Répare : le guillemet perdu', but: 'Ce programme refuse de démarrer. Trouve l’erreur.', depart: py`
print("Je découvre Python.)
print("Et j’aime ça.")
`, sol: py`
print("Je découvre Python.")
print("Et j’aime ça.")
`, ...affiche('Je découvre Python.', 'Et j’aime ça.'), indice: 'Un texte commence et finit par un guillemet.' },
  { id: 'variables', ch: 4, nom: 'Le robot se présente', but: 'Crée deux variables, `nom` et `age`, puis affiche : `Je suis Bouille et j’ai 3 ans.`', depart: py`
nom = "Bouille"
# Ajoute la variable age, puis la phrase

`, sol: py`
nom = "Bouille"
age = 3
print(f"Je suis {nom} et j’ai {age} ans.")
`, tests: [['"age" in dir() or "age" in globals()', 'La variable age n’existe pas encore. Écris `age = 3`.'], ['age == 3', 'age doit valoir 3, sans guillemets : c’est un nombre.'], ['"Bouille" in sortie and "3" in sortie', 'La phrase doit montrer le nom et l’âge.'], ['sortie.count("Bouille") == 1 and "{" not in sortie', 'Des accolades apparaissent dans la phrase : il manque le f devant le guillemet.'], ['code.count("Bouille") == 1', 'Utilise la variable nom dans la phrase, au lieu de réécrire Bouille.']], indice: 'Avec une f-string : `f"Je suis {nom}…"`' },
  { id: 'addition', ch: 4, repare: 1, nom: 'Répare : 12 + 3 = 123 ?', but: 'Le programme colle les deux nombres. Il doit afficher 15.', depart: py`
a = "12"
b = "3"
print(a + b)
`, sol: py`
a = "12"
b = "3"
print(int(a) + int(b))
`, ...affiche('15'), indice: 'Les guillemets montrent que ce sont des textes. `int(…)` en fait des nombres.' },
  { id: 'bobines', ch: 4, nom: 'Le prix des bobines', but: 'Quatre bobines à 16.50 CHF. Calcule le total avec des variables et affiche : `Total : 66.00 CHF`', depart: py`
prix = 16.50
quantite = 4

`, sol: py`
prix = 16.50
quantite = 4
total = prix * quantite
print(f"Total : {total:.2f} CHF")
`, tests: [['"66" in sortie', 'Le total n’est pas bon. Multiplie prix par quantite avec le signe *.'], ['"66.00" in sortie', 'Le calcul est juste. Pour deux décimales, écris `{total:.2f}`.'], ['sortie.strip() == "Total : 66.00 CHF"', 'Presque : la phrase doit être exactement `Total : 66.00 CHF`'], ['"66" not in code', 'Laisse Python faire le calcul : n’écris pas 66 toi-même.']], indice: '`total = prix * quantite`' },
  { id: 'double', ch: 4, nom: 'Le double, s’il te plaît', but: 'Demande un nombre entier et affiche son double.', entrees: ['7'], depart: py`
nombre = input("Ton nombre : ")

`, sol: py`
nombre = int(input("Ton nombre : "))
print(nombre * 2)
`, tests: [['"14" in relance(7)', 'Avec 7, il faut afficher 14. As-tu utilisé print ?'], ['"77" not in relance(7)', '7 est devenu 77 : c’est un texte répété deux fois. Convertis avec `int(…)`.'], ['"200" in relance(100)', 'Avec 100, il faut 200. Utilise la variable, pas un nombre écrit d’avance.']], indice: 'input() rend toujours du texte. Entoure-le de `int(…)`.' },
  { id: 'nettoyer', ch: 5, nom: 'Nettoyer une saisie', but: 'Quelqu’un a tapé trop d’espaces et de majuscules. Affiche : `Cobra doré`', depart: py`
saisie = "   cobra DORÉ  "

`, sol: py`
saisie = "   cobra DORÉ  "
print(saisie.strip().capitalize())
`, tests: [['sortie.strip()', 'Rien ne s’affiche. Termine par `print(…)`.'], ['sortie.rstrip("\\n") == sortie.strip()', 'Il reste des espaces au bord : utilise `strip()`.'], ['sortie.strip() == "Cobra doré"', 'La première lettre en majuscule, le reste en minuscules : cherche `capitalize()`.'], ['"Cobra" not in code', 'Transforme la saisie, sans réécrire la réponse.']], indice: 'On peut enchaîner les méthodes : `texte.strip().capitalize()`' },
  { id: 'tranche', ch: 5, nom: 'Découper un code', but: 'Dans `ROBOT-2026-CH`, affiche seulement l’année, avec une tranche.', depart: py`
code_robot = "ROBOT-2026-CH"
print(code_robot[0:5])
`, sol: py`
code_robot = "ROBOT-2026-CH"
print(code_robot[6:10])
`, ...affiche('2026'), tests: [['code.count("2026") == 1', 'Utilise une tranche `[début:fin]`, sans réécrire 2026.']], indice: 'R est à la position 0. Le 2 est à la position 6. La fin n’est pas comprise.' },
  { id: 'commande', ch: 5, nom: 'Lire une commande', but: 'À partir de la ligne, affiche : `Serpent : 2 × 132 g = 264 g`', depart: py`
ligne = "Serpent;2;132"

`, sol: py`
ligne = "Serpent;2;132"
nom, quantite, poids = ligne.split(";")
total = int(quantite) * int(poids)
print(f"{nom} : {quantite} × {poids} g = {total} g")
`, tests: [['"split" in code', 'Commence par découper la ligne avec `split(";")`.'], ['"264" in sortie', 'Le total doit être 264. As-tu converti les deux textes avec `int(…)` ?'], ['"264" not in code', 'Laisse Python calculer 264.'], ['sortie.replace(" ", "").strip() == "Serpent:2×132g=264g"', 'Le calcul est bon. Compare la phrase signe par signe.']], indice: '`nom, quantite, poids = ligne.split(";")`' },
  { id: 'liste', ch: 6, nom: 'La boîte à outils', but: 'Ajoute "pince" à la fin de la liste, enlève "marteau", puis affiche la liste.', depart: py`
outils = ["tournevis", "marteau", "fer"]

print(outils)
`, sol: py`
outils = ["tournevis", "marteau", "fer"]
outils.append("pince")
outils.remove("marteau")
print(outils)
`, tests: [['"pince" in outils', 'pince n’est pas dans la liste. Utilise `outils.append("pince")`.'], ['"marteau" not in outils', 'marteau est encore là. Utilise `outils.remove("marteau")`.'], ['outils == ["tournevis", "fer", "pince"]', 'Les éléments sont là, mais pas dans le bon ordre. append ajoute à la fin.'], ['str(outils) in sortie', 'La liste est juste : affiche-la après les changements, pas avant.']], indice: 'Les deux actions se placent avant print.' },
  { id: 'positions', ch: 6, repare: 1, nom: 'Répare : après la fin', but: 'Le programme doit afficher le dernier capteur.', depart: py`
capteurs = ["lumière", "distance", "son"]
print(capteurs[3])
`, sol: py`
capteurs = ["lumière", "distance", "son"]
print(capteurs[-1])
`, ...affiche('son'), indice: 'Trois éléments : positions 0, 1 et 2.' },
  { id: 'fiche', ch: 6, nom: 'La fiche du robot', but: 'Crée un dictionnaire robot avec les clés `nom`, `roues` et `couleur`. Ajoute ensuite la clé `vitesse`, puis affiche le nombre de roues.', depart: py`
robot = {
    "nom": "Roulo",
}

`, sol: py`
robot = {
    "nom": "Roulo",
    "roues": 2,
    "couleur": "jaune",
}
robot["vitesse"] = 10
print(robot["roues"])
`, tests: [['isinstance(robot, dict)', 'robot doit être un dictionnaire, entre { et }.'], ['"roues" in robot and "couleur" in robot', 'Il manque une clé : il faut nom, roues et couleur. N’oublie pas les virgules.'], ['"vitesse" in robot', 'Ajoute la vitesse : `robot["vitesse"] = 10`.'], ['str(robot["roues"]) in sortie', 'Affiche `robot["roues"]`.']], indice: 'Une ligne par clé, avec une virgule à la fin.' },
  { id: 'signe', ch: 7, nom: 'Positif, négatif ou zéro', but: 'Demande un nombre. Affiche `positif`, `négatif` ou `zéro`.', entrees: ['5'], depart: py`
nombre = float(input("Un nombre : "))
if nombre > 0:
    print("positif")

`, sol: py`
nombre = float(input("Un nombre : "))
if nombre > 0:
    print("positif")
elif nombre < 0:
    print("négatif")
else:
    print("zéro")
`, tests: [['"positif" in relance(5)', 'Avec 5, il faut afficher `positif`.'], ['"négatif" in relance(-2)', 'Avec -2, il faut afficher `négatif`. Ajoute `elif nombre < 0:`'], ['"zéro" in relance(0)', 'Avec 0, il faut afficher `zéro`. Ajoute else: à la fin.'], ['relance(0).count("tif") == 0 and "négatif" not in relance(5)', 'Deux réponses s’affichent en même temps. Utilise elif et else plutôt que plusieurs if.']], indice: '`if … elif … else` : une seule des trois parties s’exécute.' },
  { id: 'egal', ch: 7, repare: 1, nom: 'Répare : la porte secrète', but: 'La porte doit s’ouvrir avec `robot`, et rester fermée sinon.', entrees: ['robot'], depart: py`
mot = input("Mot de passe : ")
if mot = "robot"
    print("Ouvert")
else:
    print("Fermé")
`, sol: py`
mot = input("Mot de passe : ")
if mot == "robot":
    print("Ouvert")
else:
    print("Fermé")
`, tests: [['"Ouvert" in relance("robot")', 'Avec robot, la porte doit s’ouvrir.'], ['"Fermé" in relance("chat") and "Ouvert" not in relance("chat")', 'Avec un autre mot, elle doit rester fermée.']], indice: 'Il y a deux erreurs sur la même ligne : le signe = et la fin de la ligne.' },
  { id: 'seuil', ch: 7, nom: 'La batterie du robot', but: 'Écris les trois cas. Moins de 20 : `Recharge vite`. De 20 à 79 : `Ça va`. À partir de 80 : `En pleine forme`.', entrees: ['50'], depart: py`
charge = int(input("Charge en % : "))

`, sol: py`
charge = int(input("Charge en % : "))
if charge < 20:
    print("Recharge vite")
elif charge < 80:
    print("Ça va")
else:
    print("En pleine forme")
`, tests: [['"Recharge vite" in relance(5)', 'Avec 5, il faut `Recharge vite`.'], ['"Ça va" in relance(50)', 'Avec 50, il faut `Ça va`.'], ['"En pleine forme" in relance(95)', 'Avec 95, il faut `En pleine forme`.'], ['"Ça va" in relance(20)', 'Regarde juste au seuil : 20 n’est pas « moins de 20 ». Il faut < et non <=.'], ['"En pleine forme" in relance(80)', 'Regarde juste au seuil : 80 doit donner `En pleine forme`.']], indice: 'Teste d’abord < 20, puis < 80, puis tout le reste.' },
  { id: 'compte', ch: 8, nom: 'Compte à rebours', but: 'Affiche 5, 4, 3, 2, 1, puis `Décollage !` Utilise une boucle.', depart: py`
for n in range(5):
    print(n)

`, sol: py`
for n in range(5, 0, -1):
    print(n)
print("Décollage !")
`, ...affiche('5', '4', '3', '2', '1', 'Décollage !'), tests: [['"for" in code or "while" in code', 'Utilise une boucle : pour 1000 nombres, tu ne voudrais pas tout écrire.']], indice: '`range(5, 0, -1)` part de 5, descend de 1 et s’arrête avant 0.' },
  { id: 'somme', ch: 8, nom: 'Le poids du sac', but: 'Additionne tous les poids avec une boucle for, puis affiche le total.', depart: py`
poids = [120, 80, 45, 200]
total = 0

print(total)
`, sol: py`
poids = [120, 80, 45, 200]
total = 0
for p in poids:
    total = total + p
print(total)
`, tests: [['"for" in code', 'Ajoute une boucle : `for p in poids:`'], ['total != 200', 'total vaut 200, le dernier poids : la boucle le remplace au lieu d’ajouter. Écris `total = total + p`.'], ['total == 445', 'Le total devrait être 445. À chaque tour, ajoute p à total.'], ['lignes[-1:] == ["445"]', 'Affiche total après la boucle, sans décalage.'], ['len(lignes) == 1', 'Le total s’affiche à chaque tour : sors print de la boucle.']], indice: 'Dans la boucle : `total = total + p`' },
  { id: 'infinie', ch: 8, repare: 1, nom: 'Répare : la boucle sans fin', but: 'Le programme ne s’arrête jamais. Il doit afficher 1, 2 et 3.', depart: py`
tour = 1
while tour <= 3:
    print(tour)
`, sol: py`
tour = 1
while tour <= 3:
    print(tour)
    tour = tour + 1
`, ...affiche('1', '2', '3'), indice: 'tour vaut toujours 1. Fais-le grandir à la fin de chaque passage.' },
  { id: 'tables', ch: 8, nom: 'La table de multiplication', but: 'Demande un nombre et affiche sa table de 1 à 10, une ligne par calcul : `7 x 1 = 7`', entrees: ['7'], depart: py`
n = int(input("Table de : "))

`, sol: py`
n = int(input("Table de : "))
for i in range(1, 11):
    print(f"{n} x {i} = {n * i}")
`, tests: [['"= 7\\n" in relance(7)', 'La première ligne doit être `7 x 1 = 7`.'], ['"= 0" not in relance(7)', 'Tu commences à 0. Écris `range(1, 11)`.'], ['"= 70" in relance(7)', 'Il manque 7 x 10. La fin de range n’est pas comprise : écris 11.'], ['"= 77" not in relance(7)', 'Tu vas trop loin : arrête-toi à 10.'], ['"3 x 4 = 12" in relance(3)', 'Avec 3, il faut 3 x 4 = 12. Vérifie les espaces et utilise la variable n.']], indice: '`for i in range(1, 11):` puis une f-string avec n * i' },
  { id: 'chercher', ch: 8, nom: 'Trouver le robot perdu', but: 'Parcours la liste et arrête-toi dès que tu trouves `Vigie`. Affiche : `Trouvé en position 3`', depart: py`
robots = ["Luma", "Roulo", "Vigie", "Bipo"]

`, sol: py`
robots = ["Luma", "Roulo", "Vigie", "Bipo"]
for position, nom in enumerate(robots, 1):
    if nom == "Vigie":
        print(f"Trouvé en position {position}")
        break
`, tests: [['"Trouvé" in sortie', 'Affiche Trouvé en position… quand le nom est Vigie.'], ['"position 2" not in sortie', 'Python compte depuis 0, les humains depuis 1. Écris `enumerate(robots, 1)`.'], ['sortie.strip() == "Trouvé en position 3"', 'La phrase doit être exactement : `Trouvé en position 3`'], ['"break" in code', 'Ajoute break : inutile de continuer après avoir trouvé.']], indice: '`for position, nom in enumerate(robots, 1):`' },
  { id: 'surface', ch: 9, nom: 'Ma première fonction', but: 'Écris la fonction `surface(longueur, largeur)` qui renvoie le produit des deux.', depart: py`
def surface(longueur, largeur):
    print(longueur * largeur)

resultat = surface(4, 3)
print(resultat)
`, sol: py`
def surface(longueur, largeur):
    return longueur * largeur

resultat = surface(4, 3)
print(resultat)
`, tests: [['callable(surface)', 'La fonction surface n’existe pas.'], ['surface(4, 3) is not None', 'La fonction affiche, mais ne renvoie rien : elle donne None. Remplace print par return.'], ['surface(4, 3) == 12', '`surface(4, 3)` doit donner 12.'], ['surface(10, 2.5) == 25', '`surface(10, 2.5)` doit donner 25. Utilise les deux paramètres.']], indice: 'return rend le résultat à celui qui appelle.' },
  { id: 'defaut', ch: 9, nom: 'Un paramètre facultatif', but: 'Écris `saluer(nom, fois=1)` qui renvoie le salut répété : `saluer("Luma", 2)` donne `Salut Luma ! Salut Luma !`', depart: py`
def saluer(nom):
    return f"Salut {nom} !"

print(saluer("Luma"))
`, sol: py`
def saluer(nom, fois=1):
    return " ".join([f"Salut {nom} !"] * fois)

print(saluer("Luma"))
print(saluer("Luma", 2))
`, tests: [['saluer("Luma") == "Salut Luma !"', 'saluer("Luma") doit toujours donner Salut Luma !'], ['leve(TypeError, saluer, "Luma", 2) is False', 'saluer refuse une deuxième valeur. Ajoute `fois=1` dans les parenthèses du def.'], ['saluer("Bipo", 3).count("Salut Bipo !") == 3', 'Avec 3, le salut doit apparaître trois fois.'], ['saluer("Luma", 2) == "Salut Luma ! Salut Luma !"', 'Il faut un espace entre deux saluts, et aucun à la fin.']], indice: '`"mot " * 3` répète un texte. `strip()` enlève l’espace de la fin.' },
  { id: 'moyenne', ch: 9, nom: 'La moyenne', but: 'Écris `moyenne(notes)` qui renvoie la moyenne, ou None si la liste est vide.', depart: py`
def moyenne(notes):
    return sum(notes) / len(notes)

print(moyenne([4.5, 5, 6]))
`, sol: py`
def moyenne(notes):
    if not notes:
        return None
    return sum(notes) / len(notes)

print(moyenne([4.5, 5, 6]))
`, tests: [['abs(moyenne([4, 6]) - 5) < 0.001', '`moyenne([4, 6])` doit donner 5.'], ['leve(ZeroDivisionError, moyenne, []) is False', 'Avec une liste vide, le programme divise par zéro. Teste ce cas en premier.'], ['moyenne([]) is None', 'Pour une liste vide, renvoie None.']], indice: '`if not notes:` est vrai quand la liste est vide.' },
  { id: 'nom', ch: 10, repare: 1, nom: 'Répare : lis le message', but: 'Lance le programme, lis l’erreur, corrige. Il y en a trois, l’une après l’autre.', depart: py`
prenom = "Alice"
age = "14"
print("Bonjour " + prenon)
print("L’an prochain : " + age + 1)
print(Age)
`, sol: py`
prenom = "Alice"
age = "14"
print("Bonjour " + prenom)
print("L’an prochain :", int(age) + 1)
print(age)
`, tests: [['"Bonjour Alice" in sortie', 'La première phrase doit être `Bonjour Alice`.'], ['"15" in sortie', 'L’an prochain, Alice aura 15 ans. Convertis age en nombre avant d’ajouter 1.'], ['lignes[-1] == "14"', 'La dernière ligne doit afficher 14.']], indice: 'prenon ou prenom ? Age ou age ?' },
  { id: 'essaie', ch: 10, nom: 'Attraper une erreur', but: 'Si la saisie n’est pas un entier, affiche `Ce n’est pas un nombre` au lieu de planter.', entrees: ['douze'], depart: py`
nombre = int(input("Un entier : "))
print("Merci :", nombre)
`, sol: py`
try:
    nombre = int(input("Un entier : "))
    print("Merci :", nombre)
except ValueError:
    print("Ce n’est pas un nombre")
`, tests: [['"ERREUR" not in relance("douze")', 'Avec douze, le programme plante encore. Entoure la conversion de try et except ValueError.'], ['"pas un nombre" in relance("douze")', 'Avec douze, affiche `Ce n’est pas un nombre`.'], ['"Merci : 8" in relance(8) and "pas un nombre" not in relance(8)', 'Avec 8, il faut toujours `Merci : 8`.']], indice: '`try: … except ValueError: …`' },
  { id: 'redemande', ch: 10, nom: 'Insister gentiment', but: 'Redemande tant que la réponse n’est pas un entier, puis affiche : `Enfin : 7`', entrees: ['abc', '7'], depart: py`
while True:
    saisie = input("Un entier : ")
    break
print("Enfin :", saisie)
`, sol: py`
while True:
    saisie = input("Un entier : ")
    try:
        nombre = int(saisie)
        break
    except ValueError:
        print("Essaie encore")
print("Enfin :", nombre)
`, tests: [['"Enfin : abc" not in relance("abc", 7)', 'abc est accepté. Place break seulement après une conversion réussie.'], ['"Enfin : 7" in relance("abc", "", 7)', 'Après abc et une réponse vide, 7 doit être accepté.'], ['"Enfin : 3" in relance(3)', 'Si la première réponse est bonne, il faut s’arrêter tout de suite.']], indice: 'break se place dans le try, juste après `int(saisie)`.' },
  { id: 'mystere', ch: 11, nom: 'Le nombre mystère', but: 'Le nombre secret est 37. Affiche `Plus grand`, `Plus petit` ou `Gagné`, et continue jusqu’à la victoire.', entrees: ['50', '20', '37'], depart: py`
secret = 37
essai = int(input("Ton idée : "))
if essai == secret:
    print("Gagné")
`, sol: py`
secret = 37
essai = 0
while essai != secret:
    essai = int(input("Ton idée : "))
    if essai < secret:
        print("Plus grand")
    elif essai > secret:
        print("Plus petit")
    else:
        print("Gagné")
`, tests: [['"Gagné" in relance(37)', 'Avec 37 du premier coup, il faut `Gagné`.'], ['"Plus petit" in relance(50, 37)', 'Avec 50, le secret est plus petit : affiche `Plus petit`.'], ['"Plus grand" in relance(20, 37)', 'Avec 20, le secret est plus grand : affiche `Plus grand`.'], ['"Gagné" in relance(50, 20, 40, 37)', 'Le jeu s’arrête trop tôt. Mets la question dans une boucle while.'], ['relance(37).count("idée") == 1', 'Après la victoire, le jeu doit s’arrêter.']], indice: '`while essai != secret:` répète tant que ce n’est pas trouvé.' },
  { id: 'essais', ch: 11, nom: 'Compter les essais', but: 'Ajoute un compteur. À la fin, affiche : `Gagné en 3 essais`', entrees: ['50', '20', '37'], depart: py`
secret = 37
essai = 0
while essai != secret:
    essai = int(input("Ton idée : "))
print("Gagné")
`, sol: py`
secret = 37
essai = 0
compteur = 0
while essai != secret:
    essai = int(input("Ton idée : "))
    compteur = compteur + 1
print(f"Gagné en {compteur} essais")
`, tests: [['"Gagné en 3 essais" in relance(50, 20, 37)', 'Avec trois propositions, il faut `Gagné en 3 essais`.'], ['"Gagné en 1 essai" in relance(37)', 'Du premier coup, le compteur doit valoir 1. Commence à 0, et ajoute 1 dans la boucle.']], indice: 'Le compteur commence avant la boucle et grandit dedans.' },
  { id: 'remise', ch: 13, nom: 'La facture miniature', but: 'Écris `total_commande(lignes)` qui additionne quantité × prix. À partir de 20 CHF, enlève 10 %.', depart: py`
def total_commande(lignes):
    total = 0
    # lignes ressemble à [(2, 6), (1, 9)] : quantité, prix

    return total

print(total_commande([(2, 6), (1, 9)]))
`, sol: py`
def total_commande(lignes):
    total = 0
    for quantite, prix in lignes:
        total = total + quantite * prix
    if total >= 20:
        total = total * 0.9
    return total

print(total_commande([(2, 6), (1, 9)]))
`, tests: [['total_commande([(1, 5)]) == 5', 'Un article à 5 CHF doit coûter 5.'], ['total_commande([(2, 6), (1, 7)]) == 19', '2 × 6 + 7 = 19 : pas de remise en dessous de 20.'], ['abs(total_commande([(2, 6), (1, 9)]) - 18.9) < 0.001', '21 CHF moins 10 % font 18.90. Multiplie par 0.9.'], ['abs(total_commande([(2, 6), (1, 8)]) - 18) < 0.001', 'À 20 CHF tout juste, la remise compte déjà : utilise >=.'], ['total_commande([]) == 0', 'Une commande vide doit coûter 0.']], indice: '`for quantite, prix in lignes:`' },
  { id: 'lourde', ch: 13, nom: 'La pièce la plus lourde', but: 'Sans utiliser max, affiche le nom de la pièce la plus lourde.', depart: py`
pieces = [
    {"nom": "Cobra", "poids_g": 121},
    {"nom": "Serpent", "poids_g": 132},
    {"nom": "Lézard", "poids_g": 70},
]
championne = pieces[0]

print(championne["nom"])
`, sol: py`
pieces = [
    {"nom": "Cobra", "poids_g": 121},
    {"nom": "Serpent", "poids_g": 132},
    {"nom": "Lézard", "poids_g": 70},
]
championne = pieces[0]
for piece in pieces:
    if piece["poids_g"] > championne["poids_g"]:
        championne = piece
print(championne["nom"])
`, tests: [['"for" in code', 'Parcours toutes les pièces avec une boucle for.'], ['"max(" not in code', 'Cette fois, essaie sans max.'], ['championne["nom"] != "Lézard"', 'Tu as trouvé la plus légère : retourne le signe de comparaison.'], ['lignes == ["Serpent"]', 'Il faut afficher `Serpent`, une seule fois, après la boucle.']], indice: 'Si la pièce est plus lourde que la championne, elle prend sa place.' },
  { id: 'taches', ch: 14, nom: 'Le carnet de tâches', but: 'Écris `ajouter(taches, texte)` et `terminer(taches, numero)`. Le numéro commence à 1.', depart: py`
def ajouter(taches, texte):
    pass

def terminer(taches, numero):
    pass

liste = []
ajouter(liste, "Souder")
ajouter(liste, "Peindre")
terminer(liste, 1)
print(liste)
`, sol: py`
def ajouter(taches, texte):
    taches.append(texte)

def terminer(taches, numero):
    taches.pop(numero - 1)

liste = []
ajouter(liste, "Souder")
ajouter(liste, "Peindre")
terminer(liste, 1)
print(liste)
`, tests: [['(lambda t: (ajouter(t, "a"), t)[1])([]) == ["a"]', 'ajouter doit mettre le texte à la fin de la liste : append.'], ['(lambda t: (terminer(t, 1), t)[1])(["a", "b", "c"]) != ["a", "c"]', 'La tâche 1 est à la position 0 : utilise `numero - 1`.'], ['(lambda t: (terminer(t, 2), t)[1])(["a", "b", "c"]) == ["a", "c"]', '`terminer(taches, 2)` doit enlever la deuxième tâche.'], ['liste == ["Peindre"]', 'À la fin, il ne doit rester que Peindre.']], indice: 'pass veut dire « ne fais rien » : remplace-le.' },
  { id: 'ensemble', ch: 16, nom: 'Sans doublon', but: 'Affiche combien de matières différentes contient la liste, puis la plus fréquente.', depart: py`
from collections import Counter
matieres = ["PLA", "PETG", "PLA", "TPU", "PETG", "PLA"]

`, sol: py`
from collections import Counter
matieres = ["PLA", "PETG", "PLA", "TPU", "PETG", "PLA"]
print(len(set(matieres)))
print(Counter(matieres).most_common(1)[0][0])
`, tests: [['lignes[:1] == ["3"]', 'La première ligne doit être 3. `set(…)` enlève les doublons, `len(…)` compte.'], ['lignes[1:] == ["PLA"]', 'La deuxième ligne doit être PLA. `Counter(matieres).most_common(1)` donne une liste avec un couple.']], indice: '`most_common(1)[0][0]` prend le nom du premier couple.' },
  { id: 'comprehension', ch: 16, nom: 'Une liste en une ligne', but: 'Avec une compréhension, crée `carres` : les carrés des nombres pairs de 1 à 10.', depart: py`
carres = []

print(carres)
`, sol: py`
carres = [n * n for n in range(1, 11) if n % 2 == 0]
print(carres)
`, tests: [['carres != []', 'La liste est vide. La forme est `[calcul for n in range(…) if condition]`.'], ['1 not in carres', 'Les nombres impairs sont encore là : ajoute `if n % 2 == 0`.'], ['100 in carres', 'Il manque 10 × 10. La fin de range n’est pas comprise.'], ['carres == [4, 16, 36, 64, 100]', 'Il faut `[4, 16, 36, 64, 100]`.'], ['".append" not in code', 'C’est juste. Essaie maintenant en une seule ligne, sans append.']], indice: 'n % 2 donne le reste de la division par 2.' },
  { id: 'quantite', ch: 18, nom: 'Refuser les bêtises', but: 'Écris `lire_quantite(texte)` : elle renvoie un entier de 1 à 1000, ou lève ValueError.', depart: py`
def lire_quantite(texte):
    return int(texte)

print(lire_quantite(" 12 "))
`, sol: py`
def lire_quantite(texte):
    nombre = int(texte)
    if nombre < 1 or nombre > 1000:
        raise ValueError("La quantité va de 1 à 1000.")
    return nombre

print(lire_quantite(" 12 "))
`, tests: [['lire_quantite(" 12 ") == 12', '`lire_quantite(" 12 ")` doit renvoyer 12.'], ['leve(ValueError, lire_quantite, "0")', '0 est accepté. Teste la limite, puis utilise `raise ValueError("…")`.'], ['leve(ValueError, lire_quantite, "1001")', '1001 est accepté : il manque la limite du haut.'], ['lire_quantite("1") == 1 and lire_quantite("1000") == 1000', '1 et 1000 sont permis : regarde tes signes de comparaison.'], ['leve(ValueError, lire_quantite, "2,5")', '2,5 doit être refusé.']], indice: '`if nombre < 1 or nombre > 1000:`' },
  { id: 'argent', ch: 18, nom: 'Des centimes justes', but: 'Avec Decimal, additionne 0.1 et 0.2 pour obtenir exactement 0.3.', depart: py`
print(0.1 + 0.2)
`, sol: py`
from decimal import Decimal
print(Decimal("0.1") + Decimal("0.2"))
`, tests: [['"0.30000000000000004" not in sortie', 'Les nombres à virgule sont arrondis en mémoire. Utilise `Decimal("0.1")`.'], ['len(sortie.strip()) < 10', 'Le nombre est très long : écris `Decimal("0.1")` avec des guillemets.'], ['sortie.strip() == "0.3"', 'Il faut afficher 0.3.'], ['"Decimal" in code', 'Commence par `from decimal import Decimal`.']], indice: 'Les guillemets évitent de passer par un nombre déjà arrondi.' },
  { id: 'trier', ch: 19, nom: 'Le podium', but: 'Trie les commandes du plus lourd au plus léger (g × quantite) et affiche les deux premiers noms.', depart: py`
commandes = [
    {"nom": "Cobra", "g": 121, "quantite": 3},
    {"nom": "Serpent", "g": 132, "quantite": 2},
    {"nom": "Lézard", "g": 70, "quantite": 6},
]

`, sol: py`
commandes = [
    {"nom": "Cobra", "g": 121, "quantite": 3},
    {"nom": "Serpent", "g": 132, "quantite": 2},
    {"nom": "Lézard", "g": 70, "quantite": 6},
]
rang = sorted(commandes, key=lambda c: c["g"] * c["quantite"], reverse=True)
for c in rang[:2]:
    print(c["nom"])
`, tests: [['lignes', 'Rien ne s’affiche encore.'], ['lignes[:1] != ["Serpent"]', 'Serpent est le plus lourd à l’unité, ou le plus léger en lot. Il faut trier selon g × quantite, avec `reverse=True`.'], ['lignes[:2] == ["Lézard", "Cobra"]', 'Il faut `Lézard` (420 g), puis `Cobra` (363 g).'], ['len(lignes) == 2', 'Affiche seulement les deux premiers : [:2].']], indice: '`sorted(commandes, key=lambda c: …, reverse=True)`' },
  { id: 'fichier', ch: 20, nom: 'Écrire et relire', but: 'Écris trois lignes dans `notes.txt`, relis le fichier et affiche le nombre de lignes.', depart: py`
with open("notes.txt", "w", encoding="utf-8") as f:
    f.write("Souder")

`, sol: py`
with open("notes.txt", "w", encoding="utf-8") as f:
    f.write("Souder\nPeindre\nTester\n")

with open("notes.txt", encoding="utf-8") as f:
    lignes_lues = f.readlines()
print(len(lignes_lues))
`, tests: [['os.path.exists("notes.txt")', 'Le fichier `notes.txt` n’existe pas.'], ['len(open("notes.txt", encoding="utf-8").read().split()) >= 3', 'Le fichier n’a pas trois lignes. Avec "w", chaque ouverture efface tout.'], ['open("notes.txt", encoding="utf-8").read().strip().count("\\n") == 2', 'Les textes sont collés : ajoute \\n à la fin de chaque ligne.'], ['lignes == ["3"]', 'Affiche 3, en comptant les lignes relues.']], indice: '\\n veut dire « retour à la ligne ».' },
  { id: 'json', ch: 20, nom: 'Se souvenir avec JSON', but: 'Enregistre le dictionnaire dans `robot.json`, relis-le et affiche la couleur.', depart: py`
import json
robot = {"nom": "Bipo", "couleur": "bleu"}

`, sol: py`
import json
robot = {"nom": "Bipo", "couleur": "bleu"}
with open("robot.json", "w", encoding="utf-8") as f:
    json.dump(robot, f)
with open("robot.json", encoding="utf-8") as f:
    relu = json.load(f)
print(relu["couleur"])
`, tests: [['os.path.exists("robot.json")', 'Le fichier `robot.json` n’existe pas. Ouvre-le avec "w" et utilise json.dump.'], ['"json.load" in code', 'Relis le fichier avec json.load.'], ['lignes == ["bleu"]', 'Affiche la couleur : `bleu`.']], indice: '`json.dump(robot, f)` écrit, `json.load(f)` relit.' },
  { id: 'tester', ch: 22, nom: 'Trouve le bug avec un test', but: 'Cette fonction doit dire si une année est bissextile. Corrige-la jusqu’à ce que tous les contrôles passent.', depart: py`
def bissextile(annee):
    return annee % 4 == 0

assert bissextile(2024)
assert not bissextile(2023)
print("Tout va bien ?")
`, sol: py`
def bissextile(annee):
    return annee % 4 == 0 and (annee % 100 != 0 or annee % 400 == 0)

assert bissextile(2024)
assert not bissextile(2023)
assert not bissextile(1900)
assert bissextile(2000)
print("Tout va bien ?")
`, tests: [['bissextile(2024) and not bissextile(2023)', '2024 est bissextile, 2023 ne l’est pas.'], ['not bissextile(1900)', 'Tes tests passaient, mais 1900 est faux : une année divisible par 100 n’est pas bissextile…'], ['bissextile(2000)', '… sauf si elle est divisible par 400, comme 2000.'], ['code.count("assert") >= 3', 'La fonction est juste. Ajoute un assert pour 1900 ou 2000, pour que l’erreur ne revienne jamais.']], indice: 'Combine and et or : divisible par 4, et (pas par 100, ou par 400).' },
  { id: 'classe', ch: 23, nom: 'Une classe Robot', but: 'Crée la classe `Robot` avec `nom` et `batterie` (100 au départ), et une méthode `avancer()` qui enlève 10 à la batterie.', depart: py`
class Robot:
    def __init__(self, nom):
        self.nom = nom

r = Robot("Roulo")

`, sol: py`
class Robot:
    def __init__(self, nom):
        self.nom = nom
        self.batterie = 100

    def avancer(self):
        self.batterie = self.batterie - 10

r = Robot("Roulo")
r.avancer()
print(r.batterie)
`, tests: [['Robot("x").batterie == 100', 'Un robot neuf doit avoir `self.batterie = 100`, dans __init__.'], ['hasattr(Robot, "avancer")', 'Il manque la méthode avancer, décalée dans la classe.'], ['(lambda a: (a.avancer(), a.batterie)[1])(Robot("x")) == 90', 'Après avancer(), la batterie doit valoir 90. Pense à self.'], ['(lambda a, b: (a.avancer(), b.batterie)[1])(Robot("x"), Robot("y")) == 100', 'Chaque robot doit avoir sa propre batterie : utilise self.']], indice: '`def avancer(self):` puis `self.batterie = …`' },
  { id: 'sql', ch: 26, nom: 'Interroger une base', but: 'Affiche les couleurs des bobines de moins de 200 g, de la plus légère à la plus lourde.', depart: py`
import sqlite3
base = sqlite3.connect(":memory:")
base.execute("CREATE TABLE bobines (couleur TEXT, poids INTEGER)")
base.executemany("INSERT INTO bobines VALUES (?, ?)", [("noir", 150), ("rouge", 900), ("or", 80)])

for ligne in base.execute("SELECT couleur FROM bobines"):
    print(ligne[0])
`, sol: py`
import sqlite3
base = sqlite3.connect(":memory:")
base.execute("CREATE TABLE bobines (couleur TEXT, poids INTEGER)")
base.executemany("INSERT INTO bobines VALUES (?, ?)", [("noir", 150), ("rouge", 900), ("or", 80)])

for ligne in base.execute("SELECT couleur FROM bobines WHERE poids < ? ORDER BY poids", (200,)):
    print(ligne[0])
`, tests: [['"rouge" not in lignes', 'rouge pèse 900 g : ajoute `WHERE poids < 200`.'], ['len(lignes) == 2', 'Il faut deux couleurs.'], ['lignes == ["or", "noir"]', 'Le tri manque : ajoute `ORDER BY poids` à la fin.']], indice: '`SELECT … FROM … WHERE … ORDER BY …`' },
  { id: 'distance', ch: 13, robot: 1, nom: 'Le cerveau d’un robot', but: 'Écris `decide(distance)` : moins de 20 cm, elle renvoie `tourne`. Moins de 50, `ralentis`. Sinon, `avance`.', depart: py`
def decide(distance):
    return "avance"

for d in [100, 45, 12]:
    print(d, decide(d))
`, sol: py`
def decide(distance):
    if distance < 20:
        return "tourne"
    if distance < 50:
        return "ralentis"
    return "avance"

for d in [100, 45, 12]:
    print(d, decide(d))
`, tests: [['decide(100) == "avance"', 'À 100 cm, la voie est libre : `avance`.'], ['decide(5) == "tourne"', 'À 5 cm, il faut tourner.'], ['decide(30) == "ralentis"', 'À 30 cm, il faut ralentir.'], ['decide(20) == "ralentis"', 'Regarde le seuil : 20 n’est pas « moins de 20 ».'], ['decide(50) == "avance"', 'Regarde le seuil : 50 n’est pas « moins de 50 ».']], indice: 'C’est le même programme que Roulo, écrit en Python.' },
];
EXOS.push(...ROBOT_EXOS);
export const PROPRES = EXOS.length;
