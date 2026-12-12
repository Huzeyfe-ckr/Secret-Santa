# Images des personnages

Dépose ici tes propres images (PNG détouré **à fond transparent** de préférence ; webp, jpg, gif, svg et avif marchent aussi).
L'appli les transforme automatiquement en stickers : contour blanc découpé, ombre, animations au scroll,
flottement, glisser-déposer… et bonnet de Père Noël.

Le nom du fichier choisit l'emplacement (sans tenir compte des majuscules ni de l'extension).
Répartition actuelle (modifiable dans [`src/cast.js`](../../cast.js)) :

| Fichier       | Où il apparaît                                                        |
| ------------- | --------------------------------------------------------------------- |
| `naruto`      | accueil en bas à gauche, ninja qui saute sur les toits, bandeau final |
| `jiraiya`     | accueil, en bas à droite                                              |
| `tsunade`     | « Comment ça marche » étape 1 + écran du tirage                       |
| `kisame`      | « Comment ça marche », étape 2                                        |
| `shikamaru`   | « Comment ça marche » étape 3 + qui dépasse du panneau « Qui rejoint le clan ? » |
| `gamabunta`   | apparition dans le nuage de fumée, bas de l'accueil                   |
| `crapauds`    | invoqués sur le parchemin quand le prénom secret apparaît             |

Les images ont été détourées (fond blanc retiré), recadrées et converties en webp.
`OWN_BORDER` dans `cast.js` liste celles qui ont déjà leur liseré blanc (dont `crapauds`) : l'appli ne leur en ajoute pas un second.

Tant qu'un fichier manque, un ninja de remplacement dessiné en SVG s'affiche à sa place.

Tes stickers ont déjà leur bonnet, donc `hat: null` partout. Pour en ajouter un sur une nouvelle image,
renseigne `hat: { top, left, width, rotate }` dans [`src/cast.js`](../../cast.js).

> Les visuels officiels de Naruto sont protégés par le droit d'auteur : garde ce projet en local et ne publie pas ces images.
