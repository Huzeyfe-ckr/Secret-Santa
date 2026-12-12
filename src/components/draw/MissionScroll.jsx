import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useAnimate, useMotionValue, useReducedMotion, useTransform } from 'motion/react'
import { ChevronsDown, Hand } from 'lucide-react'
import { Character } from '../stickers'
import NinjaText from '../ui/NinjaText'

const ROLLER = 34 // px : épaisseur d'un rouleau
const TAIL = 80 // px : place sous le rouleau du bas (gland + crapauds)
const EASE_OUT = [0.22, 1, 0.36, 1]
const EASE_IN_OUT = [0.65, 0, 0.35, 1]
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

// Dégradés « cylindre » (clair au milieu, sombre sur les bords) pour les rouleaux
const CAP = 'bg-[linear-gradient(180deg,#4a1820,#a23c49_28%,#e3848f_48%,#a23c49_70%,#3d131a)]'
const GOLD = 'bg-[linear-gradient(180deg,#5a3f12,#f3d27a_45%,#b8892c_72%,#4d3510)]'
const BODY = 'bg-[linear-gradient(180deg,#112824,#3a6f63_30%,#86bfb0_50%,#3a6f63_68%,#0e221f)]'
const KNOB = 'bg-[linear-gradient(180deg,#0d0d0d,#4a4a4a_45%,#111)]'

// Fumée façon dessin animé : boule blanche ombrée, cernée d'un trait lilas
const PUFF =
  'absolute rounded-full bg-[radial-gradient(circle_at_38%_32%,#ffffff,#eeeaf6_45%,#c9c2da)] shadow-[inset_0_-5px_9px_rgb(80_70_120/0.22),0_0_0_1.5px_rgb(140_130_175/0.55)]'

