import { motion } from 'motion/react'

const VARIANTS = {
  // Désactivé : fond opaque (pas de transparence) pour rester lisible sur la barre fixe.
  primary:
    'bg-linear-to-b from-flame-lighter to-flame text-night-darkest shadow-glow hover:from-flame-pale hover:to-flame-bright disabled:from-night-light disabled:to-night-light disabled:text-mist-dark',
  secondary: 'glass text-mist-pale hover:bg-night-light/70 disabled:opacity-40',
  // Fond discret : reste lisible même posé sur le village illustré
  ghost: 'glass-soft text-mist-lighter hover:bg-night-light hover:text-mist-pale disabled:opacity-40',
  danger:
    'bg-linear-to-b from-seal-light to-seal-dark text-chalk shadow-glow-danger hover:from-seal-lighter hover:to-seal disabled:opacity-40',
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
      {Icon && <Icon aria-hidden className="size-icon shrink-0" strokeWidth={2.4} />}
      {children}
      {IconRight && <IconRight aria-hidden className="size-icon shrink-0" strokeWidth={2.4} />}
    </motion.button>
  )
}
