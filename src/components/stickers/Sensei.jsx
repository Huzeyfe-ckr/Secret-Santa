import { motion, useReducedMotion } from 'motion/react'
import { C } from './kit'

/**
 * Vieux maître (personnage original) : crâne chauve, sourcils broussailleux,
 * longue barbe qui ondule, robe vert mousse, bâton de bambou et parchemin.
 */
export default function Sensei({ className = '' }) {
  const reduce = useReducedMotion()
  return (
    <svg viewBox="0 0 220 250" className={className} aria-hidden focusable="false">
      {/* bâton de bambou */}
      <rect x="168" y="40" width="12" height="200" rx="6" fill={C.bamboo} />
      <path d="M168 84 H180 M168 134 H180 M168 184 H180" stroke={C.bambooDark} strokeWidth="3" />
      <path d="M180 60 Q196 52 200 40 Q186 46 180 56 Z" fill={C.green} />

      {/* sandales */}
      <rect x="66" y="228" width="36" height="10" rx="5" fill={C.woodDark} />
      <rect x="112" y="228" width="36" height="10" rx="5" fill={C.woodDark} />

      {/* robe */}
      <path d="M62 140 Q107 124 152 140 L164 230 Q107 240 50 230 Z" fill={C.green} />
      <path d="M140 134 L152 140 L164 230 Q152 233 142 234 Z" fill={C.greenDark} opacity="0.5" />
      <path d="M84 136 L107 178 L130 136" fill={C.paper} />
      <path d="M86 136 L107 174 L128 136" stroke={C.greenDark} strokeWidth="2" fill="none" />
      <rect x="58" y="176" width="100" height="14" fill={C.plum} />
      <rect x="98" y="172" width="18" height="22" rx="3" fill={C.plumDark} />

      {/* manches et mains */}
      <path d="M66 150 Q40 172 50 200 L80 196 Q72 176 82 160 Z" fill={C.green} />
      <path d="M148 150 Q170 160 168 186 L150 190 Q150 172 138 164 Z" fill={C.green} />
      <circle cx="170" cy="182" r="10" fill={C.skin} />
      <circle cx="62" cy="198" r="10" fill={C.skin} />
      {/* parchemin dans la main gauche */}
      <g transform="rotate(-18 50 200)">
        <rect x="22" y="192" width="56" height="16" rx="8" fill={C.paper} />
        <rect x="44" y="192" width="8" height="16" fill={C.red} />
        <ellipse cx="22" cy="200" rx="4" ry="8" fill={C.paperShade} />
      </g>

      {/* tête */}
      <circle cx="58" cy="96" r="10" fill={C.skinShade} />
      <circle cx="156" cy="96" r="10" fill={C.skinShade} />
      <circle cx="107" cy="88" r="48" fill={C.skin} />
      <ellipse cx="88" cy="58" rx="16" ry="9" fill={C.white} opacity="0.55" transform="rotate(-20 88 58)" />
      <path d="M90 52 Q107 46 124 52" stroke={C.skinShade} strokeWidth="2.5" fill="none" strokeLinecap="round" />

      {/* barbe (ondule doucement) */}
      <motion.g
        style={{ originX: '50%', originY: '0%' }}
        animate={reduce ? undefined : { rotate: [-3, 3], skewX: [-2, 2] }}
        transition={{ duration: 2.4, repeat: Infinity, repeatType: 'mirror', ease: 'easeInOut' }}
      >
        <path d="M68 104 Q66 150 98 184 Q106 196 104 212 Q124 196 120 184 Q148 150 146 104 Q128 126 107 126 Q86 126 68 104 Z" fill={C.beard} />
        <path d="M92 140 Q100 160 102 180 M118 140 Q114 160 112 176" stroke={C.beardShade} strokeWidth="2.5" fill="none" strokeLinecap="round" />
      </motion.g>
      {/* moustache */}
      <path d="M107 112 C96 102 76 104 70 120 C84 126 98 122 107 114 Z" fill={C.beard} stroke={C.beardShade} strokeWidth="1.5" />
      <path d="M107 112 C118 102 138 104 144 120 C130 126 116 122 107 114 Z" fill={C.beard} stroke={C.beardShade} strokeWidth="1.5" />
      <circle cx="107" cy="104" r="6" fill={C.skinShade} />
      {/* yeux fermés, sourcils broussailleux */}
      <path d="M82 92 Q89 98 96 92 M118 92 Q125 98 132 92" stroke={C.ink} strokeWidth="3.2" strokeLinecap="round" fill="none" />
      <path d="M70 84 Q80 70 98 80 Q88 78 80 90 Z M144 84 Q134 70 116 80 Q126 78 134 90 Z" fill={C.beard} stroke={C.beardShade} strokeWidth="1.2" />
      <circle cx="78" cy="102" r="5" fill={C.cheek} opacity="0.6" />
      <circle cx="136" cy="102" r="5" fill={C.cheek} opacity="0.6" />
    </svg>
  )
}
