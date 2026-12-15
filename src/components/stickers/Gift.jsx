/** Paquet cadeau doré avec ruban et nœud rouges. */
export default function Gift({ className = '' }) {
  return (
    <svg viewBox="0 0 140 150" className={className} aria-hidden focusable="false">
      <rect x="18" y="62" width="104" height="80" rx="8" className="fill-gold" />
      <rect x="86" y="62" width="36" height="80" rx="8" className="fill-gold-dark" opacity="0.45" />
      <g className="fill-white" opacity="0.55">
        <circle cx="34" cy="80" r="3" /><circle cx="44" cy="118" r="3" /><circle cx="104" cy="84" r="3" />
        <circle cx="98" cy="126" r="3" /><circle cx="30" cy="132" r="2.5" />
      </g>
      <rect x="12" y="48" width="116" height="24" rx="6" className="fill-gold-light" />
      <rect x="60" y="48" width="20" height="94" className="fill-seal-500" />
      <rect x="18" y="92" width="104" height="14" className="fill-seal-500" />
      {/* nœud */}
      <path d="M70 48 C52 18 24 26 34 44 C40 54 58 52 70 48 Z" className="fill-seal-500 stroke-seal-650" strokeWidth="3" strokeLinejoin="round" />
      <path d="M70 48 C88 18 116 26 106 44 C100 54 82 52 70 48 Z" className="fill-seal-500 stroke-seal-650" strokeWidth="3" strokeLinejoin="round" />
      <circle cx="70" cy="47" r="8" className="fill-seal-650" />
    </svg>
  )
}
