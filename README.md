# 🎄🥷 Secret Santa — Édition ninja

Single Page Application pour organiser un **Secret Santa en mode _Pass & Play_**, dans un village ninja sous la neige :
un seul appareil circule de main en main, chacun brise le sceau de son **parchemin de mission** et découvre
en secret à qui il offre un cadeau.

> Mini-projet R5.DWeb-DI.05 — BUT MMI 3

**Démo en ligne :** _à compléter après déploiement (GitHub Pages ou Vercel)_

---

## ✨ Fonctionnalités

| Écran | Contenu |
| --- | --- |
| **1. Accueil** | Fond fixe : **le village de Konoha sous la neige** (image fournie, assombrie en ambiance nuit, légère parallaxe), neige animée par-dessus ; titre écrit lettre par lettre au pinceau, lanternes en papier qui se balancent, sapin, cadeaux et personnages en stickers. Puis sections animées **au scroll** avec des **stickers** illustrés : « Comment ça marche » en **ordres de mission qui s'empilent** au défilement, ninja qui livre un cadeau en courant de toit en toit, apparition dans un nuage de fumée, CTA. |
| **2. Le clan (participants)** | Ajout par **Entrée** ou bouton, refus des champs vides et des **doublons insensibles à la casse** (`Lucas` = `lucas` = `  LUCAS `), suppression d'un nom, liste animée (entrée/sortie/réorganisation), état vide, lancement bloqué sous 3 participants. |
| **3. Missions (tirage & révélation)** | Mélange des parchemins dans un nuage de fumée, grille de parchemins scellés, parcours anti-spoiler en 3 temps (passer l'appareil → déchirer le talisman et **tirer le rouleau** pour dérouler le parchemin, le prénom est invoqué dans la fumée → le rouler), progression, vue organisateur protégée par une modale « Attention aux spoilers ». |

Bonus :

- 💾 **Persistance** `localStorage` : liste, tirage et parchemins déjà lus survivent à un rechargement (données relues puis **validées** avant usage).
- 📱 **Pensé pour le mobile** : barre d'action fixée sous le pouce, modales en _bottom sheet_, tailles de titres et de stickers adaptées aux petits écrans ; testé à 320, 360 et 390 px (et jusqu'à 1280 px).
- ♿ **Accessibilité** : `role="dialog"`, focus piégé et restauré dans les modales, fermeture par Échap, messages d'erreur `role="alert"`, `aria-live` sur les compteurs, respect de `prefers-reduced-motion`.
- 🔁 Refaire le tirage, modifier les participants, nouvelle partie (toutes ces actions sont confirmées).

## 🧱 Stack

- **React 19** + **Vite**
- **Tailwind CSS v4** — thème personnalisé déclaré dans `@theme` ([`src/index.css`](src/index.css)) : palettes `night`, `mist`, `flame`, `seal`, `bamboo`, `sakura`, `paper`, polices, ombres + utilitaires maison (`text-blaze`, `ink-outline`, `glass`, `paper-grain`, `sticker`…)
- **Motion** (`motion/react`) pour toutes les animations clés
- **Lucide** pour les icônes ; polices hébergées localement : **Ninja Naruto** (titres, fichier `.ttf` d'origine dans `src/assets/fonts/ninja-naruto/` avec sa licence), **Kaushan Script** (écriture des parchemins), **Manrope** (texte) et **Shojumaru** en secours (Fontsource)
- **Accents avec une police ASCII** : Ninja Naruto ne contient aucun accent et sa licence interdit de la modifier. Le composant `NinjaText` affiche la lettre de base et pose l'accent par-dessus en pseudo-élément, dessiné avec un signe de la police elle-même (`` ` `` retourné pour l'aigu, `^`, deux points pour le tréma, virgule pour la cédille) ; ’ et … deviennent ' et ... ; le texte d'origine reste lu par les lecteurs d'écran.
- **Vitest** pour les tests unitaires de la logique

## 🎨 Stickers & personnages

