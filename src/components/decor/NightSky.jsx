import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import konoha from '../../assets/decor/konoha-noel.webp'
import Snowfall from './Snowfall'

/**
 * Arrière-plan fixe : le village de Konoha sous la neige (image fournie), assombri
 * en ambiance « nuit d'hiver » pour la lisibilité, avec la neige animée par-dessus.
 * Au chargement l'image recule doucement ; au défilement elle remonte légèrement (parallaxe).
 */
export default function NightSky() {
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll()
  const y = useTransform(scrollYProgress, [0, 1], ['0%', reduce ? '0%' : '-6%'])

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-night-950" aria-hidden>
      <motion.img
        src={konoha}
        alt=""
        className="absolute inset-x-0 -top-[3%] h-[112%] w-full object-cover object-[50%_45%] brightness-[0.72] saturate-[1.15]"
        style={{ y }}
        initial={{ scale: 1.15, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: reduce ? 0 : 2.2, ease: [0.22, 1, 0.36, 1] }}
      />
      {/* Voile nuit : bleu nuit en haut et en bas (titres, barre d'action), village visible au centre */}
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgb(10_9_24/0.88)_0%,rgb(18_16_42/0.5)_30%,rgb(18_16_42/0.4)_58%,rgb(10_9_24/0.9)_100%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_120%_70%_at_50%_45%,transparent_40%,rgb(10_9_24/0.55)_100%)]" />

      <Snowfall />
    </div>
  )
}
