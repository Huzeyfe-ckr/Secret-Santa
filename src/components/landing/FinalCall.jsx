import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { HardDriveDownload } from 'lucide-react'
import { CandyCane, Character, MissionBoard, Sticker } from '../stickers'
import StartActions from './StartActions'
import NinjaText from '../ui/NinjaText'

const PUFFS = [
  { left: '8%', top: '40%', size: '46%' },
  { left: '46%', top: '34%', size: '50%' },
  { left: '24%', top: '14%', size: '54%' },
  { left: '26%', top: '52%', size: '50%' },
]

/**
 * Dernière section : au défilement, un nuage de fumée enfle (« pouf ! »)
 * et le vieux maître apparaît quand il se dissipe — la technique d'apparition des ninjas.
 */
export default function FinalCall({ ctaLabel, onStart, hasSession, onAskReset }) {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end end'] })
  const puffScale = useTransform(scrollYProgress, [0.15, 0.45, 0.7], [0.2, 1.1, 1.35])
  const puffOpacity = useTransform(scrollYProgress, [0.15, 0.4, 0.7], [0, 1, 0])
  const senseiScale = useTransform(scrollYProgress, [0.4, 0.62], [0.3, 1])
  const senseiOpacity = useTransform(scrollYProgress, [0.4, 0.5], [0, 1])
  const poofRotate = useTransform(scrollYProgress, [0.2, 0.6], [-20, 6])

  return (
    <section ref={ref} className="relative px-5 pt-10 pb-56 text-center">
      <div className="mx-auto flex max-w-xl items-end justify-center gap-1 sm:gap-8">
        <Sticker from="left" rotate={-12} className="mb-1 w-14 sm:w-20" delay={0.1}>
          <CandyCane className="w-full" />
        </Sticker>

        <div className="relative aspect-[22/25] w-44 shrink-0 sm:w-56" aria-hidden>
          <motion.div
            style={reduce ? undefined : { scale: senseiScale, opacity: senseiOpacity }}
            className="sticker absolute inset-0 origin-bottom"
          >
            <Character slot="final" />
          </motion.div>
          {!reduce && (
            <motion.div style={{ scale: puffScale, opacity: puffOpacity }} className="absolute -inset-[20%]">
              {PUFFS.map((p) => (
                <span
                  key={p.left + p.top}
                  className="absolute rounded-full bg-mist-100 shadow-[inset_-8px_-10px_0_rgb(176_167_217/0.6)]"
                  style={{ left: p.left, top: p.top, width: p.size, aspectRatio: 1 }}
                />
              ))}
              <motion.span
                style={{ rotate: poofRotate }}
                className="ink-outline absolute top-[38%] left-1/2 -translate-x-1/2 font-display text-4xl text-blaze"
              >
                Pouf&nbsp;!
              </motion.span>
            </motion.div>
          )}
        </div>

        <Sticker from="right" rotate={7} className="mb-1 w-24 sm:w-32" delay={0.2}>
          <MissionBoard className="w-full" />
        </Sticker>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ type: 'spring', stiffness: 120, damping: 18 }}
      >
        <h2 className="ink-outline mt-12 font-display text-4xl text-mist-50 sm:text-5xl">
          <NinjaText>Prêts pour la mission de Noël&nbsp;?</NinjaText>
        </h2>
        <p className="mx-auto mt-3 max-w-md text-mist-100 drop-shadow-[0_2px_6px_rgb(0_0_0/0.9)]">
          Il ne faut qu’une minute pour préparer les parchemins. Les ninjas du Père Noël s’occupent du reste.
        </p>
        <div className="mt-8">
          <StartActions label={ctaLabel} onStart={onStart} hasSession={hasSession} onAskReset={onAskReset} />
        </div>
        <p className="mt-6 inline-flex items-center gap-2 text-xs text-mist-200 drop-shadow-[0_1px_4px_rgb(0_0_0/0.9)]">
          <HardDriveDownload className="size-3.5" aria-hidden /> Votre partie est sauvegardée sur cet appareil.
        </p>
      </motion.div>
    </section>
  )
}
