# Images des personnages

Dépose ici tes propres images (PNG détouré **à fond transparent** de préférence ; webp, jpg, gif, svg et avif marchent aussi).
L'appli les transforme automatiquement en stickers : contour blanc découpé, ombre, animations au scroll,
flottement, glisser-déposer… et bonnet de Père Noël.

Le nom du fichier choisit l'emplacement (sans tenir compte des majuscules ni de l'extension) :

| Fichier            | Où il apparaît                                        |
| ------------------ | ----------------------------------------------------- |
| `naruto`           | accueil, en bas à gauche                              |
| `jiraiya`          | accueil, en bas à droite                              |
| `sakura`           | « Comment ça marche », étape 1                        |
| `kakashi`          | « Comment ça marche », étape 2 + écran du tirage      |
| `sasuke`           | « Comment ça marche », étape 3                        |
| `naruto-course`    | ninja qui saute sur les toits (sinon : `naruto`)      |
| `jiraiya-final`    | apparition dans la fumée, bas de page (sinon : `jiraiya`) |
| `hinata`           | écran « Qui rejoint le clan ? »                       |
| `kakashi-tirage`   | écran du tirage (sinon : `kakashi`)                   |
| `naruto-ramen`     | bandeau « Toutes les missions sont attribuées » (sinon : `naruto`) |

Tant qu'un fichier manque, un ninja de remplacement dessiné en SVG s'affiche à sa place.

Pour changer les noms de fichiers, ou régler la position du bonnet sur ton image (`top`, `left`, `width`, `rotate`),
modifie [`src/cast.js`](../../cast.js). `hat: null` retire le bonnet.

> Les visuels officiels de Naruto sont protégés par le droit d'auteur : garde ce projet en local et ne publie pas ces images.
