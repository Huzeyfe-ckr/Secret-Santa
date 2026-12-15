import { shurikenPath } from './kit'

/**
 * Bûche de substitution (Kawarimi no jutsu) : le ninja touché disparaît dans la fumée
 * et laisse cette bûche à sa place… version bûche de Noël, avec du houx et un shuriken planté dedans.
 */
export default function Log({ className = '' }) {
  return (
    <svg viewBox="0 0 110 132" className={className} aria-hidden focusable="false">
      {/* branche coupée */}
      <path d="M78 60 L94 51 Q99 56 95 63 L78 72 Z" className="fill-wood" />
      <ellipse cx="95" cy="57" rx="3.5" ry="6" transform="rotate(-28 95 57)" className="fill-wood-cut" />

      {/* tronc */}
      <path d="M22 30 V112 Q22 124 50 124 Q78 124 78 112 V30 Z" className="fill-wood" />
      <path d="M64 30 V112 Q64 122 78 112 V30 Z" className="fill-wood-dark" opacity="0.35" />
      <g className="stroke-wood-dark" strokeWidth="2.4" strokeLinecap="round" opacity="0.7">
        <path d="M31 44 V70 M42 58 V98 M58 40 V62 M68 80 V108 M33 86 V112 M54 102 V116" />
      </g>

      {/* coupe du dessus : cernes du bois */}
      <ellipse cx="50" cy="30" rx="28" ry="10" className="fill-wood-cut" />
      <g fill="none" className="stroke-wood-dark" strokeWidth="1.4" opacity="0.5">
        <ellipse cx="50" cy="30" rx="19" ry="6.5" />
        <ellipse cx="50" cy="30" rx="10" ry="3.4" />
      </g>
      <circle cx="50" cy="30" r="1.6" className="fill-wood-dark" opacity="0.6" />

      {/* neige */}
      <path d="M23 28 C22 17 42 14 52 20 C58 15 72 17 72 24 C64 22 58 27 50 26 C40 24 31 31 23 28 Z" className="fill-white" />

      {/* houx */}
      <g transform="translate(30 42)">
        <ellipse rx="9" ry="4.2" transform="rotate(-30) translate(-6 0)" className="fill-leaf" />
        <ellipse rx="9" ry="4.2" transform="rotate(25) translate(7 0)" className="fill-leaf-dark" />
        <circle cx="-1" cy="-3" r="3.2" className="fill-seal-500" />
        <circle cx="4" cy="-1" r="3.2" className="fill-seal-650" />
        <circle cx="1" cy="2.5" r="3.2" className="fill-seal-500" />
      </g>

      {/* shuriken planté dans la bûche */}
      <g transform="rotate(18 54 84)">
        <path d={shurikenPath(54, 84, 13, 4)} className="fill-metal stroke-metal-dark" strokeWidth="2" strokeLinejoin="round" />
        <circle cx="54" cy="84" r="3" className="fill-metal-dark" />
      </g>
    </svg>
  )
}
