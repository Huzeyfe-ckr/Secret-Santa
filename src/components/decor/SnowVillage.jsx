import OutlineFilter from './OutlineFilter'
import { shurikenPath } from '../stickers/kit'

/*
 * Village ninja sous la neige, dessiné façon autocollant (aplats, liseré blanc, ombre).
 * viewBox 1600 × 500 ancré en bas et recadré en « cover » : sur téléphone on voit la bande
 * centrale (x ≈ 525 → 1075 : pagode, maisons, bonhomme de neige), le reste s'ajoute sur grand écran.
 */

const GROUND = 430 // ligne du sol enneigé
const CX = 800 // axe de la pagode

/* ---------- Montagnes ---------- */

// [début, sommet x, sommet y, fin]
const MOUNTAINS = [
  [-60, 250, 200, 560],
  [1150, 1390, 190, 1700],
  [420, 660, 160, 940],
  [780, 1010, 120, 1260],
]

function Mountain({ x0, px, py, x1 }) {
  const capY = py + 70
  const t = (capY - py - 18) / (GROUND - py - 18)
  const xl = px - 28 + (x0 - (px - 28)) * t
  const xr = px + 28 + (x1 - (px + 28)) * t
  const peak = `L${px - 28} ${py + 18} Q${px} ${py - 4} ${px + 28} ${py + 18}`
  return (
    <g filter="url(#village-outline)">
      <path d={`M${x0} ${GROUND} ${peak} L${x1} ${GROUND} Z`} className="fill-night-600" />
      <path
        d={`M${xl} ${capY} ${peak} L${xr} ${capY} Q${(xr + px) / 2} ${capY + 22} ${px + (xr - px) * 0.3} ${capY} Q${px} ${capY + 26} ${px - (px - xl) * 0.3} ${capY} Q${(xl + px) / 2} ${capY + 22} ${xl} ${capY} Z`}
        className="fill-snow"
      />
    </g>
  )
}

/* ---------- Pagode ---------- */

// [haut du mur, bas du mur, demi-largeur du mur, demi-largeur du toit]
const TIERS = [
  [352, 405, 54, 100],
  [292, 330, 44, 84],
  [236, 270, 34, 68],
]

function Pagoda() {
  return (
    <g filter="url(#village-outline)">
      {/* flèche dorée */}
      <rect x={CX - 3} y="150" width="6" height="70" className="fill-gold-dark" />
      {[168, 182, 196].map((y) => (
        <rect key={y} x={CX - 11} y={y} width="22" height="6" rx="3" className="fill-gold" />
      ))}
      <circle cx={CX} cy="148" r="9" className="fill-gold" />

      {/* socle de pierre */}
      <rect x={CX - 80} y="405" width="160" height="28" rx="6" className="fill-mist-300" />
      <rect x={CX - 26} y="415" width="52" height="18" rx="3" className="fill-mist-400" />

      {TIERS.map(([top, bottom, ww, rw], i) => (
        <g key={top}>
          {/* mur + piliers */}
          <rect x={CX - ww} y={top} width={ww * 2} height={bottom - top} className="fill-paper-100" />
          <rect x={CX - ww} y={top} width="8" height={bottom - top} className="fill-seal-650" />
          <rect x={CX + ww - 8} y={top} width="8" height={bottom - top} className="fill-seal-650" />
          {/* fenêtre allumée (porte au rez-de-chaussée) */}
          {i === 0 ? (
            <path d={`M${CX - 16} ${bottom} V${top + 22} Q${CX} ${top + 8} ${CX + 16} ${top + 22} V${bottom} Z`} className="fill-wood-dark" />
          ) : (
            <rect x={CX - ww * 0.55} y={top + 8} width={ww * 1.1} height={(bottom - top) * 0.5} rx="4" className="fill-gold-light" />
          )}
          {i === 0 && (
            <>
              <rect x={CX - ww + 14} y={top + 12} width="18" height="22" rx="3" className="fill-gold-light" />
              <rect x={CX + ww - 32} y={top + 12} width="18" height="22" rx="3" className="fill-gold-light" />
            </>
          )}
          {/* toit aux bords relevés */}
          <path
            d={`M${CX - rw} ${top + 2} Q${CX - rw * 0.6} ${top} ${CX - ww * 0.75} ${top - 22} L${CX + ww * 0.75} ${top - 22} Q${CX + rw * 0.6} ${top} ${CX + rw} ${top + 2} Q${CX} ${top + 16} ${CX - rw} ${top + 2} Z`}
            className="fill-seal-500"
          />
          {/* neige sur le toit */}
          <path
            d={`M${CX - ww * 0.75 - 10} ${top - 18} Q${CX} ${top - 36} ${CX + ww * 0.75 + 10} ${top - 18} Q${CX + ww * 0.4} ${top - 10} ${CX + ww * 0.2} ${top - 15} Q${CX} ${top - 6} ${CX - ww * 0.25} ${top - 15} Q${CX - ww * 0.5} ${top - 9} ${CX - ww * 0.75 - 10} ${top - 18} Z`}
            className="fill-snow"
          />
          {/* lanternes aux coins du toit */}
          {[-1, 1].map((side) => (
            <g key={side}>
              <line x1={CX + side * (rw - 8)} y1={top + 4} x2={CX + side * (rw - 8)} y2={top + 14} className="stroke-ink" strokeWidth="2" />
              <ellipse cx={CX + side * (rw - 8)} cy={top + 22} rx="7" ry="9" className="fill-flame-500" />
            </g>
          ))}
        </g>
      ))}
    </g>
  )
}

