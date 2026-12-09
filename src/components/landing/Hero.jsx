import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { ChevronDown } from 'lucide-react'
import Lantern from '../decor/Lantern'
import SealStamp from '../decor/SealStamp'
import { Character, Gift, Kunai, Ramen, Sapin, Shuriken, Sticker } from '../stickers'
import StartActions from './StartActions'
import Torii from './Torii'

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

/** Kunai lancé qui vient se planter dans le pilier du portique, puis vibre. */
function ThrownKunai({ className = '' }) {
  const reduce = useReducedMotion()
  return (
    <motion.div
      className={`pointer-events-none absolute ${className}`}
      initial={reduce ? false : { x: '-120vw', opacity: 1 }}
      animate={{ x: 0, rotate: reduce ? 90 : [90, 84, 95, 88, 91, 90] }}
      transition={{
        x: { duration: 0.45, delay: 1.5, ease: [0.2, 0.9, 0.3, 1] },
        rotate: { duration: 0.7, delay: 1.95, ease: 'easeOut' },
      }}
      style={{ rotate: 90 }}
      aria-hidden
    >
      <div className="sticker">
        <Kunai className="w-full" />
      </div>
    </motion.div>
  )
}

/**
 * Section d'accueil : un portique vermillon sous la pleine lune.
 *   - le torii se dresse, le titre s'écrit lettre par lettre, un kunai vient se planter ;
 *   - autour, lanternes et stickers ninjas en parallaxe.
 * Au scroll, le contenu s'estompe et recule.
 */
export default function Hero({ ctaLabel, onStart, hasSession, onAskReset }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const contentOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0])
  const contentY = useTransform(scrollYProgress, [0, 1], [0, -120])
  const contentScale = useTransform(scrollYProgress, [0, 1], [1, 0.9])
  const toriiY = useTransform(scrollYProgress, [0, 1], [0, 140])

  const scrollToSteps = () => document.getElementById('comment')?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section ref={ref} className="relative flex min-h-dvh flex-col items-center justify-center overflow-hidden px-5 pt-28 pb-36 text-center sm:pt-24">
      {/* Pleine lune */}
      <div className="pointer-events-none absolute top-[8%] -right-12 size-52 sm:top-[12%] sm:right-[8%] sm:size-72" aria-hidden>
        <div className="absolute -inset-1/2 rounded-full bg-[radial-gradient(circle,rgb(255_226_176/0.25),transparent_62%)]" />
        <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_38%_35%,#fffaf0_0%,#fde9c4_55%,#f2cd93_100%)] shadow-[0_0_80px_10px_rgb(255_210_150/0.25)]" />
        <span className="absolute top-[30%] left-[58%] size-[16%] rounded-full bg-[#ecd0a0]/60" />
        <span className="absolute top-[58%] left-[30%] size-[11%] rounded-full bg-[#ecd0a0]/55" />
        <span className="absolute top-[20%] left-[28%] size-[7%] rounded-full bg-[#ecd0a0]/50" />
      </div>

      {/* Lueur du couchant derrière le portique */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-2/3 bg-[radial-gradient(ellipse_60%_55%_at_50%_70%,rgb(245_127_31/0.28),transparent_70%)]" aria-hidden />

      {/* Portique */}
      <motion.div
        style={{ y: toriiY }}
        className="pointer-events-none absolute bottom-12 left-1/2 w-[104vw] max-w-[760px] -translate-x-1/2 sm:bottom-10 sm:w-[96vw]"
      >
        <motion.div
          className="origin-bottom"
          initial={{ opacity: 0, scaleY: 0.4 }}
          animate={{ opacity: 1, scaleY: 1 }}
          transition={{ type: 'spring', stiffness: 90, damping: 14, delay: 0.1 }}
        >
          <Torii className="w-full opacity-90 drop-shadow-[0_20px_40px_rgb(0_0_0/0.5)]" />
        </motion.div>
        <ThrownKunai className="top-[56%] left-[12%] w-[4%]" />
      </motion.div>

      {/* Lanternes */}
      <Lantern className="left-[5%] sm:left-[10%]" length={40} size={40} kanji="忍" delay={0.4} />
      <Lantern className="left-[20%] hidden sm:flex" length={110} size={32} color="orange" delay={0.6} />
      <Lantern className="right-[6%] sm:right-[12%]" length={80} size={36} color="paper" delay={0.5} />
      <SealStamp className="absolute top-32 right-6 hidden size-32 text-flame-300/20 lg:block" />

      {/* Stickers en parallaxe */}
      <Sticker className="absolute bottom-10 -left-3 z-20 w-28 sm:left-[3%] sm:w-40 lg:w-48" rotate={-8} delay={1} parallax={0.12}>
        <Character slot="heroLeft" />
      </Sticker>
      <Sticker className="absolute -right-3 bottom-10 z-20 w-28 sm:right-[3%] sm:w-40 lg:w-48" rotate={7} delay={1.15} parallax={0.18}>
        <Character slot="heroRight" />
      </Sticker>
      <Sticker className="absolute bottom-8 left-[17%] z-10 hidden w-28 md:block lg:left-[19%] lg:w-32" rotate={-5} delay={1.25} parallax={0.1}>
        <Sapin className="w-full" />
      </Sticker>
      <Sticker className="absolute right-[18%] bottom-8 z-10 hidden w-20 md:block lg:right-[21%] lg:w-24" rotate={8} delay={1.35} parallax={0.1}>
        <Gift className="w-full" />
      </Sticker>
      <Sticker className="absolute top-[24%] left-[8%] hidden w-16 md:block lg:w-20" rotate={-14} delay={1.3} parallax={0.6}>
        <Shuriken className="w-full" spin />
      </Sticker>
      <Sticker className="absolute top-[22%] right-[12%] hidden w-24 md:block lg:right-[18%]" rotate={10} delay={1.4} parallax={0.5}>
        <Ramen className="w-full" />
      </Sticker>

      {/* Titre + accroche + CTA */}
      <motion.div style={{ opacity: contentOpacity, y: contentY, scale: contentScale }} className="relative z-10">
        <motion.div className="flex max-w-3xl flex-col items-center" variants={container} initial="hidden" animate="show">
          <motion.p variants={item} className="text-xs font-bold tracking-[0.35em] text-flame-300 uppercase sm:text-sm">
            Édition ninja · Missions de Noël
          </motion.p>

          <h1 className="ink-outline mt-4 font-display leading-[0.95] drop-shadow-[0_8px_24px_rgb(0_0_0/0.6)]">
            <span className="sr-only">Secret Santa</span>
            <AnimatedWord word="Secret" className="text-blaze text-6xl sm:text-7xl lg:text-8xl" />
            <br />
            <AnimatedWord word="Santa" className="text-6xl text-paper-50 sm:text-7xl lg:text-8xl" />
          </h1>

          <motion.p
            variants={item}
            className="mt-5 max-w-md text-base leading-relaxed text-mist-100 drop-shadow-[0_2px_8px_rgb(0_0_0/0.9)] sm:text-lg"
          >
            Tirez au sort qui gâte qui à Noël, puis faites passer le téléphone : chacun déroule son parchemin de mission,{' '}
            <strong className="text-flame-200">sans rien dévoiler aux autres</strong>.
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
          className="flex flex-col items-center gap-0.5 text-[0.7rem] font-bold tracking-[0.2em] whitespace-nowrap text-mist-200 uppercase"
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
