/**
 * Texte en police « Ninja Naruto ».
 *
 * La police ne contient que l'ASCII (aucun accent, pas d'apostrophe typographique) et sa licence
 * interdit de la modifier : impossible d'y ajouter des glyphes. Ce composant affiche donc le français
 * sans toucher à la police :
 *   - lettre accentuée → lettre de base + accent dessiné au-dessus avec un signe de la police elle-même
 *     (` pour le grave, ` retourné pour l'aigu, ^, ~, deux points pour le tréma, virgule pour la cédille) :
 *     voir `.ninja-mark` dans index.css ;
 *   - ponctuation absente de la police → équivalent ASCII (’ → ', … → ..., – → -) ;
 *   - le texte d'origine reste lu par les lecteurs d'écran (copie `sr-only`), la version décorée leur est masquée.
 *
 * Les textes sans caractère à adapter sont rendus tels quels (aucun span ajouté).
 */
const MARKS = {
  '̀': 'grave',
  '́': 'acute',
  '̂': 'circ',
  '̃': 'tilde',
  '̈': 'uml',
  '̧': 'cedil',
}

const SWAP = {
  '’': "'",
  '‘': "'",
  'ʼ': "'",
  '“': '"',
  '”': '"',
  '«': '"',
  '»': '"',
  '…': '...',
  '–': '-',
  '—': '-',
  '‑': '-',
  '·': '-',
  œ: 'oe',
  Œ: 'OE',
  æ: 'ae',
  Æ: 'AE',
  ß: 'ss',
  ' ': ' ',
}

/** Découpe le texte en morceaux affichables par la police ; null si rien à adapter. */
export function toNinjaParts(text) {
  const parts = []
  let buffer = ''
  let changed = false

  for (const char of text) {
    if (char in SWAP) {
      buffer += SWAP[char]
      changed = true
      continue
    }
    const [base, mark] = char.normalize('NFD')
    if (mark && MARKS[mark] && /[a-z]/i.test(base)) {
      if (buffer) parts.push(buffer)
      buffer = ''
      parts.push({ base, mark: MARKS[mark] })
      changed = true
      continue
    }
    buffer += char
  }
  if (buffer) parts.push(buffer)
  return changed ? parts : null
}

export default function NinjaText({ children }) {
  const text = Array.isArray(children) ? children.join('') : String(children ?? '')
  const parts = toNinjaParts(text)
  if (!parts) return text

  return (
    <>
      <span aria-hidden="true">
        {parts.map((part, i) =>
          typeof part === 'string' ? (
            part
          ) : (
            <span key={i} className={`ninja-mark ninja-mark-${part.mark}`}>
              {part.base}
            </span>
          ),
        )}
      </span>
      <span className="sr-only">{text}</span>
    </>
  )
}
