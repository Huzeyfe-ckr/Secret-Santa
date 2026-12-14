/**
 * Petit retour haptique sur mobile (API Vibration : Android/Chrome).
 * Sans support (iOS Safari, ordinateur), l'appel est simplement ignoré.
 * @param {number | number[]} pattern durée en ms, ou alternance vibration / pause
 */
export function vibrate(pattern) {
  try {
    navigator.vibrate?.(pattern)
  } catch {
    /* certaines WebViews lèvent une erreur au lieu d'ignorer l'appel */
  }
}
