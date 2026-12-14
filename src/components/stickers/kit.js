/**
 * Palette commune des stickers (style cartoon plat) + petits utilitaires de tracé.
 */
export const C = {
  white: '#ffffff',
  ink: '#1d1611',
  indigoDark: '#1f1c52',
  red: '#dc3a2b',
  redDark: '#a5261b',
  orange: '#f57f1f',
  gold: '#f5c24a',
  sakura: '#f8a5bd',
  green: '#4f9a5c',
  greenDark: '#2f6b3b',
  bamboo: '#8cc56a',
  bambooDark: '#5d9440',
  wood: '#a8713d',
  woodDark: '#7a4a22',
  paper: '#f5e9cc',
  metal: '#c9cfe0',
  metalLight: '#eef1f8',
  metalDark: '#7c859f',
  goldDark: '#e0a325',
  greenLight: '#43bd83',
  blue: '#5b9cf0',
}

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
