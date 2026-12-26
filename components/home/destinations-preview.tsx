import { ArrowRight } from 'lucide-react'
import Link from 'next/link'
import { DestinationTile } from '@/components/destination-card'
import Reveal from '@/components/reveal'
import { getDestination } from '@/lib/destinations'

const FEATURED_ORDER = [
  'india',
  'maldives',
  'japan',
  'switzerland',
  'middle-east',
  'southeast-asia',
  'singapore',
  'australia',
  'europe',
]

export default function DestinationsPreview() {
  const destinations = FEATURED_ORDER.map((slug) => getDestination(slug)).filter(
    (destination): destination is NonNullable<typeof destination> => Boolean(destination),
  )

  return (
    <section className="shell py-16 md:py-24" aria-labelledby="discover-heading">
      <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <Reveal>
          <p className="eyebrow">
            <span className="size-1.5 rounded-full bg-highlight" aria-hidden="true" />
            Destination discovery
          </p>
          <h2
            id="discover-heading"
            className="mt-4 max-w-2xl text-4xl font-medium leading-[1.04] sm:text-5xl md:text-6xl"
          >
            Nine worlds.{' '}
            <span className="text-muted-foreground">One planet to explore.</span>
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <Link href="/destinations" className="btn btn-outline">
            Open the world map
            <ArrowRight className="size-4" />
          </Link>
        </Reveal>
      </div>

      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:auto-rows-[304px] lg:grid-cols-3">
        {destinations.map((destination, index) => (
          <Reveal
            key={destination.slug}
            delay={Math.min(index * 0.05, 0.25)}
            className={index === 0 ? 'h-full sm:col-span-2 lg:row-span-2' : 'h-full'}
          >
            <DestinationTile
              destination={destination}
              className={index === 0 ? 'min-h-[420px] sm:min-h-[540px] lg:min-h-0' : ''}
            />
          </Reveal>
        ))}
      </div>

      <p className="mt-8 max-w-3xl text-xs leading-relaxed text-muted-foreground">
        Destination categories are illustrative starting points, not a claim that every
        destination has a fixed package on sale. Tell us what you have in mind and we
        will shape something around it.
      </p>
    </section>
  )
}
