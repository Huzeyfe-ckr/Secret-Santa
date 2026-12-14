import { useEffect, useRef } from 'react'

/**
 * Ref toujours à jour vers la dernière valeur reçue (souvent un callback du parent).
 * Permet de l'appeler depuis un effet ou une tâche asynchrone sans relancer l'effet
 * à chaque rendu du parent.
 */
export function useLatest(value) {
  const ref = useRef(value)
  useEffect(() => {
    ref.current = value
  })
  return ref
}
