import { useEffect, useRef, useState } from 'react'
import { motion, useAnimate, useReducedMotion } from 'motion/react'

const EASE_IN_OUT = [0.65, 0, 0.35, 1]
const CLOSED_CLIP = 'inset(0% 50% 0% 50%)'
const OPEN_CLIP = 'inset(0% 0% 0% 0%)'
// Les rouleaux font 9 % de la largeur : 455 % de leur propre largeur = 41 % du parchemin.
const ROD_SHIFT = '455.6%'

/**
 * Parchemin de mission animé (pièce maîtresse de l'écran 3), façon makimono.
 *
 * Calques (du fond vers l'avant) :
 *   papier (z-10) → rouleaux gauche/droite (z-20) → cordon + sceau (z-30)
 *
 * Ouverture (timeline Motion via useAnimate) :
 *   1. le sceau saute et le cordon se dénoue
 *   2. les deux rouleaux s'écartent pendant que le papier se dévoile depuis le centre (clip-path)
 *   3. le prénom s'écrit au pinceau (clip-path de gauche à droite)
 *   4. le tampon 秘 (« secret ») est apposé
 * La fermeture rejoue la séquence à l'envers.
 *
 * @param {boolean} isOpen        état voulu (le parent pilote)
 * @param {() => void} onSealClick clic sur le sceau
 * @param {(state: 'open'|'closed') => void} onAnimationComplete fin d'une séquence
 */
