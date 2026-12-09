# 🎅 Secret Santa — La Poste du Pôle Nord

Single Page Application pour organiser un **Secret Santa en mode _Pass & Play_** : un seul appareil
circule de main en main, chacun ouvre son enveloppe et découvre en secret à qui il offre un cadeau.

> Mini-projet R5.DWeb-DI.05 — BUT MMI 3

**Démo en ligne :** _à compléter après déploiement (GitHub Pages ou Vercel)_

---

## ✨ Fonctionnalités

| Écran | Contenu |
| --- | --- |
| **1. Accueil** | Identité « Poste du Pôle Nord » (nuit polaire, aurores, neige, sapins), titre animé lettre par lettre, boules de Noël qui se balancent, tampon postal rotatif, CTA. |
| **2. Participants** | Ajout par **Entrée** ou bouton, refus des champs vides et des **doublons insensibles à la casse** (`Lucas` = `lucas` = `  LUCAS `), suppression d'un nom, liste animée (entrée/sortie/réorganisation), état vide, lancement bloqué sous 3 participants. |
| **3. Tirage & révélation** | Animation de mélange, grille d'enveloppes scellées, parcours anti-spoiler en 3 temps (passer l'appareil → ouvrir l'enveloppe → refermer), progression, vue organisateur protégée par une modale « Attention aux spoilers ». |

Bonus :

- 💾 **Persistance** `localStorage` : liste, tirage et enveloppes déjà ouvertes survivent à un rechargement (données relues puis **validées** avant usage).
- 📱 **Responsive mobile-first** : barre d'action fixée sous le pouce, modales en _bottom sheet_ sur mobile, testé de 320 px à 1280 px.
- ♿ **Accessibilité** : `role="dialog"`, focus piégé et restauré dans les modales, fermeture par Échap, messages d'erreur `role="alert"`, `aria-live` sur les compteurs, respect de `prefers-reduced-motion`.
- 🔁 Refaire le tirage, modifier les participants, nouvelle partie (toutes ces actions sont confirmées).

## 🧱 Stack

- **React 19** + **Vite**
- **Tailwind CSS v4** — thème personnalisé déclaré dans `@theme` ([`src/index.css`](src/index.css)) : palettes `night`, `frost`, `gold`, `holly`, `pine`, `paper`, polices, ombres + utilitaires maison (`text-gilded`, `airmail`, `frosted`…)
- **Motion** (`motion/react`) pour toutes les animations clés
- **Lucide** pour les icônes, **Fraunces** + **Manrope** (Fontsource, hébergées localement)
- **Vitest** pour les tests unitaires de la logique

## 🗂️ Architecture

```
src/
├── App.jsx                     # routage entre écrans + transitions (AnimatePresence)
├── index.css                   # thème Tailwind (@theme) + utilitaires
├── state/santaReducer.js       # état global (useReducer) + hydratation sécurisée
├── hooks/usePersistentReducer.js  # useReducer synchronisé avec localStorage
├── lib/
│   ├── draw.js                 # algorithme de tirage + vérification  (+ draw.test.js)
│   ├── names.js                # validation des prénoms               (+ names.test.js)
│   └── palette.js              # couleurs des avatars « boules de Noël »
├── screens/
│   ├── LandingScreen.jsx       # écran 1
│   ├── ParticipantsScreen.jsx  # écran 2
│   └── DrawScreen.jsx          # écran 3
└── components/
    ├── Header.jsx              # logo + indicateur d'étapes
    ├── ui/                     # Button, Modal, ConfirmModal (design system)
    ├── decor/                  # NightSky, Snowfall, PineHills, Postmark, HangingOrnament, EnvelopeMark
    ├── participants/           # ParticipantForm, ParticipantList, Bauble
    └── draw/                   # Envelope, RevealOverlay, ShuffleIntro, NameTile, RecapModal, ConfettiBurst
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
- **Accueil** : titre lettre par lettre (variants + `staggerChildren`), ornements à ressort, reflet sur le CTA, aurores, étoiles, neige.
- **Liste** : `AnimatePresence mode="popLayout"` + `layout` pour l'entrée, la sortie et le replacement des étiquettes ; secousse du champ en cas d'erreur (`useAnimate`).
- **Mélange** : enveloppes qui virevoltent via keyframes.
- **Révélation** : timeline `useAnimate` en 4 temps — le sceau saute, le rabat pivote en 3D (`rotateX`), la lettre glisse hors de l'enveloppe puis passe devant en ressort ; confettis ; fermeture inverse.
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
# Secret-Santa
