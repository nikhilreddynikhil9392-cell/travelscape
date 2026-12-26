import type { Metadata } from 'next'
import CtaBand from '@/components/cta-band'
import ItineraryExplorer from '@/components/itinerary-explorer'
import PageIntro from '@/components/page-intro'

export const metadata: Metadata = {
  title: 'Sample Itineraries',
  description:
    'Day-by-day sample itineraries from TravelScape Holidays — Japan, Switzerland, India, the Maldives, Southeast Asia, the Middle East, Singapore, Australia and Europe.',
  openGraph: {
    title: 'Sample Itineraries | TravelScape Holidays',
    description:
      'Day-by-day sample routes across nine destinations — trip highlights, pacing ideas and places to start.',
    images: [{ url: '/images/destinations/japan-hero.webp', alt: 'Mount Fuji rising above a lake at dawn behind a red pagoda' }],
  },
}

export default function ItinerariesPage() {
  return (
    <main id="main">
      <PageIntro
        eyebrow="Sample itineraries"
        title={
          <>
            Routes worth taking.{' '}
            <span className="text-muted-foreground">Yours to reshape.</span>
          </>
        }
        description="Open any route to see how the days flow — where you sleep, what you see and how much room there is to breathe. Take one as it is, or mix a few days of one into another. Every itinerary here is a starting point we tailor together."
      >
        <ul className="flex flex-wrap gap-x-8 gap-y-3 text-[11px] font-medium uppercase tracking-[0.22em] text-muted-foreground">
          <li>
            <span className="text-foreground">9</span> sample routes
          </li>
          <li>
            <span className="text-foreground">4–10</span> days per route
          </li>
          <li>Fully customisable</li>
        </ul>
      </PageIntro>

      <section className="shell py-12 md:py-16" aria-label="Sample itineraries">
        <ItineraryExplorer />
        <p className="mt-10 max-w-3xl text-xs leading-relaxed text-muted-foreground">
          The routes above are illustrative samples designed to show pacing and ideas.
          They are not fixed group departures, and exact inclusions, hotels and pricing
          are confirmed only in your personalised quotation.
        </p>
      </section>

      <CtaBand
        eyebrow="Found a starting point?"
        title="Pick a route. We will make it fit your life."
        copy="Send us the itinerary that caught your eye — or simply your dates and travel style. We will come back with a tailored version on WhatsApp."
      />
    </main>
  )
}
