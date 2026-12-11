import { useRef } from 'react'
import { motion, useScroll } from 'motion/react'
import { Shuffle, Smartphone, UsersRound } from 'lucide-react'
import { Character, Sticker } from '../stickers'
import LanternString from './LanternString'

const STEPS = [
  {
    art: <Character slot="step1" />,
    icon: UsersRound,
    title: 'Recrutez l’équipe',
    text: 'Au moins 3 ninjas, sans doublon. Chaque prénom est vérifié deux fois, comme la liste du Père Noël.',
  },
  {
    art: <Character slot="step2" />,
    icon: Shuffle,
    title: 'Lancez le tirage',
    text: 'Les parchemins sont mélangés : personne ne tombe sur soi-même, et aucun échange croisé A ↔ B.',
  },
  {
    art: <Character slot="step3" />,
    icon: Smartphone,
    title: 'Passez l’appareil',
    text: 'À tour de rôle, chacun brise le sceau de son parchemin, découvre sa mission en secret, puis le roule à nouveau.',
  },
]

/** « Comment ça marche ? » : chaque étape entre en scène au défilement. */
export default function HowItWorks() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'start 20%'] })

  return (
    <section ref={ref} id="comment" className="relative mx-auto max-w-4xl scroll-mt-10 px-5 py-20 sm:py-28">
      <motion.div
        className="text-center"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ type: 'spring', stiffness: 120, damping: 18 }}
      >
        <h2 className="ink-outline font-display text-4xl text-mist-50 sm:text-6xl">Comment ça marche&nbsp;?</h2>
        <p className="mt-3 text-mist-100 drop-shadow-[0_2px_6px_rgb(0_0_0/0.9)]">Trois étapes, un seul téléphone, zéro spoiler. Discrétion de ninja garantie.</p>
      </motion.div>

      <LanternString progress={scrollYProgress} className="mx-auto mt-6 w-full max-w-xl" />

      <ol className="mt-14 space-y-14 sm:mt-20 sm:space-y-24">
        {STEPS.map(({ art, icon: Icon, title, text }, i) => {
          const reversed = i % 2 === 1
          return (
            <li
              key={title}
              className={`flex flex-col items-center gap-6 sm:flex-row sm:gap-12 ${reversed ? 'sm:flex-row-reverse' : ''}`}
            >
              <Sticker
                className="w-36 shrink-0 sm:w-52"
                from={reversed ? 'right' : 'left'}
                rotate={reversed ? 7 : -7}
                parallax={0.05}
              >
                {art}
              </Sticker>

              <motion.div
                className="glass w-full rounded-4xl p-6 text-left sm:p-8"
                initial={{ opacity: 0, y: 50, rotate: reversed ? -2 : 2 }}
                whileInView={{ opacity: 1, y: 0, rotate: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ type: 'spring', stiffness: 110, damping: 16, delay: 0.1 }}
              >
                <span className="inline-flex items-center gap-2 rounded-full bg-flame-300/12 px-3 py-1 text-xs font-bold tracking-[0.2em] text-flame-300 uppercase">
                  <Icon className="size-3.5" aria-hidden /> Étape {i + 1}
                </span>
                <h3 className="mt-3 font-display text-2xl text-mist-50 sm:text-3xl">{title}</h3>
                <p className="mt-2 leading-relaxed text-mist-200">{text}</p>
              </motion.div>
            </li>
          )
        })}
      </ol>
    </section>
  )
}
