import { useId } from 'react'

/** Parchemin roulé et scellé en SVG (logo, tuiles, mélange). */
export default function ScrollMark({ className = '' }) {
  const id = useId().replace(/:/g, '')
  return (
    <svg viewBox="0 0 64 44" className={className} aria-hidden focusable="false">
      <defs>
        <linearGradient id={`${id}-roll`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" className="stop-paper-50" />
          <stop offset="0.55" className="stop-roll-light" />
          <stop offset="1" className="stop-roll-dark" />
        </linearGradient>
      </defs>
      {/* manches en bois */}
      <rect x="1" y="17" width="10" height="10" rx="3" className="fill-wood-dark" />
      <rect x="53" y="17" width="10" height="10" rx="3" className="fill-wood-dark" />
      {/* rouleau */}
      <rect x="7" y="8" width="50" height="28" rx="6" fill={`url(#${id}-roll)`} />
      <ellipse cx="9" cy="22" rx="4" ry="13.5" className="fill-roll-end" />
      <ellipse cx="9" cy="22" rx="2" ry="7" className="fill-paper-400" />
      <path d="M14 13 H52" className="stroke-white" strokeWidth="2.4" strokeLinecap="round" opacity="0.7" />
      {/* bande et sceau vermillon */}
      <rect x="28" y="8" width="8" height="28" className="fill-seal-500" />
      <circle cx="32" cy="22" r="7.5" className="fill-seal-600 stroke-paper-50" strokeWidth="1.4" />
      <path d="M32 16.8 L33.4 20.6 L37.2 22 L33.4 23.4 L32 27.2 L30.6 23.4 L26.8 22 L30.6 20.6 Z" className="fill-paper-50" />
    </svg>
  )
}
