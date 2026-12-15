import { useEffect } from 'react'
import { animate, motion, useMotionValue, useReducedMotion, useScroll, useTransform } from 'motion/react'
import StarrySky from './StarrySky'
import Moon from './Moon'
import SnowVillage from './SnowVillage'
import Snowfall from './Snowfall'
import { EASE_OUT } from '../../lib/easing'

const DIM_AFTER = 0.35 // part de la hauteur d'écran à défiler pour que le voile soit complet

/**
 * Arrière-plan fixe, illustré dans le même style que les stickers (aplats, liseré blanc, ombre) :
 * ciel étoilé avec sa lune au bonnet de Noël, et village ninja sous la neige en bas de l'écran.
 * Au chargement le village monte doucement ; au défilement il remonte légèrement (parallaxe).
 *
 * Lisibilité : le décor est vif en haut de l'accueil, puis un voile sombre (scene-dim) le recouvre
 * dès que le contenu défile devant. Avec `dimmed` (écrans participants et tirage), il reste voilé.
 * La neige passe au-dessus du voile.
 */
export default function NightSky({ dimmed = false }) {
  const reduce = useReducedMotion()
  const { scrollY, scrollYProgress } = useScroll()
  const y = useTransform(scrollYProgress, [0, 1], ['0%', reduce ? '0%' : '-6%'])

  const forced = useMotionValue(dimmed ? 1 : 0)
  useEffect(() => {
    const controls = animate(forced, dimmed ? 1 : 0, { duration: reduce ? 0 : 0.6, ease: EASE_OUT })
    return () => controls.stop()
  }, [dimmed, forced, reduce])

  const dim = useTransform([scrollY, forced], ([scroll, force]) =>
    Math.max(force, Math.min(1, scroll / (window.innerHeight * DIM_AFTER))),
  )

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
      {/* Voile de lisibilité : s'installe quand le contenu passe devant le décor */}
      <motion.div className="scene-dim absolute inset-0" style={{ opacity: dim }} />

      <Snowfall />
    </div>
  )
}
