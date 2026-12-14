# Images des personnages

Les stickers de personnages sont des images détourées (fond transparent), recadrées et converties en webp.
L'appli leur ajoute automatiquement un contour blanc découpé, une ombre, les animations au scroll,
le flottement, le glisser-déposer à la souris… et la technique de substitution au toucher.

Elles sont importées directement dans [`src/cast.js`](../../cast.js), qui choisit l'emplacement de chacune.
Si un fichier manque ou est renommé, le build échoue tout de suite : pas d'image cassée en production.

| Fichier       | Où il apparaît                                                                   |
| ------------- | -------------------------------------------------------------------------------- |
| `naruto`      | accueil en bas à gauche, ninja qui saute sur les toits, message « tout est lu »  |
| `jiraiya`     | accueil, en bas à droite                                                         |
| `tsunade`     | « Comment ça marche » étape 1 + écran du tirage                                  |
| `kisame`      | « Comment ça marche », étape 2                                                   |
| `shikamaru`   | « Comment ça marche » étape 3 + qui dépasse du panneau « Qui rejoint le clan ? » |
| `gamabunta`   | apparition dans le nuage de fumée, bas de l'accueil                              |
| `crapauds`    | invoqués sur le parchemin quand le prénom secret apparaît                        |

Pour changer un personnage : remplace le fichier (même nom) ou ajoute un import dans `cast.js`.
`perso(image, true)` signale une image qui a déjà son propre liseré blanc : l'appli ne lui en ajoute pas un second.

> Les visuels officiels de Naruto sont protégés par le droit d'auteur : garde ce projet en local et ne publie pas ces images.
