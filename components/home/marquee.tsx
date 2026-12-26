import { DESTINATIONS } from '@/lib/destinations'

const items = ['Escape to Explore', ...DESTINATIONS.map((destination) => destination.name), 'Tailor-made journeys']

export default function Marquee() {
  return (
    <div className="relative overflow-hidden border-y border-line bg-surface/25 py-5" aria-hidden="true">
      <div className="flex w-max animate-marquee items-center gap-10 pr-10">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex items-center gap-10">
            {items.map((item, index) => (
              <span
                key={`${copy}-${item}-${index}`}
                className="flex items-center gap-10 whitespace-nowrap font-display text-2xl font-medium uppercase tracking-[0.16em] text-foreground/25 sm:text-3xl"
              >
                {item}
                <span className="size-2 shrink-0 rounded-full bg-highlight/80" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
