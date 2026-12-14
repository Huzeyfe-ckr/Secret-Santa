import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { FastForward } from 'lucide-react'
import ScrollMark from '../decor/ScrollMark'
import SmokeBurst from '../decor/SmokeBurst'
import Button from '../ui/Button'
import NinjaText from '../ui/NinjaText'
import { useLatest } from '../../hooks/useLatest'
import { random } from '../../lib/random'
const SHUFFLE_DURATION = 2.2

/**
 * Animation de mélange affichée juste après le lancement du tirage :
 * les parchemins virevoltent comme des projectiles, puis se posent en pile
 * dans un nuage de fumée (« pouf ! », la technique de disparition des ninjas).
 */
export default function ShuffleIntro({ count, onDone }) {
  const reduce = useReducedMotion()
  const [done, setDone] = useState(false)
  const onDoneRef = useLatest(onDone)

  const [cards] = useState(() => {
    const n = Math.min(count, 7)
    return Array.from({ length: n }, (_, i) => ({
      id: i,
      x1: random(-150, 150),
      y1: random(-110, 40),
      r1: random(-45, 45),
      x2: random(-120, 120),
      y2: random(-60, 80),
      r2: random(-30, 30),
      final: (i - (n - 1) / 2) * 5,
    }))
  })

  useEffect(() => {
    const total = reduce ? 0.6 : SHUFFLE_DURATION + 0.9
    const t1 = setTimeout(() => setDone(true), (reduce ? 0.2 : SHUFFLE_DURATION) * 1000)
    const t2 = setTimeout(() => onDoneRef.current(), total * 1000)
    return () => {
      clearTimeout(t1)
      clearTimeout(t2)
    }
  }, [reduce, onDoneRef])

  return (
    <div className="flex min-h-[72dvh] flex-col items-center justify-center gap-12 py-10 text-center" role="status">
      <div className="relative h-36 w-52 sm:h-40 sm:w-60">
        {done && <SmokeBurst count={10} spread={0.8} />}
        {cards.map((c, i) => (
          <motion.div
            key={c.id}
            className="absolute inset-0"
            initial={{ opacity: 0, scale: 0.5, y: 80 }}
            animate={{
              opacity: 1,
              scale: 1,
              x: [0, c.x1, c.x2, 0],
              y: [80, c.y1, c.y2, -i * 4],
              rotate: [0, c.r1, c.r2, c.final],
            }}
            transition={{
              default: { duration: SHUFFLE_DURATION, delay: i * 0.05, times: [0, 0.35, 0.7, 1], ease: 'easeInOut' },
              opacity: { duration: 0.25, delay: i * 0.05 },
              scale: { duration: 0.4, delay: i * 0.05 },
            }}
          >
            <ScrollMark className="size-full drop-shadow-[0_16px_24px_rgb(0_0_0/0.55)]" />
          </motion.div>
        ))}
      </div>

      <div className="min-h-24">
        <AnimatePresence mode="wait">
          {done ? (
            <motion.p
              key="done"
              className="ink-outline font-display text-4xl text-blaze sm:text-5xl"
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: 'spring', stiffness: 300, damping: 15 }}
            >
              <NinjaText>C’est tiré !</NinjaText>
            </motion.p>
          ) : (
            <motion.div key="shuffling" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, y: -10 }}>
              <p className="font-display text-2xl text-mist-50 sm:text-3xl">
                <NinjaText>Les ninjas mélangent les parchemins…</NinjaText>
              </p>
              <Button variant="ghost" size="sm" icon={FastForward} className="mt-4" onClick={() => onDoneRef.current()}>
                Passer
              </Button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
