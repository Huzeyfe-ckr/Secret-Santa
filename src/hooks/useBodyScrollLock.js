import { useEffect } from 'react'

let locks = 0

/**
 * Bloque le défilement de la page tant que `active` est vrai (modales, parchemin plein écran).
 * Compteur partagé : si deux fenêtres se superposent, fermer la première ne débloque pas la page.
 */
export function useBodyScrollLock(active = true) {
  useEffect(() => {
    if (!active) return
    locks += 1
    document.body.style.overflow = 'hidden'
    return () => {
      locks -= 1
      if (locks === 0) document.body.style.overflow = ''
    }
  }, [active])
}
