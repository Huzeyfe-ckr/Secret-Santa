/**
 * Identité « ninja » d'un participant : couleur de badge et rang,
 * tous deux dérivés de son identifiant (stables : ils ne changent pas si on supprime un autre nom).
 */

/** Couleurs des badges (classes Tailwind du thème, voir index.css). */
const BADGES = [
  'from-seal-lighter to-seal-dark',
  'from-flame-pale to-flame',
  'from-bamboo-lighter to-bamboo',
  'from-mist-light to-mist-dark',
  'from-sakura-pale to-sakura',
  'from-flame-lighter to-seal',
]

/** Rangs ninja, du débutant au chef de village. */
export const RANKS = ['Genin', 'Chûnin', 'Jônin', 'ANBU', 'Sannin', 'Kage']

/** Empreinte numérique stable d'un identifiant. */
function hash(id) {
  let h = 0
  for (const char of id) h = (h * 31 + char.charCodeAt(0)) >>> 0
  return h
}

export function badgeFor(id) {
  return BADGES[hash(id) % BADGES.length]
}

/** Rang ninja (décalé du badge pour que couleur et rang ne soient pas toujours liés). */
export function rankFor(id) {
  return RANKS[Math.floor(hash(id) / BADGES.length) % RANKS.length]
}

/** Initiale affichée dans le badge */
export function initialOf(name) {
  return name.trim().charAt(0).toLocaleUpperCase('fr') || '?'
}
