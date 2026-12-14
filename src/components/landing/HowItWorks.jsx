import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { Shuffle, Smartphone, UsersRound } from 'lucide-react'
import { Character, Sticker } from '../stickers'
import LanternString from './LanternString'
import NinjaText from '../ui/NinjaText'

const STEPS = [
  {
    slot: 'step1',
    kanji: '壱',
    icon: UsersRound,
    title: 'Recrutez l’équipe',
    text: 'Au moins 3 ninjas, sans doublon. Chaque prénom est vérifié deux fois, comme la liste du Père Noël.',
    sticker: {
      className: '-top-14 -right-1 w-20 min-[400px]:-top-16 min-[400px]:w-24 sm:-right-6 sm:w-28',
      rotate: 8,
    },
  },
  {
    slot: 'step2',
    kanji: '弐',
    icon: Shuffle,
    title: 'Lancez le tirage',
    text: 'Les parchemins sont mélangés : personne ne tombe sur soi-même, et aucun échange croisé A ↔ B.',
    sticker: {
      className: '-top-14 -right-1 w-20 min-[400px]:-top-16 min-[400px]:w-24 sm:-right-6 sm:w-28',
      rotate: -7,
    },
  },
  {
    slot: 'step3',
    kanji: '参',
    icon: Smartphone,
    title: 'Passez l’appareil',
    text: 'À tour de rôle, chacun brise le sceau de son parchemin, découvre sa mission en secret, puis le roule à nouveau.',
    // sticker « qui dépasse » : ses mains s'accrochent au bord supérieur de la carte
    sticker: { className: '-top-[5.1rem] right-3 w-28 sm:w-32', rotate: 0 },
  },
]

const STACK_TOP = 88 // px : où les cartes se figent en haut de l'écran
const STACK_STEP = 16 // px : décalage qui laisse dépasser le haut de la carte précédente
const GAP = 'h-[24vh]' // distance de défilement entre deux cartes
const HOLD = 'h-[14vh]' // la pile complète reste affichée un instant avant de repartir

/** Bordure de brocart (comme les parchemins du tirage). */
const brocade = 'bg-[repeating-linear-gradient(90deg,var(--color-night-700)_0_14px,var(--color-night-600)_14px_16px)]'

/**
 * Une étape = un « ordre de mission » en parchemin. Les cartes sont `sticky` dans la même liste :
 * en défilant, chacune se fige en haut de l'écran et la suivante vient se poser dessus (pile de cartes).
 *
 * Après chaque carte, un intercalaire (li vide, non sticky) sert de repère fiable pour le scroll :
 * quand sa fin remonte du bas de l'écran jusqu'à la position de la carte suivante, celle-ci est en
 * train de recouvrir la carte courante → la carte courante recule, s'assombrit et son perso s'efface.
 */
function MissionCard({ step, index, total }) {
  const reduce = useReducedMotion()
  const gapRef = useRef(null)
  const isLast = index === total - 1
  const { scrollYProgress: cover } = useScroll({
    target: gapRef,
    offset: ['end end', `end ${STACK_TOP + (index + 1) * STACK_STEP}px`],
  })
  const scale = useTransform(cover, [0, 1], [1, isLast || reduce ? 1 : 0.94])
  const shade = useTransform(cover, [0.2, 1], [0, isLast ? 0 : 0.3])
  const artOpacity = useTransform(cover, [0.45, 0.85], [1, isLast ? 1 : 0])
  const Icon = step.icon

  return (
    <>
      <li className="sticky" style={{ top: STACK_TOP + index * STACK_STEP }}>
        <motion.article
          style={{ scale }}
          className="relative origin-top rounded-2xl bg-paper-50 text-ink shadow-[0_-6px_24px_-10px_rgb(0_0_0/0.5),0_24px_50px_-20px_rgb(0_0_0/0.8)]"
          initial={{ opacity: 0, y: 60, rotate: index % 2 ? 2 : -2 }}
          whileInView={{ opacity: 1, y: 0, rotate: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ type: 'spring', stiffness: 120, damping: 16 }}
        >
          <div className="paper-grain pointer-events-none absolute inset-0 rounded-2xl" />
          <div className={`h-3 rounded-t-2xl ${brocade}`} />

          <div className="relative px-4 pt-5 pb-6 min-[400px]:px-5 sm:px-7">
            <div className="flex items-start gap-3 pr-14 min-[400px]:gap-3.5 min-[400px]:pr-18 sm:pr-24">
              <motion.span
                className="grid size-10 shrink-0 rotate-[-7deg] place-items-center rounded-lg border-[3px] border-seal-500 font-kanji text-2xl min-[400px]:size-13 min-[400px]:text-3xl font-bold text-seal-500"
                initial={{ scale: 2.2, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true, amount: 0.8 }}
                transition={{
                  type: 'spring',
                  stiffness: 380,
                  damping: 16,
                  delay: 0.25,
                }}
                aria-hidden
              >
                {step.kanji}
              </motion.span>
              <div>
                <p className="flex items-center gap-1.5 text-[0.68rem] font-extrabold tracking-[0.14em] whitespace-nowrap text-seal-600 uppercase min-[400px]:tracking-[0.2em]">
                  <Icon className="size-3.5" aria-hidden /> Mission n°
                  {index + 1}
                </p>
                <h3 className="mt-1 font-display text-xl leading-tight text-ink min-[400px]:text-2xl sm:text-3xl">
                  <NinjaText>{step.title}</NinjaText>
                </h3>
              </div>
            </div>
            <p className="mt-3.5 leading-relaxed text-paper-700">{step.text}</p>
          </div>

          <div className={`h-3 rounded-b-2xl ${brocade}`} />

          {/* Assombrissement quand la carte est recouverte par la suivante */}
          <motion.div
            style={{ opacity: shade }}
            className="pointer-events-none absolute inset-0 rounded-2xl bg-night-950"
          />

          <motion.div style={{ opacity: artOpacity }} className={`absolute ${step.sticker.className}`}>
            <Sticker rotate={step.sticker.rotate} delay={0.15} from="bottom" kawarimi>
              <Character slot={step.slot} />
            </Sticker>
          </motion.div>
        </motion.article>
      </li>
      <li ref={gapRef} aria-hidden className={isLast ? HOLD : GAP} />
    </>
  )
}

/** « Comment ça marche ? » : trois ordres de mission qui s'empilent au défilement. */
export default function HowItWorks() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'start 20%'],
  })

  return (
    <section ref={ref} id="comment" className="relative mx-auto max-w-xl scroll-mt-10 px-5 py-20 sm:py-28">
      <motion.div
        className="text-center"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ type: 'spring', stiffness: 120, damping: 18 }}
      >
        <h2 className="ink-outline font-display text-4xl text-mist-50 sm:text-6xl">
          <NinjaText>Comment ça marche&nbsp;?</NinjaText>
        </h2>
        <p className="mt-3 text-mist-100 drop-shadow-[0_2px_6px_rgb(0_0_0/0.9)]">
          Trois ordres de mission, un seul téléphone, zéro spoiler.
        </p>
      </motion.div>

      <LanternString progress={scrollYProgress} className="mx-auto mt-6 w-full" />

      <ol className="mt-24">
        {STEPS.map((step, i) => (
          <MissionCard key={step.slot} step={step} index={i} total={STEPS.length} />
        ))}
      </ol>
    </section>
  )
}
