import { C, starPath } from './kit'

/** Étoile dorée souriante. */
export default function StarSticker({ className = '' }) {
  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden focusable="false">
      <path d={starPath(60, 64, 54, 24)} fill={C.gold} stroke={C.goldDark} strokeWidth="5" strokeLinejoin="round" />
      <path d="M46 62 Q50 57 54 62 M66 62 Q70 57 74 62" stroke={C.dark} strokeWidth="3" strokeLinecap="round" fill="none" />
      <path d="M52 72 Q60 80 68 72" stroke={C.dark} strokeWidth="3" strokeLinecap="round" fill="none" />
      <circle cx="44" cy="70" r="4" fill={C.cheek} opacity="0.8" />
      <circle cx="76" cy="70" r="4" fill={C.cheek} opacity="0.8" />
    </svg>
  )
}
