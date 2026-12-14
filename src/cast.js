import crapauds from './assets/personnages/crapauds.webp'
import gamabunta from './assets/personnages/gamabunta.webp'
import jiraiya from './assets/personnages/jiraiya.webp'
import kisame from './assets/personnages/kisame.webp'
import naruto from './assets/personnages/naruto.webp'
import shikamaru from './assets/personnages/shikamaru.webp'
import tsunade from './assets/personnages/tsunade.webp'

/**
 * Distribution des personnages
 * ============================
 * Chaque emplacement de l'appli affiche une image de `src/assets/personnages/`.
 * Les imports sont directs : si un fichier manque, le build échoue tout de suite (pas d'image cassée).
 *
 *   ownBorder : l'image a déjà son propre liseré blanc de sticker → on n'en rajoute pas un second
 */
const perso = (src, ownBorder = false) => ({ src, ownBorder })

const NARUTO = perso(naruto)
const JIRAIYA = perso(jiraiya)
const TSUNADE = perso(tsunade, true)
const KISAME = perso(kisame, true)
const SHIKAMARU = perso(shikamaru)
const GAMABUNTA = perso(gamabunta, true)
const CRAPAUDS = perso(crapauds, true)

export const CAST = {
  heroLeft: NARUTO,
  heroRight: JIRAIYA,
  step1: TSUNADE,
  step2: KISAME,
  step3: SHIKAMARU,
  runner: NARUTO,
  final: GAMABUNTA,
  participants: SHIKAMARU,
  draw: TSUNADE,
  done: NARUTO,
  // invoqués dans la fumée quand le parchemin de mission se déroule
  summon: CRAPAUDS,
}
