import { CAST } from '../../cast'

/**
 * Personnage d'un emplacement (voir src/cast.js).
 * À placer dans un <Sticker> (ou un .sticker) pour le contour découpé et les animations.
 */
export default function Character({ slot }) {
  const role = CAST[slot]
  if (!role) throw new Error(`Emplacement de personnage inconnu : ${slot}`)

  return (
    <img
      src={role.src}
      alt=""
      draggable={false}
      // data-outline="none" : le parent .sticker n'ajoute que l'ombre (voir index.css)
      data-outline={role.ownBorder ? 'none' : undefined}
      className="block h-auto w-full select-none"
    />
  )
}
