import { motion } from 'motion/react'

const VARIANTS = {
  // Désactivé : fond opaque (pas de transparence) pour rester lisible sur la barre fixe.
  primary:
    'bg-linear-to-b from-flame-300 to-flame-500 text-night-950 shadow-glow hover:from-flame-200 hover:to-flame-400 disabled:from-night-700 disabled:to-night-700 disabled:text-mist-400',
  secondary: 'glass text-mist-50 hover:bg-night-700/70 disabled:opacity-40',
  ghost: 'text-mist-200 hover:bg-white/6 hover:text-mist-50 disabled:opacity-40',
  danger:
    'bg-linear-to-b from-seal-400 to-seal-600 text-white shadow-[0_10px_30px_-12px_var(--color-seal-500)] hover:from-seal-300 hover:to-seal-500 disabled:opacity-40',
}

const SIZES = {
  sm: 'h-10 gap-1.5 px-4 text-sm',
  md: 'h-12 gap-2 px-5 text-base',
  lg: 'h-14 gap-2.5 px-7 text-lg',
}

/**
 * Bouton du design system : variantes de couleur, tailles, icônes Lucide
 * et micro-interactions Motion (survol / appui).
 */
export default function Button({
  variant = 'primary',
  size = 'md',
  icon: Icon,
  iconRight: IconRight,
  className = '',
  disabled,
  type = 'button',
  children,
  ...props
}) {
  return (
    <motion.button
      type={type}
      disabled={disabled}
      whileHover={disabled ? undefined : { y: -2 }}
      whileTap={disabled ? undefined : { scale: 0.95 }}
      transition={{ type: 'spring', stiffness: 420, damping: 24 }}
      className={`inline-flex shrink-0 items-center justify-center rounded-full font-bold tracking-tight whitespace-nowrap transition-colors select-none disabled:cursor-not-allowed disabled:shadow-none ${VARIANTS[variant]} ${SIZES[size]} ${className}`}
      {...props}
    >
      {Icon && <Icon aria-hidden className="size-[1.15em] shrink-0" strokeWidth={2.4} />}
      {children}
      {IconRight && <IconRight aria-hidden className="size-[1.15em] shrink-0" strokeWidth={2.4} />}
    </motion.button>
  )
}
