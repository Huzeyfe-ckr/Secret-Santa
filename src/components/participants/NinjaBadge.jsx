import { badgeFor, initialOf } from '../../lib/ninja'
import NinjaText from '../ui/NinjaText'

/** Avatar « tête de ninja » : bandeau noué et initiale du participant. */
export default function NinjaBadge({ id, name, className = 'size-10 text-base' }) {
  return (
    <span className={`relative grid shrink-0 place-items-center ${className}`} aria-hidden>
      {/* pans du bandeau qui dépassent */}
      <span className="ninja-tail-upper absolute origin-left rounded-r-full bg-ink" />
      <span className="ninja-tail-lower absolute origin-left rounded-r-full bg-ink" />
      <span
        className={`relative grid size-full place-items-center overflow-hidden rounded-full bg-linear-to-br font-display text-night-darkest inset-shadow-badge ${badgeFor(id)}`}
      >
        <span className="ninja-headband absolute inset-x-0 bg-ink" />
        <span className="ninja-initial text-badge leading-none">
          <NinjaText>{initialOf(name)}</NinjaText>
        </span>
      </span>
    </span>
  )
}
