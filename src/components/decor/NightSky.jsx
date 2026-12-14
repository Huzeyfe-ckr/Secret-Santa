import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import kyotoPortrait from '../../assets/decor/kyoto-neige-portrait.webp'
import kyotoPaysage from '../../assets/decor/kyoto-neige-paysage.webp'
import Snowfall from './Snowfall'
import { EASE_OUT } from '../../lib/easing'

/**
 * Arrière-plan fixe : une ruelle de Kyoto et sa pagode sous la neige, de nuit
 * (photo de Julien / @domsson, licence Unsplash).
 * Recadrage portrait sur mobile, paysage sur grand écran : le téléphone ne télécharge que le sien.
 * Au chargement l'image recule doucement ; au défilement elle remonte légèrement (parallaxe).
 */
export default function NightSky() {
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll()
  const y = useTransform(scrollYProgress, [0, 1], ['0%', reduce ? '0%' : '-6%'])

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-night-950" aria-hidden>
      <picture>
        <source media="(orientation: landscape)" srcSet={kyotoPaysage} />
        <motion.img
          src={kyotoPortrait}
          alt=""
          decoding="async"
          fetchPriority="high"
          className="absolute inset-x-0 -top-[3%] h-[112%] w-full object-cover object-[47%_40%] brightness-[0.9] saturate-[1.1]"
          style={{ y }}
          initial={{ scale: 1.15, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: reduce ? 0 : 2.2, ease: EASE_OUT }}
        />
      </picture>
      {/* Voile nuit : plus sombre en haut et en bas (titres, barre d'action), pagode visible au centre */}
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgb(10_9_24/0.82)_0%,rgb(18_16_42/0.35)_32%,rgb(18_16_42/0.3)_60%,rgb(10_9_24/0.92)_100%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_120%_70%_at_50%_45%,transparent_45%,rgb(10_9_24/0.6)_100%)]" />

      <Snowfall />
    </div>
  )
}
