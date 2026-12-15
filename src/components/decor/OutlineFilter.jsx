/**
 * Filtre SVG « autocollant » : liseré blanc autour de la silhouette + ombre portée douce,
 * comme les stickers. Le blanc vient de `currentColor` : le <svg> parent porte `text-chalk`.
 * À appliquer sur un groupe : filter="url(#id)". Épaisseur en unités du viewBox.
 */
export default function OutlineFilter({ id, width = 5, shadow = 6 }) {
  return (
    <filter id={id} x="-25%" y="-25%" width="150%" height="150%" colorInterpolationFilters="sRGB">
      <feMorphology in="SourceAlpha" operator="dilate" radius={width} result="grown" />
      <feFlood floodColor="currentColor" result="paint" />
      <feComposite in="paint" in2="grown" operator="in" result="outline" />
      <feGaussianBlur in="grown" stdDeviation={shadow} result="blur" />
      <feOffset in="blur" dy={shadow} result="drop" />
      <feComponentTransfer in="drop" result="shadow">
        <feFuncA type="linear" slope="0.45" />
      </feComponentTransfer>
      <feMerge>
        <feMergeNode in="shadow" />
        <feMergeNode in="outline" />
        <feMergeNode in="SourceGraphic" />
      </feMerge>
    </filter>
  )
}
