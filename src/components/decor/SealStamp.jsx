import { motion } from 'motion/react'

/** Sceau circulaire « mission secrète » qui tourne lentement, kanji 忍 (shinobi) au centre. */
export default function SealStamp({ className = '' }) {
  return (
    <motion.svg
      viewBox="0 0 120 120"
      className={className}
      aria-hidden
      animate={{ rotate: 360 }}
      transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
    >
      <defs>
        <path id="seal-circle" d="M60,60 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0" />
      </defs>
      <circle cx="60" cy="60" r="56" fill="none" stroke="currentColor" strokeWidth="2" />
      <circle cx="60" cy="60" r="33" fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3 4" />
      <text fill="currentColor" fontSize="10.5" fontWeight="700" letterSpacing="3.4" fontFamily="Manrope Variable, sans-serif">
        <textPath href="#seal-circle">MISSION SECRÈTE ✦ TOP SECRET ✦ CADEAU ✦</textPath>
      </text>
      <text x="60" y="71" textAnchor="middle" fontSize="30" fontWeight="700" fill="currentColor" fontFamily="var(--font-kanji)">
        忍
      </text>
    </motion.svg>
  )
}
