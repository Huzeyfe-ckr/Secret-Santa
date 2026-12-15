import { motion } from 'motion/react'
import NinjaText from './ui/NinjaText'

/**
 * En-tête de contenu des écrans 2 et 3 : étape, titre au pinceau, consigne,
 * et le sticker d'un personnage aligné en bas à droite.
 */
export default function ScreenIntro({ eyebrow, title, children, sticker, delay = 0 }) {
  return (
    <div className="flex items-end justify-between gap-3">
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay }}>
        <p className="text-xs font-bold tracking-caps-wider text-flame-lighter uppercase">{eyebrow}</p>
        <h2 className="ink-outline mt-2 font-display text-4xl leading-tight text-mist-pale sm:text-5xl">
          <NinjaText>{title}</NinjaText>
        </h2>
        <p className="drop-shadow-legible mt-3 max-w-lg text-mist-lighter">{children}</p>
      </motion.div>
      {sticker}
    </div>
  )
}
