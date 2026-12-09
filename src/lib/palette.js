/**
 * Couleurs des badges « ninja » attribués aux participants.
 * Chaque entrée référence des classes Tailwind du thème (voir index.css).
 */
export const BADGES = [
  'from-seal-300 to-seal-600',
  'from-flame-200 to-flame-500',
  'from-bamboo-300 to-bamboo-500',
  'from-mist-200 to-mist-400',
  'from-sakura-200 to-sakura-400',
  'from-flame-300 to-seal-500',
]

/** Couleur stable dérivée de l'identifiant (ne change pas si on supprime un nom). */
export function badgeFor(id) {
  let hash = 0
  for (const char of id) hash = (hash * 31 + char.charCodeAt(0)) >>> 0
  return BADGES[hash % BADGES.length]
}

/** Initiale affichée dans le badge */
export function initialOf(name) {
  return name.trim().charAt(0).toLocaleUpperCase('fr') || '?'
}