// Frise latérale du papier : spirale de nuage + petit crapaud, en motif répété
const BAND = `url("data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns='http://www.w3.org/2000/svg' width='16' height='56' viewBox='0 0 16 56'>
    <path d='M4 9c5-4 10-1 9 4-1 4-6 4-7 1-1-2 1-4 3-3' fill='none' stroke='#c4847c' stroke-width='1.8' stroke-linecap='round'/>
    <g transform='translate(8 40)' fill='#4f7f70'>
      <ellipse rx='6' ry='4.4'/><circle cx='-3.4' cy='-3.6' r='2.3'/><circle cx='3.4' cy='-3.6' r='2.3'/>
      <circle cx='-3.4' cy='-3.9' r='0.9' fill='#17302a'/><circle cx='3.4' cy='-3.9' r='0.9' fill='#17302a'/>
      <path d='M-3 1c2 1.6 4 1.6 6 0' stroke='#17302a' stroke-width='0.8' fill='none'/>
    </g>
  </svg>`,
)}")`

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
 *   sealed    → un talisman 封 lie les deux rouleaux : le toucher le déchire en deux (étincelles)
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
  const alive = useRef(true)
  const onPhaseRef = useRef(onPhaseChange)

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
    onPhaseRef.current = onPhaseChange
  })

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

  function breakSeal() {
    if (phase !== 'sealed') return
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
      navigator.vibrate?.([30, 40, 70])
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

  // Taille du prénom selon sa longueur et la largeur d'écran (Shojumaru est une police très large)
  const nameSize =
    receiverName.length <= 7
      ? 'text-4xl min-[400px]:text-5xl'
      : receiverName.length <= 12
        ? 'text-3xl min-[400px]:text-4xl'
        : 'text-[1.35rem] min-[400px]:text-[1.7rem] sm:text-3xl'
  const canPull = phase === 'unsealed'

  return (
    <div
      ref={scope}
      className="relative mx-auto w-[min(92vw,340px)] select-none"
      style={{ height: ROLLER * 2 + height + TAIL }}
    >
      {/* Mesure de la hauteur du papier déroulé (dépend de la hauteur d'écran) */}
      <div ref={measureRef} className="invisible absolute h-[clamp(16rem,calc(100svh-24rem),24rem)] w-px" aria-hidden />

      {/* ---------- Papier : se dévoile de haut en bas en suivant le rouleau ---------- */}
      <motion.div
        className="absolute inset-x-[29px] z-10 overflow-hidden shadow-[0_18px_30px_-16px_rgb(0_0_0/0.75)]"
        style={{ top: ROLLER / 2, height: paperHeight }}
      >
        <div className="relative bg-[#f4ebd3] text-ink" style={{ height: height + ROLLER }}>
          <div className="paper-grain absolute inset-0" />
          <span
            className="absolute inset-y-0 left-0 w-4 border-r border-[#a98d5f]/60 bg-[#cdb38a]"
            style={{ backgroundImage: BAND }}
          />
          <span
            className="absolute inset-y-0 right-0 w-4 border-l border-[#a98d5f]/60 bg-[#cdb38a]"
            style={{ backgroundImage: BAND, backgroundPositionY: 28 }}
          />

          <div
            className="relative flex h-full flex-col items-center px-6 text-center min-[400px]:px-7"
            style={{ paddingTop: ROLLER / 2 + 14, paddingBottom: ROLLER / 2 + 12 }}
          >
            <p className="text-[0.62rem] font-extrabold tracking-[0.24em] text-seal-600 uppercase">
              Contrat d’invocation
            </p>
            <span className="mt-1.5 h-[3px] w-3/4 border-y border-paper-700/40" />
            <p className="mt-2 line-clamp-2 font-brush text-base leading-tight text-paper-700 min-[400px]:text-lg">
              {giverName}, ta mission de Noël :
            </p>
            <p className="mt-1 text-[0.62rem] font-extrabold tracking-[0.2em] text-paper-700/80 uppercase">
              offrir un cadeau à
            </p>

            {/* Zone du prénom : nuage de fumée, puis prénom invoqué */}
            <div ref={zoneRef} className="relative my-2 w-full flex-1">
              <div aria-live="polite" className="absolute inset-0 flex items-center justify-center">
                <AnimatePresence>
                  {revealed && (
                    <motion.p
                      key="name"
                      data-name
                      className={`max-w-full font-display leading-tight break-words text-seal-600 ${nameSize}`}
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
                    className="absolute top-0 right-0 grid size-9 place-items-center rounded-md border-2 border-seal-500 bg-[#f4ebd3]/80 font-kanji text-lg font-bold text-seal-500"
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

            <p className="flex items-center gap-1.5 text-[0.7rem] font-semibold text-paper-700">
              <Fingerprint className="h-5 w-4 shrink-0 -rotate-12 text-seal-500/80" />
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

      {/* Piste en pointillés : là où le papier va se dérouler */}
      <AnimatePresence>
        {(phase === 'sealed' || phase === 'unsealed') && (
          <motion.span
            key="track"
            className="pointer-events-none absolute inset-x-[29px] rounded-sm border-2 border-dashed border-mist-200/15 bg-white/2"
            style={{ top: ROLLER * 2 + 8, height: height - 16 }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.2 } }}
            aria-hidden
          >
            <motion.span
              className="absolute bottom-3 left-1/2 -translate-x-1/2 text-mist-200/30"
              animate={{ y: [0, 6, 0] }}
              transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
            >
              <ChevronsDown className="size-7" />
            </motion.span>
          </motion.span>
        )}
      </AnimatePresence>

      {/* Main fantôme : montre le geste à faire */}
      <AnimatePresence>
        {canPull && !touched && (
          <motion.span
            key="ghost"
            className="pointer-events-none absolute left-1/2 z-30 ml-3 text-flame-200 drop-shadow-[0_2px_6px_rgb(0_0_0/0.8)]"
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
            className="pointer-events-none absolute -right-1 z-30 w-[40%] min-[400px]:-right-4 min-[400px]:w-[44%]"
            style={{ bottom: -4 }}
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

/** Rouleau horizontal : boutons noirs, embouts rouges, bagues dorées, papier enroulé vert. */
function Roller({ className = '', spin }) {
  return (
    <span className={`relative block h-[34px] w-full drop-shadow-[0_6px_8px_rgb(0_0_0/0.45)] ${className}`} aria-hidden>
      <span className={`absolute inset-y-[9px] left-0 w-[7px] rounded-l-[3px] ${KNOB}`} />
      <span className={`absolute inset-y-[9px] right-0 w-[7px] rounded-r-[3px] ${KNOB}`} />
      <span className={`absolute inset-y-[2px] left-[6px] w-[18px] rounded-l-[7px] ${CAP}`} />
      <span className={`absolute inset-y-[2px] right-[6px] w-[18px] rounded-r-[7px] ${CAP}`} />
      <span className={`absolute inset-y-0 left-[24px] w-[5px] ${GOLD}`} />
      <span className={`absolute inset-y-0 right-[24px] w-[5px] ${GOLD}`} />
      <span className={`absolute inset-y-0 right-[29px] left-[29px] ${BODY}`} />
      {spin && (
        <motion.span
          className="absolute inset-y-0 right-[29px] left-[29px] bg-[repeating-linear-gradient(180deg,transparent_0_7px,rgb(0_0_0/0.2)_7px_8px)]"
          style={{ backgroundPosition: spin }}
        />
      )}
    </span>
  )
}

/** Cordon + gland rouge accroché au rouleau du bas : c'est la poignée qu'on tire. */
function Tassel({ swing }) {
  return (
    <span className="absolute top-[34px] left-1/2 flex -translate-x-1/2 justify-center px-6" aria-hidden>
      <motion.span
        className="flex origin-top flex-col items-center"
        animate={swing ? { rotate: [-8, 8] } : { rotate: 0 }}
        transition={swing ? { duration: 1.1, repeat: Infinity, repeatType: 'mirror', ease: 'easeInOut' } : { duration: 0.3 }}
      >
        <span className="h-4 w-0.5 bg-seal-700" />
        <span className="size-3.5 rounded-full bg-[radial-gradient(circle_at_35%_30%,var(--color-flame-200),var(--color-flame-500)_60%,var(--color-flame-600))] shadow" />
        <span className="-mt-0.5 h-8 w-3.5 rounded-b-md bg-[repeating-linear-gradient(90deg,var(--color-seal-500)_0_2px,var(--color-seal-700)_2px_3px)]" />
      </motion.span>
    </span>
  )
}

const TORN_TOP = 'polygon(0 0,100% 0,100% 94%,84% 100%,68% 91%,52% 100%,36% 91%,20% 100%,0 92%)'
const TORN_BOTTOM = 'polygon(0 8%,20% 0,36% 9%,52% 0,68% 9%,84% 0,100% 6%,100% 100%,0 100%)'
const SPARKS = Array.from({ length: 9 }, (_, i) => {
  const angle = (i / 9) * Math.PI * 2
  return { x: Math.cos(angle) * 58, y: Math.sin(angle) * 48 }
})

/**
 * Talisman en papier qui lie les deux rouleaux. Le toucher le déchire en deux :
 * l'animation de sortie (AnimatePresence) envoie les deux moitiés de part et d'autre, avec des étincelles.
 */
function Talisman({ giverName, onBreak, disabled }) {
  return (
    <motion.button
      type="button"
      onClick={onBreak}
      disabled={disabled}
      aria-label={`Briser le sceau du parchemin de ${giverName}`}
      className="absolute left-1/2 z-30 w-10 -translate-x-1/2 cursor-pointer outline-offset-4"
      style={{ top: -12, height: ROLLER * 2 + 24 }}
      initial="hidden"
      animate="shown"
      exit="torn"
      whileHover={{ scale: 1.07 }}
      whileTap={{ scale: 0.93 }}
      variants={{
        hidden: { scale: 1.7, opacity: 0 },
        shown: { scale: 1, opacity: 1, transition: { type: 'spring', stiffness: 320, damping: 18 } },
        torn: { scale: 1, opacity: 1 },
      }}
    >
      <motion.span
        className="pointer-events-none absolute -inset-2 rounded-lg border-2 border-flame-300"
        animate={{ scale: [1, 1.3], opacity: [0.85, 0] }}
        transition={{ duration: 1.5, repeat: Infinity, ease: 'easeOut' }}
        variants={{ torn: { opacity: 0, transition: { duration: 0.1 } } }}
        aria-hidden
      />
      {/* bande intacte */}
      <motion.span className="absolute inset-0" variants={{ torn: { opacity: 0, transition: { duration: 0 } } }} aria-hidden>
        <TalismanPaper whole />
      </motion.span>
      {/* les deux moitiés, visibles seulement pendant la déchirure */}
      <motion.span
        className="absolute inset-x-0 top-0 h-1/2 opacity-0"
        style={{ clipPath: TORN_TOP }}
        variants={{
          torn: {
            x: -30,
            y: -50,
            rotate: -40,
            opacity: [1, 1, 0],
            transition: { duration: 0.55, ease: EASE_OUT, opacity: { duration: 0.55, times: [0, 0.6, 1] } },
          },
        }}
        aria-hidden
      >
        <TalismanPaper top />
      </motion.span>
      <motion.span
        className="absolute inset-x-0 bottom-0 h-1/2 opacity-0"
        style={{ clipPath: TORN_BOTTOM }}
        variants={{
          torn: {
            x: 26,
            y: 70,
            rotate: 34,
            opacity: [1, 1, 0],
            transition: { duration: 0.6, ease: [0.55, 0, 1, 0.45], opacity: { duration: 0.6, times: [0, 0.6, 1] } },
          },
        }}
        aria-hidden
      >
        <TalismanPaper />
      </motion.span>
      {SPARKS.map((spark, i) => (
        <motion.span
          key={i}
          className="pointer-events-none absolute top-1/2 left-1/2 size-1.5 rounded-full bg-flame-200 opacity-0 shadow-[0_0_8px_2px_var(--color-flame-400)]"
          variants={{
            torn: { x: spark.x, y: spark.y, opacity: [0, 1, 0], scale: [0.5, 1.4, 0.2], transition: { duration: 0.55, ease: EASE_OUT } },
          }}
          aria-hidden
        />
      ))}
    </motion.button>
  )
}

/** Bande de papier du talisman ; chaque moitié en affiche une partie (le kanji est coupé en deux). */
function TalismanPaper({ top = false, whole = false }) {
  return (
    <span
      className={`absolute inset-x-0 flex flex-col items-center justify-center rounded-[3px] bg-[#f6ecd2] shadow-[0_4px_10px_rgb(0_0_0/0.45)] ${whole ? 'h-full' : 'h-[200%]'}`}
      style={{ top: whole || top ? 0 : '-100%' }}
    >
      <span className="absolute inset-y-1 left-1 w-[2px] bg-seal-500" />
      <span className="absolute inset-y-1 right-1 w-[2px] bg-seal-500" />
      <span className="font-kanji text-2xl leading-none font-bold text-seal-600">封</span>
    </span>
  )
}

/** Nuage posé sur le prénom : ses boules apparaissent en cascade et s'envolent à l'invocation. */
function SmokeCover() {
  return (
    <motion.div className="absolute inset-x-[2%] top-1/2 h-28 -translate-y-1/2" initial="hidden" animate="shown" exit="gone" aria-hidden>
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

/** Explosion de fumée (nuages qui partent en couronne) + onomatopée « Pouf ! ». */
function SmokeBurst({ x, y, count = 14, spread = 1, label = false }) {
  const reduce = useReducedMotion()
  const [puffs] = useState(() =>
    Array.from({ length: count }, (_, i) => {
      const angle = (i / count) * Math.PI * 2 + Math.random() * 0.5
      const distance = (70 + Math.random() * 60) * spread
      return {
        id: i,
        x: Math.cos(angle) * distance * 1.25,
        y: Math.sin(angle) * distance * 0.8,
        size: (46 + Math.random() * 36) * Math.max(spread, 0.6),
        delay: Math.random() * 0.08,
      }
    }),
  )

  if (reduce) return null

  return (
    <div className="pointer-events-none absolute z-40" style={{ left: x, top: y }} aria-hidden>
      {puffs.map((p) => (
        <motion.span
          key={p.id}
          className={`${PUFF} -translate-x-1/2 -translate-y-1/2`}
          style={{ width: p.size, height: p.size }}
          initial={{ x: 0, y: 0, scale: 0.2, opacity: 1 }}
          animate={{ x: p.x, y: p.y, scale: [0.2, 1.15, 1.45], opacity: [1, 1, 0] }}
          transition={{ duration: 1, delay: p.delay, ease: EASE_OUT, opacity: { duration: 1, delay: p.delay, times: [0, 0.55, 1] } }}
        />
      ))}
      {label && (
        <motion.span
          className="ink-outline absolute -translate-x-1/2 -translate-y-1/2 font-display text-4xl whitespace-nowrap text-mist-50"
          initial={{ scale: 0, rotate: -20, opacity: 0, y: 0 }}
          animate={{ scale: [0, 1.3, 1], rotate: -8, opacity: [0, 1, 1, 0], y: -86 }}
          transition={{ duration: 1.2, ease: EASE_OUT, opacity: { duration: 1.2, times: [0, 0.12, 0.75, 1] } }}
        >
          Pouf&nbsp;!
        </motion.span>
      )}
    </div>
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
