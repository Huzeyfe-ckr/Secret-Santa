/**
 * Règles de validation des prénoms saisis.
 */

export const MAX_NAME_LENGTH = 24
export const MAX_PARTICIPANTS = 30

/** Supprime les espaces superflus : "  jean   paul " → "jean paul" */
export function normalizeName(raw) {
  return String(raw ?? '').trim().replace(/\s+/g, ' ')
}

/** Met une majuscule à la première lettre : "lucas" → "Lucas" */
export function capitalize(name) {
  return name.charAt(0).toLocaleUpperCase('fr') + name.slice(1)
}

/** Clé de comparaison insensible à la casse : "LUCAS" et "lucas" → "lucas" */
export function nameKey(raw) {
  return normalizeName(raw).toLocaleLowerCase('fr')
}

/**
 * Valide un prénom avant de l'ajouter à la liste.
 * @param {string} raw saisie brute
 * @param {{ name: string }[]} participants liste actuelle
 * @returns {{ ok: true, name: string } | { ok: false, error: string }}
 */
export function validateName(raw, participants) {
  const name = normalizeName(raw)

  if (!name) {
    return { ok: false, error: 'Le prénom ne peut pas être vide.' }
  }
  if (name.length > MAX_NAME_LENGTH) {
    return { ok: false, error: `${MAX_NAME_LENGTH} caractères maximum, le parchemin est petit !` }
  }
  const duplicate = participants.find((p) => nameKey(p.name) === nameKey(name))
  if (duplicate) {
    return { ok: false, error: `« ${duplicate.name} » participe déjà au tirage.` }
  }
  if (participants.length >= MAX_PARTICIPANTS) {
    return { ok: false, error: `Le clan est complet : ${MAX_PARTICIPANTS} participants maximum.` }
  }

  return { ok: true, name: capitalize(name) }
}
