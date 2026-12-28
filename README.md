# L'Établi

**[Ouvrir le site](https://anubis-ch.github.io/atelier-robots/)** · **[Read this in English](README.en.md)**

L'Établi est un site gratuit pour apprendre l'électronique, Python et la robotique en partant de zéro. On y joue, on branche, on se trompe, et le site explique pourquoi. À la fin, il y a quinze robots à construire pour de vrai.

Le site existe en français, anglais, allemand, espagnol et italien. Il marche sans Internet, sans compte et sans publicité. Rien n'est envoyé : ta progression reste dans ton navigateur.

## Par où commencer

1. **École**, si tu n'as jamais touché un fil.
2. **Python**, pour apprendre à programmer.
3. **Labo**, pour t'entraîner à brancher sans rien brûler.
4. **Coucou**, ton premier vrai robot : une boîte en carton qui salue.
5. **Robots**, pour choisir le suivant et l'acheter pièce par pièce.

## Ce que fait le logiciel

### École : trente leçons animées
De la première pile au robot complet, dans l'ordre. Chaque leçon a une animation à manipuler, un petit jeu, des questions corrigées et un exemple de la vie réelle. On y fait circuler les électrons, on règle une résistance, on lit un bouton ou un capteur, on fait tourner un moteur, puis on programme avec des blocs. Un lien mène au câblage du Labo qui correspond. Un diplôme attend à la fin.

**Huit défis**, un à la fin de chaque monde, se font sans aide : réparer une lampe mal montée, trouver un fil coupé, guider un robot, corriger une machine qui a mal appris.

**Des fiches à imprimer** : une page par leçon, à remplir au crayon, avec le corrigé à part pour les parents et les enseignants.

### Coucou : le premier robot à construire
Une boîte en carton, deux yeux, un nez qui est un bouton et un bras qui salue. Pas de soudure, pas d'imprimante 3D. La page donne la liste d'achats, un gabarit à découper à la bonne taille, le câblage trou par trou, les programmes, et un contrôle à chaque étape. On s'entraîne d'abord au labo.

### Python : le grand guide, avec un vrai Python dans la page
- **41 chapitres**, de la première ligne à un vrai logiciel Windows : variables, listes, conditions, boucles, fonctions, fichiers, tests, classes, bases de données, fenêtres, statistiques.
- **215 programmes à lancer dans la page.** On peut les modifier sans rien installer. C'est le vrai Python 3.14, pas une imitation.
- **Le pas à pas.** On avance ligne par ligne et on voit les variables changer, comme dans la mémoire de l'ordinateur.
- **Les erreurs expliquées.** Le message anglais de Python devient une phrase simple : la ligne fautive, la cause, ce qu'il faut faire. Une boucle sans fin est arrêtée toute seule.
- **52 exercices corrigés automatiquement**, dont plusieurs programmes à réparer. Dans neuf d'entre eux, ton programme fait rouler un robot à l'écran, jusqu'au labyrinthe. Le correcteur essaie ton programme avec plusieurs valeurs et dit ce qui ne va pas : « 20 n'est pas moins de 20 », « il manque un espace », « la fonction affiche mais ne renvoie rien ». Il y a un indice, puis une solution.
- **8 animations** : types, découpe d'un texte, listes, aiguillage du `if`, sauts de `range`, machine à fonctions, lecture d'une erreur, ordre des lignes.
- 93 questions, 67 exercices du guide avec leur corrigé, et un glossaire de 129 mots.

### Labo : brancher sans danger
25 câblages guidés : 9 leçons, Coucou et 15 robots. On tire les fils d'une broche à l'autre, on allume, et le site calcule le courant. Il signale le court-circuit, la tension trop forte, la polarité inversée, la masse oubliée ou l'alimentation trop faible, et propose une correction. Il y a aussi un multimètre et des pannes à trouver.

**Dix exercices libres** donnent seulement un but, par exemple « deux boutons, une sonnette ». Tu choisis les pièces, tu inventes le montage, et le site l'essaie.

### Robots : quinze plans
Lampe qui parle, robot à roues, bras, bras de précision, quadrupède, serre automatique, et d'autres. Chaque robot a :
- son montage en 3D, pièce par pièce, et l'essai de ses moteurs ;
- sa liste d'achats avec des prix estimés ;
- ses fichiers STL pour l'imprimante 3D ;
- son câblage, son code et la liste des pannes courantes.

### IA : la machine apprend devant toi
Des exercices où l'on entraîne une petite intelligence artificielle dans la page, puis dix projets pour améliorer celle d'un robot.

### Dépanner : « ça ne marche pas »
On répond à une ou deux questions, et la page mène à la cause probable et aux gestes à faire. Pour une LED éteinte, une carte invisible, un servo qui tremble, un programme qui ne s'envoie pas.

### Et aussi
- **Boulon**, un petit robot qui encourage et donne des conseils. On peut l'endormir.
- **Mode sombre** et **sons**, avec un bouton pour chacun en haut de la page.
- **Sauvegarde** : ta progression s'enregistre dans un fichier, à ouvrir sur un autre ordinateur.
- **Guide** : les gestes. Outils, soudure, multimètre, servos, impression 3D, lexique.
- **Cartes** : neuf cartes électroniques en 3D, leurs broches, un quiz et un assemblage.
- **Projets ouverts** : 25 robots que d'autres construisent et partagent.
- **Comparer** : quelle carte pour quoi.

## Utiliser le site sans Internet

Sur la page du projet, clique sur **Code**, puis **Download ZIP**. Décompresse le dossier et ouvre `L'Établi.html` d'un double-clic. Garde `python-moteur.js` à côté : c'est lui qui contient Python.

Il faut un navigateur récent : Edge, Chrome ou Firefox.

## Ce qu'il faut savoir

- **Les robots n'ont pas encore été construits**, Coucou compris. Les pièces 3D ont été contrôlées par ordinateur, pas imprimées. Les programmes n'ont pas tourné sur de vrais robots.
- **Le labo simplifie l'électricité.** Il apprend les bons réflexes, il ne remplace pas le multimètre.
- **Les traductions ont été faites par une intelligence artificielle**, puis contrôlées par un programme et relues en partie. Le code des exemples reste en français. Une phrase bizarre ? Ouvre une « issue ».
- **13 programmes du guide ne se lancent que sur un ordinateur** : ils ouvrent une fenêtre Windows, utilisent Internet ou ont besoin d'un fichier à toi.
- **Les prix sont des estimations** en francs suisses.

Les batteries, le fer à souder et les moteurs peuvent blesser ou provoquer un incendie. Tu construis sous ta propre responsabilité.

## Modifier le projet

Il faut [Node.js](https://nodejs.org).

    npm install
    npm run construire   # refait L'Établi.html, index.html et site/
    npm run pieces       # refait les STL dans impression-3d/
    npm run moteur       # refait python-moteur.js
    npm test             # vérifie les leçons, les défis, les câblages et les programmes Python

La construction donne deux versions du même site. `L'Établi.html` contient tout et s'ouvre d'un double-clic. `index.html` est la version en ligne : elle pèse environ 0,6 Mo au départ au lieu de 8, et prend dans `site/` et `src/photos/` ce dont elle a besoin.

| Fichier | Contenu |
| --- | --- |
| `src/ecole.js`, `src/lecons.js`, `src/anims.js`, `src/blocs.js` | L'École : pages, textes, animations, programmation par blocs |
| `src/defis.js`, `src/fiches.js`, `src/progres.js` | Les défis et exercices libres, les fiches à imprimer, la sauvegarde |
| `src/premier.js`, `src/premier-montage.js` | Coucou, le premier robot |
| `src/pannes.js`, `src/mascotte.js` | La page Dépanner, puis Boulon, les sons et les animations de fête |
| `src/python/guide.json` | Le texte du guide Python |
| `src/python/exos.js` | Les exercices corrigés : consigne, départ, solution, contrôles |
| `src/python/robot-exos.js`, `src/python/robot.py`, `src/python/scene-robot.js` | Les exercices où l'on pilote un robot |
| `src/python/erreurs.js` | L'explication des erreurs de Python |
| `src/python/page.js`, `src/python/anims-py.js` | L'éditeur, le pas à pas, le correcteur, les animations |
| `src/python/lanceur.py`, `src/python/moteur.js` | Ce qui lance les programmes dans la page |
| `src/missions.js`, `src/composants.js`, `src/electricite.js`, `src/labo.js` | Le labo : câblages, composants, calcul du courant, écran |
| `src/projets.js`, `src/projets2.js`, `src/montages.js` | Les robots : textes, achats, câblage, code, cotes |
| `src/assemblage.js`, `src/monter.js`, `src/robots3d.js`, `src/modeles.js` | La 3D |
| `src/ia.js`, `src/exercices.js`, `src/guide.js` | L'IA, les exercices du guide, le lexique, la galerie |
| `pieces.mjs` | Les pièces à imprimer, dessinées par des cotes |
| `src/photos/`, `rendus/` | Les images, et de quoi les recalculer dans Blender |
| `langues/`, `traduction.mjs` | Les traductions |
| `tests/` | Les contrôles automatiques |

### Corriger ou ajouter une langue

Le code est écrit en français. À la construction, chaque phrase visible est remplacée par sa traduction, prise dans `langues/en.json`, `de.json`, `es.json` ou `it.json`. Les corrections relues à la main sont dans `langues/corrections.py` et passent avant. Pour corriger une phrase, ajoute-la là, lance `python langues/corrections.py`, puis `npm run construire`. Une phrase absente s'affiche en français. `node langues/manque.mjs en` liste ce qui manque, et `langues/ajouts.txt` contient les textes ajoutés depuis la version 5.

Pour traduire de nouveaux textes avec un modèle local ([LM Studio](https://lmstudio.ai)) :

    node langues/extraire.mjs unites.json
    python langues/traduire.py unites.json en,de,es,it
    python langues/verifier.py unites.json en,de,es,it   # liste les phrases douteuses

## Droits

Textes, dessins, modèles 3D et code de ce dossier sont originaux. Ils sont sous [licence MIT](LICENSE) : tu peux les utiliser, les modifier, les partager et même les vendre, à condition de garder le texte de la licence avec ta copie. Cela vaut aussi pour le guide Python, les images et les fichiers STL.

Les images des composants sont des rendus 3D faits pour ce projet, pas des photos : une pièce achetée peut avoir une autre couleur ou un autre brochage. Les composants d'autres auteurs, dont Python et three.js, sont dans [MENTIONS-TIERS.md](MENTIONS-TIERS.md). Les projets cités dans la galerie appartiennent à leurs auteurs : ils sont liés, jamais copiés. Les noms de marques servent seulement à désigner les produits.