/* ---------- Maisons ---------- */

// [x, largeur, hauteur du mur, classes du toit]
const HOUSES = [
  [560, 92, 62, 'fill-seal-500 stroke-seal-500'],
  [662, 66, 48, 'fill-bauble stroke-bauble'],
  [878, 76, 54, 'fill-bamboo-500 stroke-bamboo-500'],
  [968, 100, 66, 'fill-flame-500 stroke-flame-500'],
  [110, 110, 70, 'fill-flame-500 stroke-flame-500'],
  [245, 80, 54, 'fill-seal-500 stroke-seal-500'],
  [350, 118, 74, 'fill-bauble stroke-bauble'],
  [1120, 90, 60, 'fill-seal-500 stroke-seal-500'],
  [1240, 118, 74, 'fill-bamboo-500 stroke-bamboo-500'],
  [1390, 88, 58, 'fill-bauble stroke-bauble'],
  [1500, 100, 66, 'fill-flame-500 stroke-flame-500'],
]

function House({ x, w, h, roof }) {
  const base = GROUND + 6
  const top = base - h
  const ridge = top - h * 0.55
  return (
    <g filter="url(#village-outline)">
      <rect x={x} y={top} width={w} height={h} rx="6" className="fill-paper-100" />
      <path d={`M${x - 12} ${top + 4} L${x + w * 0.22} ${ridge} L${x + w * 0.78} ${ridge} L${x + w + 12} ${top + 4} Z`} className={roof} strokeWidth="10" strokeLinejoin="round" />
      <path
        d={`M${x + w * 0.22 - 12} ${ridge + 2} Q${x + w / 2} ${ridge - 16} ${x + w * 0.78 + 12} ${ridge + 2} Q${x + w * 0.62} ${ridge + 12} ${x + w * 0.5} ${ridge + 5} Q${x + w * 0.36} ${ridge + 13} ${x + w * 0.22 - 12} ${ridge + 2} Z`}
        className="fill-snow"
      />
      {/* fenêtre allumée à croisillons */}
      <rect x={x + w * 0.14} y={top + h * 0.22} width={w * 0.32} height={h * 0.36} rx="4" className="fill-gold-light" />
      <path
        d={`M${x + w * 0.3} ${top + h * 0.22} V${top + h * 0.58} M${x + w * 0.14} ${top + h * 0.4} H${x + w * 0.46}`}
        className="stroke-wood-dark"
        strokeWidth="2.5"
      />
      {/* porte arrondie */}
      <path d={`M${x + w * 0.58} ${base} V${top + h * 0.46} Q${x + w * 0.7} ${top + h * 0.3} ${x + w * 0.82} ${top + h * 0.46} V${base} Z`} className="fill-wood" />
    </g>
  )
}

/* ---------- Sapins enneigés ---------- */

// [x, échelle]
const PINES = [
  [528, 0.95], [1104, 1.05], [205, 0.9], [470, 0.8], [1205, 0.9], [1470, 1.1], [40, 1], [1580, 0.95],
]

