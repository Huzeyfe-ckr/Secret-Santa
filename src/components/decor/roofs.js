/**
 * Petites fonctions de tracé SVG pour des toits japonais (utilisées par la scène des toits).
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