**Tes propres images de personnages** : dépose-les dans [`src/assets/personnages/`](src/assets/personnages/LISEZ-MOI.md)
(`naruto.png`, `jiraiya.png`, `kakashi.png`…). Vite les indexe au build (`import.meta.glob`) et le composant
[`Character`](src/components/stickers/Character.jsx) les affiche comme des stickers (contour découpé, animations, bonnet de
Noël). La correspondance fichier → emplacement et la position des bonnets se règlent dans [`src/cast.js`](src/cast.js).
Sans image, chaque emplacement affiche un ninja de remplacement dessiné en SVG.

Les autres illustrations sont **dessinées en SVG dans le projet** ([`src/components/stickers`](src/components/stickers)) :
ninjas de remplacement (apprenti, vieux maître, kunoichi, chat ninja), bonnet de Père Noël (pompon qui se balance), sapin,
cadeau, sucre d'orge, bol de ramen, shuriken, kunai, panneau des missions ; décor : lanternes, toits enneigés.
Le liseré blanc « découpé » vient de l'utilitaire Tailwind `sticker` (plusieurs `drop-shadow` empilés), déclaré dans
[`src/index.css`](src/index.css) : il épouse la forme de n'importe quelle image à fond transparent.

## 🗂️ Architecture

```
src/
├── App.jsx                     # routage entre écrans + transitions (AnimatePresence)
├── cast.js                     # emplacements des personnages (fichier image → sticker, bonnet)
├── assets/personnages/         # tes images de personnages (voir LISEZ-MOI.md)
├── index.css                   # thème Tailwind (@theme) + utilitaires
├── state/santaReducer.js       # état global (useReducer) + hydratation sécurisée
├── hooks/usePersistentReducer.js  # useReducer synchronisé avec localStorage
├── lib/
│   ├── draw.js                 # algorithme de tirage + vérification  (+ draw.test.js)
│   ├── names.js                # validation des prénoms               (+ names.test.js)
│   └── palette.js              # couleurs des avatars « têtes de ninja »
├── screens/
│   ├── LandingScreen.jsx       # écran 1
│   ├── ParticipantsScreen.jsx  # écran 2
│   └── DrawScreen.jsx          # écran 3
└── components/
    ├── Header.jsx              # logo + indicateur d'étapes
    ├── ui/                     # Button, Modal, ConfirmModal (design system)
    ├── decor/                  # NightSky (fond Konoha), Snowfall, Lantern, SealStamp, ScrollMark, roofs
    ├── stickers/               # Character (images perso), SantaHat, illustrations SVG + wrapper Sticker
    ├── landing/                # sections de l'accueil : Hero, HowItWorks (+ LanternString), RooftopRun, FinalCall
    ├── participants/           # ParticipantForm, ParticipantList, NinjaBadge
    └── draw/                   # MissionScroll, RevealOverlay, ShuffleIntro, NameTile, RecapModal, ConfettiBurst
```

Le **reducer reste pur** : le hasard du tirage est calculé dans `App.jsx` puis transmis dans l'action `SET_DRAW`.
Toute modification de la liste invalide automatiquement le tirage en cours.

## 🎲 Algorithme de tirage

1. Mélange de **Fisher–Yates** des participants.
2. Chacun offre à la personne **suivante** dans l'ordre mélangé, le dernier offre au premier.

On obtient une **boucle unique** `A → C → E → B → D → A` :

- personne ne peut tomber sur soi-même ;
- aucun échange croisé `A ↔ B` (dès 3 participants) ;
- le tirage réussit du premier coup, sans boucle « on recommence tant que… ».

`isValidDraw()` vérifie qu'un tirage est cohérent (utilisé aussi pour les données relues du `localStorage`).
Les tests lancent 1 000 tirages de 3 à 30 participants.

## 🎬 Animations (Motion)

