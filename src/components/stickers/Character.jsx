import { CAST, OWN_BORDER } from '../../cast'
import SantaHat from './SantaHat'

// Images déposées dans src/assets/personnages/, indexées au build par Vite :
// on sait donc sans requête réseau si un fichier existe (pas d'image cassée).
const FILES = import.meta.glob('../../assets/personnages/*.{png,webp,jpg,jpeg,gif,svg,avif,PNG,WEBP,JPG,JPEG}', {
  eager: true,
  import: 'default',
})
const IMAGES = Object.fromEntries(
  Object.entries(FILES).map(([path, url]) => [path.split('/').pop().replace(/\.[^.]+$/, '').toLowerCase(), url]),
)

/** Première image trouvée parmi `files` ({ name, url }), sinon null. */
export function findImage(files) {
  for (const file of files) {
    const name = file.toLowerCase()
    if (IMAGES[name]) return { name, url: IMAGES[name] }
  }
  return null
}

/**
 * Personnage d'un emplacement (voir src/cast.js) : l'image de l'utilisateur si elle existe,
 * sinon le ninja de remplacement — coiffé d'un bonnet de Noël dans les deux cas.
 * À placer dans un <Sticker> (ou un .sticker) pour le contour découpé et les animations.
 */
export default function Character({ slot, className = '', hat = true }) {
  const role = CAST[slot]
  if (!role) throw new Error(`Emplacement de personnage inconnu : ${slot}`)

  const image = findImage(role.files)
  const Fallback = role.fallback.component
  const hatPosition = image ? role.hat : role.fallback.hat

  return (
    // data-outline="none" : le parent .sticker n'ajoute que l'ombre (voir index.css)
    <div className={`relative ${className}`} data-outline={image && OWN_BORDER.includes(image.name) ? 'none' : undefined}>
      {image ? (
        <img src={image.url} alt="" draggable={false} className="block h-auto w-full select-none" />
      ) : (
        <Fallback className="block w-full" {...role.fallback.props} />
      )}
      {hat && hatPosition && (
        <SantaHat
          className="pointer-events-none absolute"
          style={{
            top: hatPosition.top,
            left: hatPosition.left,
            width: hatPosition.width,
            rotate: `${hatPosition.rotate ?? 0}deg`,
          }}
        />
      )}
    </div>
  )
}
