import { ArrowRight, ArrowUpRight } from 'lucide-react'
import Link from 'next/link'
import Reveal from '@/components/reveal'
import { getItinerary } from '@/lib/itineraries'

const FEATURED_ROUTES = [
  'japan-in-bloom',
  'alpine-summit-and-lakes',
  'maldives-lagoon-reset',
  'golden-triangle-sacred-rivers',
]

export default function ItinerariesPreview() {
  const itineraries = FEATURED_ROUTES.map((slug) => getItinerary(slug)).filter(
    (itinerary): itinerary is NonNullable<typeof itinerary> => Boolean(itinerary),
  )

  return (
    <section className="shell py-20 md:py-28" aria-labelledby="itineraries-heading">
      <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        <div>
          <Reveal>
            <p className="eyebrow">
              <span className="size-1.5 rounded-full bg-highlight" aria-hidden="true" />
              Sample itineraries
            </p>
            <h2
              id="itineraries-heading"
              className="mt-4 text-4xl font-medium leading-[1.04] sm:text-5xl"
            >
              Start with a route.{' '}
              <span className="text-muted-foreground">We will make it yours.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-md text-base leading-relaxed text-muted-foreground">
              Day-by-day blueprints you can take as they are, or reshape around your
              dates, pace and people. Every one is a starting point — not a fixed
              package.
            </p>
            <Link href="/itineraries" className="btn btn-outline mt-8">
              Browse all itineraries
              <ArrowRight className="size-4" />
            </Link>
          </Reveal>
        </div>

        <ul className="border-t border-line">
          {itineraries.map((itinerary, index) => (
            <Reveal key={itinerary.slug} delay={Math.min(index * 0.07, 0.25)}>
              <li className="border-b border-line">
                <Link
                  href={`/itineraries#${itinerary.slug}`}
                  className="group flex items-center gap-5 py-6 sm:py-7"
                >
                  <div className="min-w-0 flex-1">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-muted-foreground">
                      {itinerary.destinationName}
                    </p>
                    <h3 className="mt-1.5 font-display text-xl font-medium sm:text-2xl">
                      {itinerary.title}
                    </h3>
                  </div>
                  <div className="flex shrink-0 items-center gap-4">
                    <span className="hidden text-sm text-muted-foreground sm:block">
                      {itinerary.durationLabel}
                    </span>
                    <span className="flex size-10 items-center justify-center rounded-full border border-line text-foreground transition-all duration-300 group-hover:border-highlight group-hover:bg-highlight group-hover:text-highlight-foreground">
                      <ArrowUpRight className="size-4" />
                    </span>
                  </div>
                </Link>
              </li>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