function Pine({ x, s }) {
  const base = GROUND + 4
  const tier = (y, half, height, color) => (
    <path d={`M${x - half * s} ${base - y * s} L${x} ${base - (y + height) * s} L${x + half * s} ${base - y * s} Z`} className={color} strokeWidth={8 * s} strokeLinejoin="round" />
  )
  return (
    <g filter="url(#village-outline)">
      <rect x={x - 6 * s} y={base - 14 * s} width={12 * s} height={14 * s} className="fill-trunk" />
      {tier(10, 34, 46, 'fill-leaf-dark stroke-leaf-dark')}
      {tier(40, 27, 40, 'fill-leaf stroke-leaf')}
      {tier(66, 19, 34, 'fill-leaf-light stroke-leaf-light')}
      {/* neige sur les pointes */}
      <path d={`M${x - 9 * s} ${base - 88 * s} L${x} ${base - 102 * s} L${x + 9 * s} ${base - 88 * s} Q${x} ${base - 84 * s} ${x - 9 * s} ${base - 88 * s} Z`} className="fill-snow" />
    </g>
  )
}

/* ---------- Bonhomme de neige ninja ---------- */

function Snowman({ x }) {
  const base = GROUND + 34
  return (
    <g filter="url(#village-outline)">
      {/* bras en bois */}
      <path d={`M${x - 24} ${base - 66} L${x - 54} ${base - 86} M${x + 24} ${base - 66} L${x + 54} ${base - 90}`} className="stroke-wood" strokeWidth="5" strokeLinecap="round" />
      <circle cx={x} cy={base - 30} r="32" className="fill-snow" />
      <circle cx={x} cy={base - 82} r="23" className="fill-snow" />
      {/* écharpe */}
      <path d={`M${x - 22} ${base - 62} Q${x} ${base - 54} ${x + 22} ${base - 62} L${x + 20} ${base - 54} Q${x} ${base - 46} ${x - 20} ${base - 54} Z`} className="fill-seal-500" />
      <rect x={x + 8} y={base - 56} width="10" height="26" rx="4" className="fill-seal-500" />
      {/* bandeau ninja avec plaque */}
      <rect x={x - 23} y={base - 100} width="46" height="10" className="fill-ink" />
      <rect x={x - 11} y={base - 102} width="22" height="14" rx="3" className="fill-metal" />
      <path d={shurikenPath(x, base - 95, 6, 2)} className="fill-metal-dark" />
      {/* visage */}
      <circle cx={x - 8} cy={base - 82} r="3" className="fill-ink" />
      <circle cx={x + 8} cy={base - 82} r="3" className="fill-ink" />
      <path d={`M${x} ${base - 76} L${x + 18} ${base - 72} L${x} ${base - 70} Z`} className="fill-flame-500" />
      {/* boutons */}
      <circle cx={x} cy={base - 36} r="3.5" className="fill-ink" />
      <circle cx={x} cy={base - 22} r="3.5" className="fill-ink" />
    </g>
  )
}

export default function SnowVillage({ className = '' }) {
  return (
    <svg
      viewBox="0 0 1600 500"
      preserveAspectRatio="xMidYMax slice"
      className={`text-white ${className}`}
      aria-hidden
      focusable="false"
    >
      <defs>
        <OutlineFilter id="village-outline" width={5} shadow={6} />
      </defs>

      {MOUNTAINS.map(([x0, px, py, x1]) => (
        <Mountain key={px} x0={x0} px={px} py={py} x1={x1} />
      ))}
      {PINES.map(([x, s]) => (
        <Pine key={x} x={x} s={s} />
      ))}
      {HOUSES.map(([x, w, h, roof]) => (
        <House key={x} x={x} w={w} h={h} roof={roof} />
      ))}
      <Pagoda />

      {/* sol enneigé : nappe principale puis bourrelet ombré au premier plan */}
      <path
        d={`M0 ${GROUND} Q200 ${GROUND - 16} 400 ${GROUND - 2} T800 ${GROUND} T1200 ${GROUND - 4} T1600 ${GROUND - 8} V500 H0 Z`}
        className="fill-snow"
      />
      <path d="M0 482 Q300 458 600 476 T1200 472 T1600 466 V500 H0 Z" className="fill-mist-100" />

      <Snowman x={1018} />
      <Snowman x={330} />
    </svg>
  )
}
