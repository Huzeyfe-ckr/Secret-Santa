import { motion, useTransform } from 'motion/react'

const WIDTH = 600
const COLORS = ['#dc3a2b', '#2f9c57', '#f5c24a', '#f5e9cc'] // rouge, vert, or, blanc : lanternes de Noël
const sag = (x) => 10 + 26 * Math.sin((x / WIDTH) * Math.PI) // le fil pend au milieu

const WIRE = Array.from({ length: 41 }, (_, i) => {
  const x = (i / 40) * WIDTH
  return `${i ? 'L' : 'M'}${x.toFixed(1)} ${sag(x).toFixed(1)}`
}).join(' ')

const LANTERNS = Array.from({ length: 8 }, (_, i) => {
  const x = 45 + i * 73
  return { x, y: sag(x), color: COLORS[i % COLORS.length] }
})

/**
 * Guirlande de lanternes pilotée par le scroll : le fil se tend (pathLength)
 * et les lanternes s'allument une à une selon `progress` (MotionValue 0 → 1).
 */
export default function LanternString({ progress, className = '' }) {
  const pathLength = useTransform(progress, [0, 0.85], [0, 1])
  return (
    <svg viewBox={`0 0 ${WIDTH} 84`} className={className} aria-hidden focusable="false">
      <defs>
        <filter id="lantern-glow" x="-100%" y="-100%" width="300%" height="300%">
          <feGaussianBlur stdDeviation="6" />
        </filter>
      </defs>
      <path d={WIRE} stroke="rgb(212 206 240 / 0.12)" strokeWidth="2" fill="none" />
      <motion.path d={WIRE} stroke="#d4cef0" strokeOpacity="0.6" strokeWidth="2" fill="none" style={{ pathLength }} />
      {LANTERNS.map((lantern, i) => (
        <SmallLantern key={i} {...lantern} progress={progress} threshold={(lantern.x / WIDTH) * 0.85} />
      ))}
    </svg>
  )
}

function SmallLantern({ x, y, color, progress, threshold }) {
  const lit = useTransform(progress, [threshold, threshold + 0.06], [0, 1])
  const scale = useTransform(lit, [0, 1], [0.7, 1])
  return (
    <g transform={`translate(${x} ${y})`}>
      <line x1="0" y1="0" x2="0" y2="6" stroke="#1d1611" strokeWidth="2" />
      <motion.ellipse cx="0" cy="22" rx="18" ry="20" fill={color} filter="url(#lantern-glow)" style={{ opacity: lit }} />
      <rect x="-12" y="8" width="24" height="28" rx="11" fill="rgb(212 206 240 / 0.14)" />
      <motion.g style={{ opacity: lit, scale }}>
        <rect x="-12" y="8" width="24" height="28" rx="11" fill={color} />
        <path d="M-11 16 H11 M-12 22 H12 M-11 28 H11" stroke="#1d1611" strokeOpacity="0.25" strokeWidth="1.2" />
      </motion.g>
      <rect x="-6" y="5" width="12" height="4" rx="1" fill="#1d1611" />
      <rect x="-6" y="35" width="12" height="4" rx="1" fill="#1d1611" />
    </g>
  )
}
