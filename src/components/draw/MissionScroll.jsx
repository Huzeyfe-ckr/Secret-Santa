import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useAnimate, useMotionValue, useReducedMotion, useTransform } from 'motion/react'
import { ChevronsDown, Hand } from 'lucide-react'
import { Character } from '../stickers'
import NinjaText from '../ui/NinjaText'
import SmokeBurst, { PUFF } from '../decor/SmokeBurst'
import { ROLLER, Roller, Tassel } from './ScrollRoller'
import Talisman from './Talisman'
import { useLatest } from '../../hooks/useLatest'
import { EASE_IN_OUT, EASE_OUT } from '../../lib/easing'
import { vibrate } from '../../lib/haptics'

const TAIL = 80 // px : place sous le rouleau du bas (gland + crapauds)
const AUTO_BREAK_MS = 900 // le talisman se déchire seul, juste le temps de le voir
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

// Nuage qui cache le prénom tant que le parchemin n'est pas entièrement déroulé
// [centre x %, centre y %, diamètre en % de la hauteur]
const COVER = [
  [12, 60, 62],
  [27, 38, 76],
  [46, 30, 86],
  [65, 38, 76],
  [86, 58, 64],
  [20, 74, 56],
  [38, 70, 70],
  [58, 70, 68],
  [77, 76, 54],
  [50, 54, 62],
]

/**
 * Parchemin d'invocation (pièce maîtresse de l'écran de tirage), qui se déroule vers le bas : pensé pour un téléphone tenu en portrait.
 *
 * Parcours interactif, piloté par `phase` (le parent affiche les consignes) :
 *   sealed    → un talisman 封 lie les deux rouleaux ; il se déchire tout seul (étincelles) peu après l'ouverture,
 *               sans demander de geste (le toucher l'accélère)
 *   unsealed  → on tire le rouleau du bas (ou son gland) avec le doigt ; relâché assez bas, il finit de se dérouler
 *               seul, sinon il remonte. Toucher le rouleau (ou Entrée au clavier) le déroule d'un coup.
 *   summoning → le nuage qui cachait le prénom explose (« Pouf ! »), le prénom apparaît, les crapauds sont invoqués
 *   open      → lecture
 *   closing   → les crapauds disparaissent, le nuage recouvre le prénom, le parchemin s'enroule et le talisman revient
 *   closed    → fin (le parent passe à l'écran suivant)
 *
 * Anti-spoiler : le prénom n'est inséré dans le DOM qu'au moment de l'invocation, parchemin entièrement ouvert.
 */
