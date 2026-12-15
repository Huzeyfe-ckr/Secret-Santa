/**
 * Petits utilitaires de tracé partagés par les stickers SVG.
 * Les couleurs viennent du thème (index.css) via les classes fill-* et stroke-*.
 */

/** Tracé d'une étoile à n branches centrée en (cx, cy). */
export function starPath(cx, cy, outer, inner, branches = 5) {
  let d = ''
  for (let i = 0; i < branches * 2; i++) {
    const radius = i % 2 ? inner : outer
    const angle = (Math.PI / branches) * i - Math.PI / 2
    d += `${i ? 'L' : 'M'}${(cx + radius * Math.cos(angle)).toFixed(1)} ${(cy + radius * Math.sin(angle)).toFixed(1)} `
  }
  return `${d}Z`
}

/** Étoile de lancer (shuriken) à n branches concaves, centrée en (cx, cy). */
export function shurikenPath(cx, cy, outer, inner, branches = 4) {
  let d = ''
  for (let i = 0; i < branches; i++) {
    const a = (Math.PI * 2 * i) / branches - Math.PI / 2
    const next = (Math.PI * 2 * (i + 1)) / branches - Math.PI / 2
    const mid = (a + next) / 2
    const tip = [cx + outer * Math.cos(a), cy + outer * Math.sin(a)]
    const nextTip = [cx + outer * Math.cos(next), cy + outer * Math.sin(next)]
    const ctrl = [cx + inner * Math.cos(mid), cy + inner * Math.sin(mid)]
    if (i === 0) d += `M${tip[0].toFixed(1)} ${tip[1].toFixed(1)} `
    d += `Q${ctrl[0].toFixed(1)} ${ctrl[1].toFixed(1)} ${nextTip[0].toFixed(1)} ${nextTip[1].toFixed(1)} `
  }
  return `${d}Z`
}
