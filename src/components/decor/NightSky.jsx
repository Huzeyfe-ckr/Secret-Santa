import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import StarrySky from './StarrySky'
import Moon from './Moon'
import SnowVillage from './SnowVillage'
import Snowfall from './Snowfall'
import { EASE_OUT } from '../../lib/easing'

/**
 * Arrière-plan fixe, illustré dans le même style que les stickers (aplats, liseré blanc, ombre) :
 * ciel étoilé avec sa lune au bonnet de Noël, et village ninja sous la neige en bas de l'écran.
 * Au chargement le village monte doucement ; au défilement il remonte légèrement (parallaxe).
 *
 * Lisibilité : un voile sombre (scene-dim) recouvre en permanence tout le décor, sur tous les écrans,
 * pour que les textes restent lisibles. La neige passe au-dessus du voile.
 */
export default function NightSky() {
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll()
  const y = useTransform(scrollYProgress, [0, 1], ['0%', reduce ? '0%' : '-6%'])

  return (
    <div className="cartoon-sky pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden>
      <StarrySky />
      <Moon className="scene-moon absolute" />
      <motion.div
        className="scene-village absolute inset-x-0 bottom-0"
        style={{ y }}
        initial={reduce ? false : { opacity: 0, translateY: '20%' }}
        animate={{ opacity: 1, translateY: '0%' }}
        transition={{ duration: 1.4, ease: EASE_OUT }}
      >
        <SnowVillage className="size-full" />
      </motion.div>
      {/* Voile léger en haut : garde l'en-tête et les titres lisibles */}
      <div className="scene-veil absolute inset-0" />
      {/* Voile de lisibilité, permanent sur tout le site */}
      <div className="scene-dim absolute inset-0" />

      <Snowfall />
    </div>
  )
}
