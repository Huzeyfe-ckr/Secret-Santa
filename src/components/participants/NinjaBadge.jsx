import { badgeFor, initialOf } from '../../lib/palette'
import NinjaText from '../ui/NinjaText'

/** Avatar « tête de ninja » : bandeau noué et initiale du participant. */
export default function NinjaBadge({ id, name, className = 'size-10 text-base' }) {
  return (
    <span className={`relative grid shrink-0 place-items-center ${className}`} aria-hidden>
      {/* pans du bandeau qui dépassent */}
      <span className="absolute top-[16%] -right-[14%] h-[13%] w-[34%] origin-left rotate-[22deg] rounded-r-full bg-ink" />
      <span className="absolute top-[21%] -right-[10%] h-[11%] w-[28%] origin-left rotate-[52deg] rounded-r-full bg-ink" />
      <span
        className={`relative grid size-full place-items-center overflow-hidden rounded-full bg-linear-to-br font-display text-night-950 shadow-[inset_0_-4px_8px_rgb(0_0_0/0.25)] ${badgeFor(id)}`}
      >
        <span className="absolute inset-x-0 top-[13%] h-[15%] bg-ink" />
        <span className="mt-[26%] text-[1.15em] leading-none">
          <NinjaText>{initialOf(name)}</NinjaText>
        </span>
      </span>
    </span>
  )
}
