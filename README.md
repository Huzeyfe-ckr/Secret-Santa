# 🎄🥷 Secret Santa — Édition ninja

Application web pour organiser un **Secret Santa en mode _Pass & Play_** : un seul téléphone circule de main en main,
chacun déroule son **parchemin de mission** et découvre en secret à qui il offre un cadeau.

> Mini-projet R5.DWeb-DI.05 — BUT MMI 3

**🔗 Démo en ligne : [huzeyfe-ckr.github.io/Secret-Santa](https://huzeyfe-ckr.github.io/Secret-Santa/)**

---

## ✨ Parcours

| Écran | Contenu |
| --- | --- |
| **1. Accueil** | Présentation animée au défilement : titre au pinceau, stickers de personnages (les toucher déclenche la « technique de substitution »), « Comment ça marche » en 3 ordres de mission. |
| **2. Le clan** | Ajout des participants (Entrée ou bouton), suppression, liste animée, état vide. Lancement bloqué sous 3 participants. |
| **3. Missions** | Mélange des parchemins, puis chacun touche son prénom et suit le parcours anti-spoiler. Vue organisateur protégée. |

**Parcours anti-spoiler** (pour chaque joueur) :

1. « Passe l'appareil à X » : X confirme que c'est bien lui et que personne ne regarde.
2. Le sceau se brise tout seul ; X tire le rouleau (ou le touche) pour dérouler le parchemin et le prénom apparaît.
3. « Mission acceptée » : le parchemin se roule, puis on passe au joueur suivant.

Le prénom n'est inséré dans la page qu'une fois le parchemin entièrement ouvert.

## 🧱 Stack

- **React 19** + **Vite**
- **Tailwind CSS v4** : tous les tokens (couleurs, polices, ombres, tailles, placements) sont déclarés dans
  [`src/index.css`](src/index.css) (`@theme` + `@utility`). Aucune valeur de style n'est écrite en dur dans les composants.
- **Motion** (`motion/react`) pour les animations
- **Lucide** pour les icônes, **Vitest** pour les tests

## 🧠 Logique

- **État global** : `useReducer` ([`santaReducer.js`](src/state/santaReducer.js)), sauvegardé dans le `localStorage`
  et validé à la relecture. Le reducer reste pur : le hasard est calculé dans `App.jsx`.
- **Validation des prénoms** ([`names.js`](src/lib/names.js)) : champ vide, longueur maximale, doublons insensibles à la casse
  (`Lucas` = `  LUCAS `), nombre maximal de participants. Message d'erreur accessible et secousse du champ.
- **Tirage** ([`draw.js`](src/lib/draw.js)) : mélange de Fisher–Yates, puis chacun offre au suivant et le dernier au premier.
  On obtient une seule boucle `A → C → E → B → D → A` : **personne ne se tire lui-même**, aucun échange croisé `A ↔ B`,
  et le tirage réussit du premier coup. Les tests vérifient 1 000 tirages de 3 à 30 participants.

## 🎬 Animations

- **Transitions d'écrans** : `AnimatePresence mode="wait"`.
- **Liste des participants** : entrée avec rebond, sortie, replacement des autres (`layout`).
- **Révélation** : talisman qui se déchire, rouleau à tirer au doigt (`drag`), nuage « Pouf ! » qui révèle le prénom, confettis.
- **Accueil** : animations au défilement (`useScroll` + `useTransform`), parallaxe, stickers qui se collent à l'écran.
- `prefers-reduced-motion` est respecté partout (`MotionConfig reducedMotion="user"`).

## 📱 Mobile & accessibilité

- Pensé d'abord pour le téléphone : bouton principal sous le pouce, modales qui se ferment en glissant vers le bas.
- Fond illustré recouvert d'un voile sombre sur tout le site, pour garder le texte lisible.
- Modales accessibles (`role="dialog"`, Échap, focus restauré), `aria-live` sur les messages.

## 🗂️ Architecture

```
src/
├── App.jsx            # choix de l'écran + transitions
├── index.css          # thème Tailwind (@theme) + utilitaires
├── cast.js            # images des personnages par emplacement
├── state/             # santaReducer (état global)
├── hooks/             # usePersistentReducer, useLatest, useBodyScrollLock
├── lib/               # draw, names, ninja (+ tests), easing, random, haptics
├── screens/           # LandingScreen, ParticipantsScreen, DrawScreen
└── components/
    ├── ui/            # Button, Modal, ConfirmModal, NinjaText
    ├── landing/       # sections de l'accueil
    ├── participants/  # formulaire, liste, badge
    ├── draw/          # parchemin, révélation, mélange, récapitulatif
    ├── decor/         # fond illustré, neige, fumée, lanternes
    └── stickers/      # stickers SVG et personnages
```

## 🚀 Lancer le projet

```bash
npm install
npm run dev     # serveur de développement
npm test        # tests unitaires
npm run build   # build de production (dist/)
```

**Déploiement** : à chaque push sur `main`, le workflow [`deploy.yml`](.github/workflows/deploy.yml) lance les tests,
construit le site et le publie sur **GitHub Pages**.

## 📷 Crédits

- Fond et stickers d'objets : illustrations originales dessinées en SVG pour le projet.
- Police « Ninja Naruto » : licence dans `src/assets/fonts/ninja-naruto/readme.txt`.