export default function MissionScroll({ giverName, receiverName, phase, onPhaseChange }) {
  const [scope, animate] = useAnimate()
  const reduce = useReducedMotion()
  const measureRef = useRef(null)
  const zoneRef = useRef(null)
  const toadsRef = useRef(null)
  const rollerRef = useRef(null)
  const dragged = useRef(false)
  const busy = useRef(false)
  const broken = useRef(false) // sceau déjà brisé (minuterie et toucher ne le brisent qu'une fois)
  const alive = useRef(true)
  const onPhaseRef = useLatest(onPhaseChange)

  const [height, setHeight] = useState(320) // hauteur du papier déroulé (px)
  const heightRef = useRef(height)
  const [sealed, setSealed] = useState(true)
  const [revealed, setRevealed] = useState(false)
  const [showToads, setShowToads] = useState(false)
  const [touched, setTouched] = useState(false)
  const [burst, setBurst] = useState(null)

  // y = distance parcourue par le rouleau du bas = longueur de papier déroulé
  const y = useMotionValue(0)
  const paperHeight = useTransform(y, (v) => Math.min(Math.max(v, 0), heightRef.current) + ROLLER)
  const spin = useTransform(y, (v) => `0px ${v * 0.9}px`) // les rainures défilent : le rouleau « tourne »

  useEffect(() => {
    alive.current = true
    return () => {
      alive.current = false
    }
  }, [])

  // Hauteur du papier : fixée en CSS (clamp selon la hauteur d'écran), mesurée ici pour le drag.
  useLayoutEffect(() => {
    const measure = () => {
      const next = measureRef.current?.offsetHeight || 320
      heightRef.current = next
      setHeight(next)
      if (y.get() > 0) y.set(next) // déjà ouvert : on suit la nouvelle taille
    }
    measure()
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [y])

  /** Explosion de fumée centrée sur un élément du parchemin. */
  function burstOn(element, big) {
    if (!element || !scope.current) return
    const root = scope.current.getBoundingClientRect()
    const box = element.getBoundingClientRect()
    setBurst({
      key: Date.now(),
      x: box.left - root.left + box.width / 2,
      y: box.top - root.top + box.height / 2,
      big,
    })
  }

  // Le sceau se brise automatiquement : une étape de moins pour le joueur
  useEffect(() => {
    if (phase !== 'sealed') return
    const timer = setTimeout(breakSeal, reduce ? 0 : AUTO_BREAK_MS)
    return () => clearTimeout(timer)
    // eslint-disable-next-line react-hooks/exhaustive-deps -- uniquement à l'ouverture
  }, [])

  function breakSeal() {
    if (phase !== 'sealed' || broken.current) return
    broken.current = true
    vibrate(20)
    setSealed(false)
    onPhaseRef.current('unsealed')
    requestAnimationFrame(() => rollerRef.current?.focus({ preventScroll: true }))
  }

  async function unroll() {
    if (busy.current) return
    busy.current = true
    await animate(y, heightRef.current, { duration: reduce ? 0 : 0.5, ease: EASE_OUT })
    if (alive.current) summon()
  }

  async function summon() {
    onPhaseRef.current('summoning')
    burstOn(zoneRef.current, true)
    setRevealed(true)
    if (!reduce) {
      vibrate([30, 40, 70])
      animate(scope.current, { x: [0, -8, 7, -5, 3, 0], rotate: [0, -0.8, 0.6, 0] }, { duration: 0.45 })
    }
    await wait(reduce ? 0 : 380)
    if (!alive.current) return
    setShowToads(true)
    await wait(reduce ? 0 : 750)
    if (!alive.current) return
    busy.current = false
    onPhaseRef.current('open')
  }

  function release(_, info) {
    dragged.current = true
    if (y.get() > heightRef.current * 0.42 || info.velocity.y > 600) unroll()
    else animate(y, 0, { type: 'spring', stiffness: 420, damping: 30 })
  }

  function handleRollerClick() {
    if (dragged.current) {
      dragged.current = false // fin d'un glisser : ce n'est pas un vrai clic
      return
    }
    if (phase === 'unsealed') unroll()
  }

  // Fermeture demandée par le parent (« Mission acceptée, je roule »)
  useEffect(() => {
    if (phase !== 'closing') return
    ;(async () => {
      burstOn(toadsRef.current, false)
      setShowToads(false)
      setRevealed(false)
      await wait(reduce ? 0 : 450)
      if (!alive.current) return
      await animate(y, 0, { duration: reduce ? 0 : 0.75, ease: EASE_IN_OUT })
      if (!alive.current) return
      setSealed(true)
      await wait(reduce ? 0 : 520)
      if (alive.current) onPhaseRef.current('closed')
    })()
    // eslint-disable-next-line react-hooks/exhaustive-deps -- ne dépend que du changement de phase
  }, [phase])

  // Taille du prénom selon sa longueur et la largeur d'écran
  const nameSize =
    receiverName.length <= 7
      ? 'text-4xl xs:text-5xl'
      : receiverName.length <= 12
        ? 'text-3xl xs:text-4xl'
        : 'text-name-sm xs:text-name-md sm:text-3xl'
  const canPull = phase === 'unsealed'

  return (
    <div
      ref={scope}
      className="relative mx-auto w-scroll select-none"
      style={{ height: ROLLER * 2 + height + TAIL }}
    >
      {/* Mesure de la hauteur du papier déroulé (dépend de la hauteur d'écran) */}
      <div ref={measureRef} className="invisible absolute h-scroll-paper w-px" aria-hidden />

      {/* ---------- Papier : se dévoile de haut en bas en suivant le rouleau ---------- */}
      <motion.div
        className="absolute inset-x-roller-cap z-10 overflow-hidden shadow-scroll"
        style={{ top: ROLLER / 2, height: paperHeight }}
      >
        <div className="relative bg-parchment text-ink" style={{ height: height + ROLLER }}>
          <div className="paper-grain absolute inset-0" />
          {/* Frises latérales (motif déclaré dans index.css) */}
          <span className="scroll-band absolute inset-y-0 left-0 w-4 border-r border-parchment-edge/60" />
          <span className="scroll-band scroll-band-alt absolute inset-y-0 right-0 w-4 border-l border-parchment-edge/60" />

          <div
            className="relative flex h-full flex-col items-center px-6 text-center xs:px-7"
            style={{ paddingTop: ROLLER / 2 + 14, paddingBottom: ROLLER / 2 + 12 }}
          >
            <p className="text-3xs font-extrabold tracking-caps-wide text-seal-dark uppercase">
              Contrat d’invocation
            </p>
            <span className="mt-1.5 h-0.75 w-3/4 border-y border-paper-dark/40" />
            <p className="mt-2 line-clamp-2 font-brush text-base leading-tight text-paper-dark xs:text-lg">
              {giverName}, ta mission de Noël :
            </p>
            <p className="mt-1 text-3xs font-extrabold tracking-caps text-paper-dark/80 uppercase">
              offrir un cadeau à
            </p>

            {/* Zone du prénom : nuage de fumée, puis prénom invoqué */}
            <div ref={zoneRef} className="relative my-2 w-full flex-1">
              <div aria-live="polite" className="absolute inset-0 flex items-center justify-center">
                <AnimatePresence>
                  {revealed && (
                    <motion.p
                      key="name"
                      className={`max-w-full font-display leading-tight break-words text-seal-dark ${nameSize}`}
                      initial={{ scale: 0.3, opacity: 0, filter: 'blur(10px)' }}
                      animate={{
                        scale: 1,
                        opacity: 1,
                        filter: 'blur(0px)',
                        transition: {
                          delay: 0.18,
                          type: 'spring',
                          stiffness: 260,
                          damping: 15,
                          // pas de ressort sur le flou ni l'opacité : un dépassement donnerait blur(-0.03px)
                          filter: { delay: 0.18, duration: 0.45, ease: 'easeOut' },
                          opacity: { delay: 0.18, duration: 0.3 },
                        },
                      }}
                      exit={{ scale: 0.6, opacity: 0, filter: 'blur(6px)', transition: { duration: 0.25 } }}
                    >
                      <NinjaText>{receiverName}</NinjaText>
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>

              <AnimatePresence>
                {revealed && (
                  <motion.span
                    key="stamp"
                    className="absolute top-0 right-0 grid size-9 place-items-center rounded-md border-2 border-seal bg-parchment/80 font-kanji text-lg font-bold text-seal"
                    initial={{ scale: 2.6, opacity: 0, rotate: -30 }}
                    animate={{ scale: 1, opacity: 1, rotate: -10, transition: { delay: 0.8, type: 'spring', stiffness: 420, damping: 16 } }}
                    exit={{ opacity: 0, transition: { duration: 0.2 } }}
                    aria-hidden
                  >
                    秘
                  </motion.span>
                )}
              </AnimatePresence>

              <AnimatePresence initial={false}>{!revealed && <SmokeCover key="cover" />}</AnimatePresence>
            </div>

            <p className="flex items-center gap-1.5 text-2xs font-semibold text-paper-dark">
              <Fingerprint className="h-5 w-4 shrink-0 -rotate-12 text-seal/80" />
              Garde le secret, comme un vrai ninja
            </p>
          </div>
        </div>
      </motion.div>

      {/* ---------- Rouleau du haut (fixe) ---------- */}
      <Roller className="absolute inset-x-0 top-0 z-20" />

      {/* ---------- Rouleau du bas : on le tire pour dérouler ---------- */}
      <motion.button
        ref={rollerRef}
        type="button"
        aria-label="Dérouler le parchemin"
        disabled={!canPull}
        drag={canPull ? 'y' : false}
        dragConstraints={{ top: 0, bottom: height }}
        dragElastic={0.06}
        dragMomentum={false}
        onDragStart={() => {
          dragged.current = true
          setTouched(true)
        }}
        onDragEnd={release}
        onClick={handleRollerClick}
        onKeyDown={(event) => event.key === 'ArrowDown' && canPull && unroll()}
        whileTap={canPull ? { scale: 1.02 } : undefined}
        className={`absolute inset-x-0 z-20 block rounded-md pb-14 outline-offset-4 ${canPull ? 'cursor-grab touch-none active:cursor-grabbing' : 'cursor-default'}`}
        style={{ top: ROLLER, y }}
      >
        <Roller spin={spin} />
        <Tassel swing={canPull} />
      </motion.button>

      {/* Flèches sous le rouleau : indiquent dans quel sens tirer (aucun cadre, pour ne pas évoquer une zone de dépôt) */}
      <AnimatePresence>
        {canPull && (
          <motion.span
            key="arrows"
            className="pointer-events-none absolute inset-x-0 flex justify-center text-flame-lighter drop-shadow-legible"
            style={{ top: ROLLER * 2 + height / 2 }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.2 } }}
            aria-hidden
          >
            <motion.span
              animate={{ y: [0, 10, 0], opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
            >
              <ChevronsDown className="size-9" strokeWidth={2.2} />
            </motion.span>
          </motion.span>
        )}
      </AnimatePresence>

      {/* Main fantôme : montre le geste à faire */}
      <AnimatePresence>
        {canPull && !touched && (
          <motion.span
            key="ghost"
            className="pointer-events-none absolute left-1/2 z-30 ml-3 text-flame-pale drop-shadow-legible"
            style={{ top: ROLLER * 2 + 4 }}
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 1, 1, 0], y: [0, 0, 70, 70] }}
            exit={{ opacity: 0, transition: { duration: 0.15 } }}
            transition={{ duration: 1.9, repeat: Infinity, times: [0, 0.15, 0.75, 1], ease: 'easeInOut' }}
            aria-hidden
          >
            <Hand className="size-8" strokeWidth={1.8} />
          </motion.span>
        )}
      </AnimatePresence>

      {/* ---------- Talisman 封 qui scelle les rouleaux ---------- */}
      <AnimatePresence>
        {sealed && <Talisman key="talisman" giverName={giverName} onBreak={breakSeal} disabled={phase !== 'sealed'} />}
      </AnimatePresence>

      {/* ---------- Crapauds invoqués ---------- */}
      <AnimatePresence>
        {showToads && (
          <motion.div
            key="toads"
            ref={toadsRef}
            className="pointer-events-none scroll-toads absolute -right-1 -bottom-1 z-30 xs:-right-4"
            initial={{ scale: 0, y: 50, rotate: -18, opacity: 0 }}
            animate={{ scale: 1, y: 0, rotate: 5, opacity: 1 }}
            exit={{ scale: 0, y: 20, rotate: 15, opacity: 0, transition: { duration: 0.25 } }}
            transition={{ type: 'spring', stiffness: 260, damping: 13 }}
          >
            <SmokeBurst x="50%" y="60%" count={9} spread={0.55} />
            <motion.div
              className="sticker"
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
            >
              <Character slot="summon" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {burst && <SmokeBurst key={burst.key} x={burst.x} y={burst.y} count={burst.big ? 16 : 9} spread={burst.big ? 1 : 0.6} label={burst.big} />}
    </div>
  )
}

/** Nuage posé sur le prénom : ses boules apparaissent en cascade et s'envolent à l'invocation. */
function SmokeCover() {
  return (
    <motion.div className="scroll-cloud absolute top-1/2 h-28 -translate-y-1/2" initial="hidden" animate="shown" exit="gone" aria-hidden>
      {COVER.map(([x, y, size], i) => (
        <motion.span
          key={i}
          className={`${PUFF} -translate-x-1/2 -translate-y-1/2`}
          style={{ left: `${x}%`, top: `${y}%`, height: `${size}%`, aspectRatio: '1' }}
          variants={{
            hidden: { scale: 0, opacity: 0 },
            shown: { scale: 1, opacity: 1, transition: { delay: i * 0.04, type: 'spring', stiffness: 320, damping: 18 } },
            gone: {
              scale: 1.9,
              opacity: 0,
              x: (x - 50) * 1.4,
              y: (y - 50) * 1.2,
              transition: { duration: 0.6, ease: EASE_OUT },
            },
          }}
        />
      ))}
    </motion.div>
  )
}

/** Empreinte de doigt à l'encre rouge (signature du contrat). */
function Fingerprint({ className = '' }) {
  return (
    <svg viewBox="0 0 24 30" className={className} aria-hidden>
      <g fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
        <ellipse cx="12" cy="15" rx="10" ry="13" strokeDasharray="30 4 18 3" />
        <ellipse cx="12" cy="15" rx="7" ry="9.5" strokeDasharray="16 3 12 3" />
        <ellipse cx="12" cy="15" rx="4" ry="6" strokeDasharray="10 3" />
        <path d="M12 12.5v5" />
      </g>
    </svg>
  )
}
