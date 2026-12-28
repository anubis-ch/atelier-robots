# L'Établi

**[Ouvrir le site](https://anubis-ch.github.io/atelier-robots/)** (open the website)

> **In English:** L'Établi ("The Workbench") is a free, offline website that teaches robotics to complete beginners. It includes 15 robot plans with parts lists, 3D-printable STL files, wiring and code, plus a wiring lab that explains your mistakes, 3D assembly and hands-on AI exercises. [Open it online](https://anubis-ch.github.io/atelier-robots/), or download `index.html` to use it offline: nothing to install. The site is in French. The plans are a first version and have not been built on real hardware yet. MIT licence: use it, change it, share it.

Quinze robots à construire soi-même, expliqués à quelqu'un qui n'a jamais soudé.

Ouvre [le site en ligne](https://anubis-ch.github.io/atelier-robots/), ou télécharge `L'Établi.html` et ouvre-le d'un double-clic. Rien à installer, et le fichier téléchargé marche sans Internet.

- **Débuter** : électricité, soudure, multimètre, servos, premier programme, impression 3D, lexique.
- **Robots** : quinze plans, à monter en 3D pièce par pièce, avec pièces, fichiers STL, servos, câblage, montage, code et pannes.
- **Labo** : 24 câblages à faire soi-même (9 leçons, 15 robots), avec messages d'erreur, multimètre et pannes à trouver.
- **IA** : des exercices où la machine apprend dans la page, et dix projets pour améliorer l'IA d'un robot.
- **Cartes** : neuf cartes en 3D, leurs broches, un quiz et un assemblage.
- **Projets ouverts** : 25 robots que d'autres construisent et partagent.
- **Comparer** : quelle carte pour quoi.

## État du projet

Les plans sont une première version. Les pièces 3D ont été contrôlées par ordinateur, pas encore imprimées. Les programmes n'ont pas encore tourné sur de vrais robots. Le labo calcule une électricité simplifiée : il apprend les bons réflexes, il ne remplace pas le multimètre. Les prix sont des estimations en francs suisses.

Les batteries, le fer à souder et les moteurs peuvent blesser ou provoquer un incendie. Tu construis sous ta propre responsabilité.

## Modifier

    npm install
    npm run pieces       # refait les STL dans impression-3d/
    npm run construire   # refait la page

| Fichier | Contenu |
| --- | --- |
| `src/projets.js`, `src/projets2.js` | Les robots : textes, achats, câblage, code |
| `src/montages.js` | Cotes, servos, montage et pannes des six premiers |
| `src/missions.js` | Les 24 câblages du labo |
| `src/composants.js` | Les composants : dessin, broches, comportement électrique |
| `src/electricite.js`, `src/labo.js` | Le calcul du courant, puis l'écran du labo |
| `src/assemblage.js`, `src/monter.js` | L'ordre des pièces, le montage 3D et l'essai des moteurs |
| `src/ia.js`, `src/exercices.js` | Les exercices d'IA, d'électricité et de soudure |
| `src/fiche.js`, `src/images.js` | La page d'un robot et ses images |
| `src/photos/`, `rendus/` | Les images du site, et de quoi les recalculer dans Blender |
| `src/guide.js` | Le guide, le lexique et la galerie |
| `pieces.mjs` | Les pièces à imprimer, dessinées par des cotes |
| `src/robots3d.js`, `src/modeles.js` | Les robots et les cartes en 3D |

## Droits

Textes, dessins, modèles 3D et code de ce dossier sont originaux. Ils sont sous [licence MIT](LICENSE) : tu peux les utiliser, les modifier, les partager et même les vendre, à condition de garder le texte de la licence avec ta copie. Cela vaut aussi pour les images et les fichiers STL.

Les images sont des rendus 3D faits pour ce projet, pas des photos : une pièce achetée peut avoir une autre couleur ou un autre brochage. Les composants d'autres auteurs sont dans `MENTIONS-TIERS.md`. Les projets cités dans la galerie appartiennent à leurs auteurs : ils sont liés, jamais copiés. Les noms de marques servent seulement à désigner les produits.
