// Imports directs (et non via l'index des stickers) pour éviter un import circulaire avec Character.jsx
import Kunoichi from './components/stickers/Kunoichi'
import NinjaCat from './components/stickers/NinjaCat'
import NinjaKid from './components/stickers/NinjaKid'
import Onigiri from './components/stickers/Onigiri'
import Sensei from './components/stickers/Sensei'

/**
 * Distribution des personnages
 * ============================
 * Chaque emplacement de l'appli affiche TON image si elle existe dans
 * `src/assets/personnages/` (png, webp, jpg, gif, svg ou avif, fond transparent conseillé),
 * sinon un ninja de remplacement dessiné en SVG.
 *
 *   files    : noms de fichiers essayés dans l'ordre, sans extension (le premier trouvé gagne)
 *   hat      : bonnet de Noël ajouté sur TON image, en % du sticker (null = pas de bonnet)
 *   fallback : sticker de remplacement + ses props et la position de son bonnet
 *
 * Exemple de bonnet : { top: '-12%', left: '26%', width: '48%', rotate: -12 }
 */

/** Images qui ont déjà leur propre liseré blanc de sticker : on n'en rajoute pas un second. */
export const OWN_BORDER = ['tsunade', 'gamabunta', 'kisame', 'crapauds']

const FALLBACKS = {
  kid: { component: NinjaKid, props: { wave: true }, hat: { top: '-5%', left: '22%', width: '51%', rotate: -8 } },
  sensei: { component: Sensei, props: {}, hat: { top: '-5%', left: '25%', width: '47%', rotate: -6 } },
  kunoichi: { component: Kunoichi, props: { fan: true }, hat: { top: '-8%', left: '23%', width: '50%', rotate: -10 } },
  cat: { component: NinjaCat, props: {}, hat: { top: '-12%', left: '27%', width: '46%', rotate: -6 } },
  onigiri: { component: Onigiri, props: {}, hat: { top: '-15%', left: '24%', width: '52%', rotate: -10 } },
}

// Tes stickers ont déjà leur bonnet de Noël : hat = null partout.
export const CAST = {
  heroLeft: { files: ['naruto'], hat: null, fallback: FALLBACKS.kid },
  heroRight: { files: ['jiraiya'], hat: null, fallback: FALLBACKS.sensei },
  step1: { files: ['tsunade'], hat: null, fallback: FALLBACKS.kunoichi },
  step2: { files: ['kisame'], hat: null, fallback: FALLBACKS.cat },
  step3: { files: ['shikamaru'], hat: null, fallback: FALLBACKS.kid },
  runner: { files: ['naruto-course', 'naruto'], hat: null, fallback: FALLBACKS.kid },
  final: { files: ['gamabunta'], hat: null, fallback: FALLBACKS.sensei },
  participants: { files: ['shikamaru'], hat: null, fallback: FALLBACKS.kunoichi },
  draw: { files: ['tsunade'], hat: null, fallback: FALLBACKS.cat },
  done: { files: ['naruto-ramen', 'naruto'], hat: null, fallback: FALLBACKS.onigiri },
  // invoqués dans la fumée quand le parchemin de mission se déroule
  summon: { files: ['crapauds'], hat: null, fallback: FALLBACKS.cat },
}