- **Transitions d'écrans** : `AnimatePresence mode="wait"`.
- **Accueil** : fond de Konoha qui recule à l'ouverture puis suit le défilement en parallaxe, titre lettre par lettre (variants + `staggerChildren`), lanternes à ressort qui rayonnent, nuages qui dérivent, neige, pompons des bonnets qui se balancent, reflet sur le CTA.
- **Animations au scroll** (`useScroll` + `useTransform`) :
  - le contenu du hero s'estompe et recule pendant que les stickers défilent en **parallaxe** ;
  - la **guirlande de lanternes** se tend (`pathLength`) et les lanternes s'allument une à une ;
  - un **ninja court de toit en toit** au-dessus du village enneigé : trois bonds en arc (`useTransform` avec une fonction), un salto au milieu, suivi de ses **images rémanentes** ;
  - un **nuage de fumée** enfle (« Pouf ! ») et le vieux maître apparaît quand il se dissipe.
- **Ordres de mission empilés** : chaque étape est une carte `sticky` ; la suivante vient se poser dessus pendant que la carte recouverte recule (`scale`), s'assombrit et son perso s'efface. Le timing est piloté par `useScroll` sur un intercalaire non sticky placé après chaque carte (repère fiable, contrairement à un élément sticky), et le sceau kanji (壱 弐 参) se tamponne à l'arrivée.
- **Stickers** (`whileInView`) : ils « se collent » avec un rebond en entrant dans l'écran, flottent, se soulèvent au survol et peuvent être tirés à la souris (`drag` + `dragSnapToOrigin`).
- **Liste** : `AnimatePresence mode="popLayout"` + `layout` pour l'entrée, la sortie et le replacement des étiquettes ; secousse du champ en cas d'erreur (`useAnimate`).
- **Mélange** : parchemins qui virevoltent via keyframes, puis se posent dans un nuage de fumée.
- **Révélation interactive** (`MissionScroll`, pensée pour le pouce) :
  1. un talisman 封 lie les deux rouleaux : le toucher le **déchire en deux** (animation de sortie `AnimatePresence` + variants, étincelles) ;
  2. on **tire le rouleau du bas** (ou son gland) : `drag="y"` sur un `useMotionValue` qui pilote à la fois la hauteur du papier (`useTransform`) et les rainures du rouleau qui défilent (il « tourne ») ; relâché au-delà de 42 % ou d'un geste vif, il finit de se dérouler, sinon il remonte en ressort. Une main fantôme et une piste en pointillés montrent le geste ; un simple toucher ou la touche Entrée déroule aussi ;
  3. le nuage qui cachait le prénom **explose** (« Pouf ! », couronne de fumée, secousse et vibration du téléphone) : le prénom apparaît net depuis le flou, le tampon 秘 est apposé et **les crapauds sont invoqués** sur le rouleau ; confettis de Noël ;
  4. « je roule » : les crapauds disparaissent dans la fumée, le nuage recouvre le prénom, le parchemin s'enroule et le talisman revient.
  Le prénom n'est inséré dans le DOM qu'une fois le parchemin entièrement ouvert (anti-spoiler, même en tirant à moitié).
- **Micro-interactions** : `whileHover` / `whileTap` sur les boutons et tuiles, barre de progression, pastilles du minimum de participants.

`MotionConfig reducedMotion="user"` + `useReducedMotion` : les séquences deviennent instantanées si l'utilisateur le demande.

## 🚀 Lancer le projet

```bash
npm install
npm run dev       # serveur de développement
npm test          # tests unitaires (Vitest)
npm run build     # build de production dans dist/
npm run preview   # prévisualiser le build
```

## 🌍 Déploiement

`vite.config.js` utilise `base: './'` : le même build fonctionne à la racine (Vercel) comme dans un sous-dossier (GitHub Pages).

**GitHub Pages** — le workflow [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) teste, construit et publie à chaque push sur `main`.
Activer une fois : _Settings → Pages → Source : GitHub Actions_.

**Vercel** — importer le dépôt, preset « Vite » détecté automatiquement (build `npm run build`, sortie `dist`).
