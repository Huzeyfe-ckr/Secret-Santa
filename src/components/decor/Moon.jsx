import OutlineFilter from './OutlineFilter'

function MoonShape({ cx, cy, r }) {
  return (
    <g filter="url(#moon-outline)">
      {/* bonnet de Noël */}
      <path
        d={`M${cx - 54} ${cy - 34} Q${cx - 34} ${cy - 122} ${cx + 44} ${cy - 120} Q${cx + 22} ${cy - 92} ${cx + 36} ${cy - 54} Z`}
        className="fill-seal"
      />
      <circle cx={cx} cy={cy} r={r} className="fill-paper-pale" />
      {/* cratères */}
      <circle cx={cx + 30} cy={cy - 24} r="9" className="fill-paper-light" />
      <circle cx={cx + 36} cy={cy + 22} r="6" className="fill-paper-light" />
      <circle cx={cx - 34} cy={cy + 30} r="5" className="fill-paper-light" />
      {/* bord blanc du bonnet + pompon */}
      <rect x={cx - 62} y={cy - 62} width="100" height="24" rx="12" transform={`rotate(-16 ${cx - 12} ${cy - 50})`} className="fill-snow" />
      <circle cx={cx + 46} cy={cy - 120} r="14" className="fill-snow" />
      {/* visage endormi */}
      <g className="stroke-ink" strokeWidth="4" strokeLinecap="round" fill="none">
        <path d={`M${cx - 26} ${cy + 2} q9 8 18 0`} />
        <path d={`M${cx + 8} ${cy + 2} q9 8 18 0`} />
        <path d={`M${cx - 8} ${cy + 22} q8 6 16 0`} />
      </g>
      <circle cx={cx - 30} cy={cy + 18} r="8" className="fill-sakura-light" opacity="0.8" />
      <circle cx={cx + 30} cy={cy + 18} r="8" className="fill-sakura-light" opacity="0.8" />
    </g>
  )
}

/**
 * Lune endormie coiffée d'un bonnet de Noël, façon autocollant.
 * Dessinée à part du ciel pour être placée par un utilitaire responsive (scene-moon, index.css)
 * sans passer derrière le titre.
 */
export default function Moon({ className = '' }) {
  return (
    <svg viewBox="880 12 150 216" className={`text-chalk ${className}`} aria-hidden focusable="false">
      <defs>
        <OutlineFilter id="moon-outline" width={3.5} shadow={5} />
      </defs>
      <MoonShape cx={960} cy={160} r={58} />
    </svg>
  )
}
