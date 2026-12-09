import { useEffect, useReducer } from 'react'

/**
 * useReducer + sauvegarde automatique dans le localStorage.
 * Recharger la page conserve la liste des participants et le tirage.
 *
 * @param {Function} reducer
 * @param {object} initialState
 * @param {string} storageKey
 * @param {(saved: unknown) => object} hydrate fonction de validation des données relues
 */
export function usePersistentReducer(reducer, initialState, storageKey, hydrate = (s) => s) {
  const [state, dispatch] = useReducer(reducer, initialState, (init) => {
    try {
      const raw = window.localStorage.getItem(storageKey)
      return raw ? hydrate(JSON.parse(raw)) : init
    } catch {
      return init // JSON corrompu ou stockage indisponible (navigation privée)
    }
  })

  useEffect(() => {
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(state))
    } catch {
      /* quota dépassé ou stockage bloqué : l'app reste utilisable sans persistance */
    }
  }, [storageKey, state])

  return [state, dispatch]
}
