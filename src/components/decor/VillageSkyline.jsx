/**
 * Silhouette d'un village de montagne (SVG décoratif, fixé en bas) :
 * montagnes, pagode, maisons aux toits recourbés et enneigés, portique et fenêtres éclairées.
 * Les bâtiments sont générés par de petites fonctions de tracé.
 */

const f = (n) => n.toFixed(1)

/** Toit japonais : bords relevés, pente concave. `top` = haut des murs. */
export function roof(x, top, w, rh, overhang = w * 0.2) {
  const l = x - overhang
  const r = x + w + overhang
  return [
    `M${f(l)} ${f(top - 7)}`,
    `Q${f(x + w * 0.1)} ${f(top - 1)} ${f(x + w * 0.22)} ${f(top - rh)}`,
    `L${f(x + w * 0.78)} ${f(top - rh)}`,
    `Q${f(x + w * 0.9)} ${f(top - 1)} ${f(r)} ${f(top - 7)}`,
    `L${f(r - 8)} ${f(top + 3)} L${f(l + 8)} ${f(top + 3)} Z`,
  ].join(' ')
}

/** Maison : murs + toit. */
export function house(x, base, w, h, rh = w * 0.32) {
  return `M${f(x)} ${f(base)} V${f(base - h)} H${f(x + w)} V${f(base)} Z ${roof(x, base - h, w, rh)}`
}

/** Pagode à `tiers` étages, centrée en cx. */
function pagoda(cx, base, w, tierH, tiers = 4) {
  let d = ''
  let y = base
  for (let i = 0; i < tiers; i++) {
    const tw = w * (1 - i * 0.16)
    const x = cx - tw / 2
    d += `M${f(x)} ${f(y)} V${f(y - tierH)} H${f(x + tw)} V${f(y)} Z ${roof(x, y - tierH, tw, tierH * 0.42, tw * 0.24)} `
    y -= tierH + tierH * 0.3
  }
  // flèche
  d += `M${f(cx - 2)} ${f(y + tierH * 0.3)} V${f(y - 34)} H${f(cx + 2)} V${f(y + tierH * 0.3)} Z`
  return d
}

/** Portique (torii) centré en cx. */
function torii(cx, base, w, h) {
  const p = w * 0.36
  return [
    `M${f(cx - p - 5)} ${f(base)} V${f(base - h)} H${f(cx - p + 5)} V${f(base)} Z`,
    `M${f(cx + p - 5)} ${f(base)} V${f(base - h)} H${f(cx + p + 5)} V${f(base)} Z`,
    `M${f(cx - w / 2 + 6)} ${f(base - h * 0.72)} H${f(cx + w / 2 - 6)} V${f(base - h * 0.64)} H${f(cx - w / 2 + 6)} Z`,
    `M${f(cx - w / 2 - 8)} ${f(base - h - 4)} Q${f(cx)} ${f(base - h + 8)} ${f(cx + w / 2 + 8)} ${f(base - h - 4)} L${f(cx + w / 2)} ${f(base - h + 10)} Q${f(cx)} ${f(base - h + 18)} ${f(cx - w / 2)} ${f(base - h + 10)} Z`,
  ].join(' ')
}

const BACK_HOUSES = [
  [40, 196, 90, 46], [150, 196, 70, 58], [250, 200, 110, 40], [520, 200, 80, 44],
  [860, 198, 96, 50], [1000, 196, 70, 62], [1180, 200, 110, 44], [1330, 196, 90, 52],
]
const FRONT_HOUSES = [
  [-20, 220, 130, 52], [110, 220, 84, 38], [1220, 220, 96, 42], [1330, 220, 140, 56],
]
const WINDOWS = [
  [70, 170], [176, 160], [290, 178], [540, 176], [890, 170], [1024, 158], [1220, 178], [1360, 168],
  [30, 196], [1380, 192], [140, 204], [1250, 202],
]

export default function VillageSkyline({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 1440 220" preserveAspectRatio="xMidYMax slice" aria-hidden focusable="false">
      {/* Montagnes lointaines */}
      <path
        d="M0 150 L120 96 L210 132 L330 64 L430 120 L560 80 L700 138 L820 70 L930 118 L1050 58 L1170 122 L1290 86 L1440 132 V220 H0 Z"
        fill="#2b2252"
        opacity="0.75"
      />
      <path d="M330 64 L352 78 L338 80 L322 72 Z M1050 58 L1074 74 L1058 76 L1040 68 Z" fill="#6b5f9e" opacity="0.6" />

      {/* Neige sur les toits : silhouette blanche décalée de 3px vers le haut, cachée par le bâti sauf sur les arêtes */}
      <g fill="#dfe6f7" transform="translate(0 -3.5)">
        {BACK_HOUSES.map(([x, base, w, h]) => (
          <path key={x} d={house(x, base, w, h)} />
        ))}
        <path d={pagoda(700, 196, 92, 30, 4)} />
        <path d={torii(410, 204, 96, 66)} />
      </g>

      {/* Village (arrière) */}
      <g fill="#1a1538">
        <path d="M0 200 Q360 178 720 192 T1440 188 V220 H0 Z" />
        {BACK_HOUSES.map(([x, base, w, h]) => (
          <path key={x} d={house(x, base, w, h)} />
        ))}
        <path d={pagoda(700, 196, 92, 30, 4)} />
        <path d={torii(410, 204, 96, 66)} />
      </g>

      {/* Fenêtres éclairées */}
      <g fill="#ffb35c">
        {WINDOWS.map(([x, y]) => (
          <rect key={`${x}-${y}`} x={x} y={y} width="12" height="9" rx="1.5" opacity="0.85" />
        ))}
      </g>

      {/* Premier plan : sol enneigé */}
      <path d="M0 212 Q420 198 760 210 T1440 204 V220 H0 Z" fill="#c9d3ee" />
      <g fill="#dfe6f7" transform="translate(0 -4)">
        {FRONT_HOUSES.map(([x, base, w, h]) => (
          <path key={x} d={house(x, base, w, h)} />
        ))}
      </g>
      <g fill="#0d0b1f">
        {FRONT_HOUSES.map(([x, base, w, h]) => (
          <path key={x} d={house(x, base, w, h)} />
        ))}
      </g>
    </svg>
  )
}
