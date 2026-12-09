import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { house } from '../decor/VillageSkyline'
import { Character, Gift } from '../stickers'

const START = 0.1
const END = 0.9
const HOPS = 3

/** Avancement du saut (0 → 1) pour une progression de scroll donnée, avec un retard `lag`. */
const leapT = (p, lag) => Math.min(1, Math.max(0, (p - lag - START) / (END - START)))

/** Un exemplaire du ninja qui bondit de toit en toit (l'original ou une image rémanente). */
function Leaper({ progress, lag = 0, className = '' }) {
  const x = useTransform(progress, (p) => `${-60 + leapT(p, lag) * 170}vw`)
  // 3 bonds en arc : |sin| donne une parabole à chaque saut
  const y = useTransform(progress, (p) => -Math.abs(Math.sin(Math.PI * HOPS * leapT(p, lag))) * 150)
  // salto pendant le bond du milieu
  const rotate = useTransform(progress, (p) => {
    const t = leapT(p, lag) * HOPS
    return t > 1 && t < 2 ? (t - 1) * 360 : 0
  })
  return (
    <motion.div style={{ x, y, rotate }} className={`absolute bottom-[calc(14%+40px)] left-0 w-32 sm:bottom-[calc(14%+64px)] sm:w-44 ${className}`} aria-hidden>
      <div className="sticker relative">
        <Character slot="runner" />
        <Gift className="absolute -right-[12%] bottom-[18%] w-[38%] rotate-12" />
      </div>
    </motion.div>
  )
}

const ROOFS = [
  [-20, 150, 130, 40], [120, 150, 100, 52], [235, 150, 140, 36], [390, 150, 110, 58],
  [515, 150, 130, 44], [660, 150, 100, 50], [775, 150, 140, 38], [930, 150, 110, 54],
]

/**
 * Scène pilotée par le scroll : un ninja file de toit en toit devant la lune,
 * en trois bonds (dont un salto), suivi de ses images rémanentes.
 */
export default function RooftopRun() {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })

  const moonY = useTransform(scrollYProgress, [0, 1], [90, -90])
  const moonScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.85, 1, 0.9])
  const textOpacity = useTransform(scrollYProgress, [0.15, 0.32, 0.62, 0.8], [0, 1, 1, 0])
  const textY = useTransform(scrollYProgress, [0.15, 0.4], [50, 0])

  return (
    <section ref={ref} className="relative h-[115vh] overflow-hidden" aria-label="Un ninja file sur les toits">
      <motion.div style={{ opacity: textOpacity, y: textY }} className="absolute inset-x-0 top-[10%] z-10 px-6 text-center">
        <p className="ink-outline font-display text-5xl text-blaze sm:text-7xl">Livraison en cours…</p>
        <p className="mx-auto mt-4 max-w-md text-mist-200 drop-shadow-[0_2px_8px_rgb(0_0_0/0.9)] sm:text-lg">
          Les ninjas filent sur les toits enneigés pour livrer les cadeaux… mais personne ne sait qui gâte qui.
        </p>
      </motion.div>

      {/* Lune */}
      <motion.div
        style={{ y: moonY, scale: moonScale }}
        className="absolute top-[34%] left-1/2 size-56 -translate-x-1/2 rounded-full bg-[radial-gradient(circle_at_38%_35%,#fffaf0,#fde9c4_55%,#f2cd93)] shadow-[0_0_100px_30px_rgb(255_210_150/0.25)] sm:size-80"
        aria-hidden
      >
        <span className="absolute top-[24%] left-[56%] size-[16%] rounded-full bg-[#ecd0a0]/60" />
        <span className="absolute top-[58%] left-[28%] size-[11%] rounded-full bg-[#ecd0a0]/60" />
      </motion.div>

      {/* Toits */}
      <svg
        viewBox="0 50 1000 100"
        className="absolute bottom-[14%] left-1/2 w-[max(100%,900px)] -translate-x-1/2"
        aria-hidden
        focusable="false"
      >
        <g fill="#0d0b1f">
          {ROOFS.map(([x, base, w, h]) => (
            <path key={x} d={house(x, base, w, h)} />
          ))}
        </g>
      </svg>
      <div className="absolute inset-x-0 bottom-0 h-[14.5%] bg-[#0d0b1f]" aria-hidden />

      {/* Ninja + images rémanentes */}
      {reduce ? (
        <div className="absolute bottom-[calc(14%+40px)] left-1/2 w-36 -translate-x-1/2 sm:bottom-[calc(14%+64px)] sm:w-44" aria-hidden>
          <div className="sticker">
            <Character slot="runner" />
          </div>
        </div>
      ) : (
        <>
          <Leaper progress={scrollYProgress} lag={0.05} className="opacity-15" />
          <Leaper progress={scrollYProgress} lag={0.025} className="opacity-30" />
          <Leaper progress={scrollYProgress} />
        </>
      )}
    </section>
  )
}
