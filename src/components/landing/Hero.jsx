import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import { ChevronDown } from 'lucide-react'
import Lantern from '../decor/Lantern'
import SealStamp from '../decor/SealStamp'
import { Character, Gift, Ramen, Sapin, Shuriken, Sticker } from '../stickers'
import StartActions from './StartActions'

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.5 } },
}
const item = {
  hidden: { opacity: 0, y: 24, filter: 'blur(6px)' },
  show: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { type: 'spring', stiffness: 120, damping: 18 } },
}
const letter = {
  hidden: { opacity: 0, y: 70, rotate: 12, scale: 0.6 },
  show: { opacity: 1, y: 0, rotate: 0, scale: 1, transition: { type: 'spring', stiffness: 160, damping: 14 } },
}

function AnimatedWord({ word, className }) {
  return (
    <motion.span
      className={`inline-flex ${className}`}
      variants={{ hidden: {}, show: { transition: { staggerChildren: 0.06 } } }}
      aria-hidden
    >
      {[...word].map((char, i) => (
        <motion.span key={i} variants={letter} className="inline-block">
          {char}
        </motion.span>
      ))}
    </motion.span>
  )
}

/**
 * Section d'accueil, devant le village ninja enneigé (fond fixe, voir NightSky) :
 *   - le titre s'écrit lettre par lettre au pinceau ;
 *   - autour, lanternes et stickers des personnages en parallaxe ;
 *   - toucher un personnage déclenche la technique de substitution (voir Sticker).
 * Au scroll, le contenu s'estompe et recule.
 */
export default function Hero({ ctaLabel, onStart, hasSession, onAskReset }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const contentOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0])
  const contentY = useTransform(scrollYProgress, [0, 1], [0, -120])
  const contentScale = useTransform(scrollYProgress, [0, 1], [1, 0.9])

  const scrollToSteps = () => document.getElementById('comment')?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section ref={ref} className="relative flex min-h-dvh flex-col items-center justify-center overflow-hidden px-5 pt-28 pb-36 text-center sm:pt-24">
      {/* Lueur du couchant derrière le portique */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-2/3 sunset-glow" aria-hidden />

      {/* Lanternes */}
      <Lantern className="hero-lantern-ninja" length={40} size={40} kanji="忍" delay={0.4} />
      <Lantern className="hero-lantern-orange hidden sm:flex" length={110} size={32} color="orange" delay={0.6} />
      <Lantern className="hero-lantern-paper" length={80} size={36} color="paper" delay={0.5} />
      <SealStamp className="absolute top-32 right-6 hidden size-32 text-flame-lighter/20 lg:block" />

      {/* Stickers en parallaxe */}
      <Sticker className="hero-sticker-left absolute bottom-10 z-20 w-28 sm:w-40 lg:w-48" rotate={-8} delay={1} parallax={0.12} kawarimi hint="Touche-moi !">
        <Character slot="heroLeft" />
      </Sticker>
      <Sticker className="hero-sticker-right absolute bottom-10 z-20 w-28 sm:w-40 lg:w-48" rotate={7} delay={1.15} parallax={0.18} kawarimi>
        <Character slot="heroRight" />
      </Sticker>
      <Sticker className="hero-sapin absolute bottom-8 z-10 hidden w-28 md:block lg:w-32" rotate={-5} delay={1.25} parallax={0.1}>
        <Sapin className="w-full" />
      </Sticker>
      <Sticker className="hero-gift absolute bottom-8 z-10 hidden w-20 md:block lg:w-24" rotate={8} delay={1.35} parallax={0.1}>
        <Gift className="w-full" />
      </Sticker>
      <Sticker className="hero-shuriken absolute hidden w-16 md:block lg:w-20" rotate={-14} delay={1.3} parallax={0.6}>
        <Shuriken className="w-full" spin />
      </Sticker>
      <Sticker className="hero-ramen absolute hidden w-24 md:block" rotate={10} delay={1.4} parallax={0.5}>
        <Ramen className="w-full" />
      </Sticker>

      {/* Titre + accroche + CTA */}
      <motion.div style={{ opacity: contentOpacity, y: contentY, scale: contentScale }} className="relative z-10">
        <motion.div className="flex max-w-3xl flex-col items-center" variants={container} initial="hidden" animate="show">
          <motion.p variants={item} className="text-2xs font-bold tracking-caps text-flame-lighter uppercase xs:text-xs xs:tracking-caps-wider sm:text-sm">
            Édition ninja · Missions de Noël
          </motion.p>

          <h1 className="ink-outline mt-4 font-display leading-title drop-shadow-title">
            <span className="sr-only">Secret Santa</span>
            <AnimatedWord word="Secret" className="text-blaze text-6xl sm:text-7xl lg:text-8xl" />
            <br />
            <AnimatedWord word="Santa" className="text-6xl text-paper-pale sm:text-7xl lg:text-8xl" />
          </h1>

          <motion.p
            variants={item}
            className="mt-5 max-w-md text-base leading-relaxed text-mist-lighter drop-shadow-legible-lg sm:text-lg"
          >
            Tirez au sort qui gâte qui à Noël, puis faites passer le téléphone : chacun déroule son parchemin de mission,{' '}
            <strong className="text-flame-pale">sans rien dévoiler aux autres</strong>.
          </motion.p>

          <motion.div variants={item} className="mt-7">
            <StartActions label={ctaLabel} onStart={onStart} hasSession={hasSession} onAskReset={onAskReset} />
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Invitation à défiler (s'efface avec le contenu) */}
      <motion.div style={{ opacity: contentOpacity }} className="absolute bottom-3 left-1/2 z-10 -translate-x-1/2">
        <motion.button
          type="button"
          onClick={scrollToSteps}
          className="glass flex flex-col items-center gap-0.5 rounded-2xl px-4 pt-1.5 pb-1 text-2xs font-bold tracking-caps whitespace-nowrap text-mist-lighter uppercase"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.8 }}
        >
          Comment ça marche
          <motion.span animate={{ y: [0, 5, 0] }} transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}>
            <ChevronDown className="size-4" aria-hidden />
          </motion.span>
        </motion.button>
      </motion.div>
    </section>
  )
}
