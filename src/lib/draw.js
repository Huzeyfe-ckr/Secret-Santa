/**
 * Algorithme de tirage au sort du Secret Santa.
 *
 * Principe : on mélange les participants (Fisher–Yates), puis chacun offre
 * un cadeau à la personne qui le suit dans l'ordre mélangé ; le dernier
 * offre au premier. On obtient ainsi une grande boucle unique :
 *
 *   A → C → E → B → D → A
 *
 * Avantages :
 *  - personne ne peut tomber sur soi-même (le suivant est toujours un autre) ;
 *  - aucun « échange croisé » A ↔ B dès 3 participants ;
 *  - le tirage réussit du premier coup (pas de boucle « on recommence si… »).
 */

export const MIN_PARTICIPANTS = 3

/**
 * Mélange de Fisher–Yates : renvoie une COPIE mélangée du tableau.
 * @param {Array} items
 * @param {() => number} random générateur [0, 1[ (injectable pour les tests)
 */
export function shuffle(items, random = Math.random) {
  const result = [...items]
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1))
    ;[result[i], result[j]] = [result[j], result[i]]
  }
  return result
}

/**
 * Effectue le tirage.
 * @param {string[]} ids identifiants des participants
 * @param {() => number} random
 * @returns {Record<string, string>} dictionnaire { idOffrant: idDestinataire }
 */
export function drawAssignments(ids, random = Math.random) {
  if (new Set(ids).size !== ids.length) {
    throw new Error('Les identifiants des participants doivent être uniques.')
  }
  if (ids.length < MIN_PARTICIPANTS) {
    throw new Error(`Il faut au moins ${MIN_PARTICIPANTS} participants pour lancer le tirage.`)
  }

  const order = shuffle(ids, random)
  const assignments = {}
  order.forEach((giverId, index) => {
    assignments[giverId] = order[(index + 1) % order.length]
  })
  return assignments
}

/**
 * Vérifie qu'un tirage est cohérent : chaque participant offre exactement
 * un cadeau, en reçoit exactement un, et ne s'offre rien à lui-même.
 * Utilisé pour valider un tirage restauré depuis le localStorage.
 */
export function isValidDraw(ids, assignments) {
  if (!assignments || typeof assignments !== 'object') return false
  const givers = Object.keys(assignments)
  const receivers = Object.values(assignments)
  const idSet = new Set(ids)

  return (
    givers.length === ids.length &&
    givers.every((id) => idSet.has(id) && assignments[id] !== id) &&
    new Set(receivers).size === ids.length &&
    receivers.every((id) => idSet.has(id))
  )
}