export default function MissionScroll({ giverName, receiverName, isOpen, onSealClick, onAnimationComplete }) {
  const [scope, animate] = useAnimate()
  const reduce = useReducedMotion()
  // Le prénom n'est inséré dans le DOM qu'à l'ouverture (anti-spoiler),
  // et retiré une fois le parchemin roulé.
  const [showName, setShowName] = useState(isOpen)
  const previous = useRef(isOpen)
  const onCompleteRef = useRef(onAnimationComplete)

  useEffect(() => {
    onCompleteRef.current = onAnimationComplete
  })

  useEffect(() => {
    if (previous.current === isOpen) return // rien à animer (montage, StrictMode)
    previous.current = isOpen

    let cancelled = false
    const speed = reduce ? 0 : 1
    if (isOpen) setShowName(true)

    const sequence = isOpen ? openSequence : closeSequence
    sequence(animate, scope.current, speed).then(() => {
      if (cancelled) return
      if (!isOpen) setShowName(false)
      onCompleteRef.current?.(isOpen ? 'open' : 'closed')
    })

    return () => {
      cancelled = true
    }
  }, [isOpen, animate, scope, reduce])

  const longName = (receiverName?.length ?? 0) > 11

  return (
    <div ref={scope} className="relative mx-auto aspect-[3/2] w-[min(90vw,420px)] select-none">
      {/* Papier : se dévoile depuis le centre */}
      <div
        data-paper
        className="absolute inset-x-[4%] inset-y-[9%] z-10 overflow-hidden rounded-sm bg-paper-50 shadow-[0_20px_40px_-18px_rgb(0_0_0/0.7)]"
        style={{ clipPath: CLOSED_CLIP }}
      >
        <div className="paper-grain absolute inset-0" />
        {/* Bordures de brocart */}
        <div className="absolute inset-x-0 top-0 h-[9%] bg-[repeating-linear-gradient(90deg,var(--color-night-700)_0_14px,var(--color-night-600)_14px_16px)]" />
        <div className="absolute inset-x-0 bottom-0 h-[9%] bg-[repeating-linear-gradient(90deg,var(--color-night-700)_0_14px,var(--color-night-600)_14px_16px)]" />

        <div className="relative flex h-full flex-col items-center justify-center px-[13%] text-center text-ink">
          <span
            data-stamp
            className="absolute top-[3%] right-[7%] grid size-9 rotate-[-8deg] place-items-center rounded-md border-2 border-seal-500 bg-paper-50/80 font-kanji text-lg font-bold text-seal-500 opacity-0 sm:size-11 sm:text-2xl"
            aria-hidden
          >
            秘
          </span>
          <p className="text-[0.6rem] font-extrabold tracking-[0.28em] text-seal-600 uppercase sm:text-[0.68rem]">
            Mission top secrète
          </p>
          <p className="mt-1 line-clamp-2 max-w-full font-brush text-base leading-tight text-paper-700 sm:text-lg">{giverName}, ta mission de Noël :</p>
          <p className="mt-1 text-[0.6rem] font-extrabold tracking-[0.2em] text-paper-700/80 uppercase sm:text-[0.68rem]">
            offrir un cadeau à
          </p>
          <p
            data-name
            className={`mt-1 max-w-full leading-tight break-words text-seal-600 font-display ${
              longName ? 'text-2xl sm:text-3xl' : 'text-3xl sm:text-4xl'
            }`}
            style={{ clipPath: 'inset(0% 100% 0% 0%)' }}
            aria-live="polite"
          >
            {showName ? receiverName : ' '}
          </p>
          <p className="mt-1.5 text-[0.7rem] font-semibold text-paper-700 sm:text-xs">🎄 Garde le secret, comme un vrai ninja</p>
        </div>
      </div>

      {/* Rouleaux (collés au centre quand le parchemin est fermé) */}
      <Rod data-rod-left className="left-[41%]" />
      <Rod data-rod-right className="left-1/2" />

      {/* Cordon + sceau */}
      <div data-cord className="pointer-events-none absolute top-1/2 left-[38%] z-30 h-[5%] w-[24%] -translate-y-1/2 rounded-full bg-seal-500 shadow-md" aria-hidden>
        <span className="absolute top-full left-[30%] h-8 w-1 origin-top rotate-[10deg] rounded-full bg-seal-600" />
        <span className="absolute top-full left-[62%] h-7 w-1 origin-top -rotate-[12deg] rounded-full bg-seal-600" />
      </div>
      <button
        data-seal
        type="button"
        onClick={onSealClick}
        disabled={isOpen}
        aria-label={`Briser le sceau et dérouler le parchemin de ${giverName}`}
        className="absolute top-1/2 left-1/2 z-30 grid aspect-square w-[20%] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-[radial-gradient(circle_at_35%_30%,var(--color-seal-400),var(--color-seal-600)_58%,var(--color-seal-700))] shadow-[0_8px_18px_-4px_rgb(0_0_0/0.55),inset_0_-3px_6px_rgb(0_0_0/0.3)] transition-[scale] hover:scale-110 disabled:cursor-default"
      >
        {!isOpen && (
          <motion.span
            aria-hidden
            className="absolute inset-0 rounded-full border-2 border-flame-300"
            animate={{ scale: [1, 1.7], opacity: [0.9, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: 'easeOut' }}
          />
        )}
        <span className="grid size-[76%] place-items-center rounded-full border border-dashed border-seal-700/70">
          <svg viewBox="-10 -10 20 20" className="size-1/2 text-flame-200" aria-hidden>
            <path d="M0 -9 L2.2 -2.2 L9 0 L2.2 2.2 L0 9 L-2.2 2.2 L-9 0 L-2.2 -2.2 Z" fill="currentColor" />
            <circle r="1.8" fill="var(--color-seal-600)" />
          </svg>
        </span>
      </button>
    </div>
  )
}

/** Rouleau de bois + papier enroulé (cylindre vertical). */
function Rod({ className = '', ...props }) {
  return (
    <div className={`absolute inset-y-0 z-20 w-[9%] ${className}`} aria-hidden {...props}>
      <span className="absolute inset-x-[22%] top-0 h-[7%] rounded-t-md bg-linear-to-r from-[#5a3418] via-[#a8713d] to-[#5a3418]" />
      <span className="absolute inset-x-0 top-[6%] bottom-[6%] rounded-[5px] bg-[linear-gradient(90deg,#b8955a,#fdf7e6_42%,#f0dfb8_62%,#a8834a)] shadow-[0_10px_20px_-8px_rgb(0_0_0/0.6)]">
        <span className="absolute inset-x-0 top-[3%] h-[9%] bg-[linear-gradient(90deg,#1c1840,#3a3078_45%,#1c1840)]" />
        <span className="absolute inset-x-0 bottom-[3%] h-[9%] bg-[linear-gradient(90deg,#1c1840,#3a3078_45%,#1c1840)]" />
      </span>
      <span className="absolute inset-x-[22%] bottom-0 h-[7%] rounded-b-md bg-linear-to-r from-[#5a3418] via-[#a8713d] to-[#5a3418]" />
    </div>
  )
}

/** Séquence d'ouverture. `speed` = 0 si l'utilisateur préfère réduire les animations. */
async function openSequence(animate, root, speed) {
  const $ = (selector) => root.querySelector(selector)
  const unroll = { duration: 0.9 * speed, ease: EASE_IN_OUT }

  await animate($('[data-seal]'), { scale: [1, 1.3, 0], rotate: [0, -14, 40], opacity: [1, 1, 0] }, { duration: 0.5 * speed, ease: 'easeInOut' })
  await animate($('[data-cord]'), { scaleX: [1, 1.2, 0], opacity: [1, 1, 0] }, { duration: 0.3 * speed })
  await Promise.all([
    animate($('[data-rod-left]'), { x: ['0%', `-${ROD_SHIFT}`] }, unroll),
    animate($('[data-rod-right]'), { x: ['0%', ROD_SHIFT] }, unroll),
    animate($('[data-paper]'), { clipPath: [CLOSED_CLIP, OPEN_CLIP] }, unroll),
  ])
  await animate($('[data-name]'), { clipPath: ['inset(0% 100% 0% 0%)', 'inset(0% 0% 0% 0%)'] }, { duration: 0.6 * speed, ease: 'easeOut' })
  await animate($('[data-stamp]'), { scale: [2.4, 1], opacity: [0, 1] }, speed ? { type: 'spring', stiffness: 400, damping: 18 } : { duration: 0 })
  await animate(root, { scale: [1, 1.04] }, speed ? { type: 'spring', stiffness: 170, damping: 15 } : { duration: 0 })
}

/** Séquence de fermeture (inverse de l'ouverture) + petit rebond final. */
async function closeSequence(animate, root, speed) {
  const $ = (selector) => root.querySelector(selector)
  const roll = { duration: 0.7 * speed, ease: EASE_IN_OUT }

  await Promise.all([
    animate(root, { scale: [1.04, 1] }, { duration: 0.3 * speed }),
    animate($('[data-stamp]'), { opacity: [1, 0] }, { duration: 0.25 * speed }),
    animate($('[data-name]'), { clipPath: ['inset(0% 0% 0% 0%)', 'inset(0% 0% 0% 100%)'] }, { duration: 0.35 * speed, ease: 'easeIn' }),
  ])
  await Promise.all([
    animate($('[data-rod-left]'), { x: [`-${ROD_SHIFT}`, '0%'] }, roll),
    animate($('[data-rod-right]'), { x: [ROD_SHIFT, '0%'] }, roll),
    animate($('[data-paper]'), { clipPath: [OPEN_CLIP, CLOSED_CLIP] }, roll),
  ])
  $('[data-name]').style.clipPath = 'inset(0% 100% 0% 0%)'
  await animate($('[data-cord]'), { scaleX: [0, 1], opacity: [0, 1] }, { duration: 0.25 * speed })
  await animate($('[data-seal]'), { scale: [0, 1.3, 1], rotate: [40, -10, 0], opacity: [0, 1, 1] }, { duration: 0.45 * speed, ease: 'easeOut' })
  await animate(root, { y: [0, 6, 0] }, { duration: 0.3 * speed })
}
