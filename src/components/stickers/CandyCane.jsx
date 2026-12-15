const CANE = 'M54 176 V60 A24 24 0 0 0 6 60 V72'

/** Sucre d'orge rayé avec un nœud vert. */
export default function CandyCane({ className = '' }) {
  return (
    <svg viewBox="0 0 70 190" className={className} aria-hidden focusable="false">
      <path d={CANE} className="stroke-white" strokeWidth="16" strokeLinecap="round" fill="none" />
      <path d={CANE} className="stroke-seal-500" strokeWidth="16" strokeDasharray="9 11" fill="none" />
      <path d="M54 112 C40 96 30 108 38 116 C44 122 54 116 54 112 C68 96 78 108 70 116 C64 122 54 116 54 112 Z" className="fill-leaf" />
      <path d="M50 114 L44 134 M58 114 L64 134" className="stroke-leaf" strokeWidth="5" strokeLinecap="round" />
      <circle cx="54" cy="113" r="5" className="fill-leaf-dark" />
    </svg>
  )
}
