import { C } from './kit'

/** Boulette de riz kawaii enveloppée de nori. */
export default function Onigiri({ className = '' }) {
  return (
    <svg viewBox="0 0 140 130" className={className} aria-hidden focusable="false">
      <path d="M70 6 C88 6 132 82 128 104 C124 124 16 124 12 104 C8 82 52 6 70 6 Z" fill={C.white} />
      <path d="M100 40 C114 64 126 88 126 100" stroke="#e8e8f0" strokeWidth="6" fill="none" strokeLinecap="round" />
      <path d="M46 92 H94 V124 Q70 128 46 124 Z" fill={C.greenDark} />
      <path d="M50 98 H90" stroke={C.green} strokeWidth="2" opacity="0.7" />
      <circle cx="55" cy="68" r="5" fill={C.ink} />
      <circle cx="85" cy="68" r="5" fill={C.ink} />
      <circle cx="56.5" cy="66.5" r="1.6" fill={C.white} />
      <circle cx="86.5" cy="66.5" r="1.6" fill={C.white} />
      <path d="M63 76 Q70 83 77 76" stroke={C.ink} strokeWidth="3" fill="none" strokeLinecap="round" />
      <ellipse cx="44" cy="78" rx="6" ry="4" fill={C.cheek} opacity="0.7" />
      <ellipse cx="96" cy="78" rx="6" ry="4" fill={C.cheek} opacity="0.7" />
    </svg>
  )
}
