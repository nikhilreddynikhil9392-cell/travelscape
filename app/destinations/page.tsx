import type { Metadata } from 'next'
import CtaBand from '@/components/cta-band'
import DestinationsExplorer from '@/components/destinations-explorer'
import PageIntro from '@/components/page-intro'

export const metadata: Metadata = {
  title: 'Destination Catalogue',
  description:
    'Explore TravelScape destination categories across Asia, Europe, the Middle East and Oceania — India, Japan, Switzerland, Maldives, Singapore, Australia and more.',
  openGraph: {
    title: 'Destination Catalogue | TravelScape Holidays',
    description:
      'An interactive world map of TravelScape destination categories, with ideas, durations and sample itineraries for each.',
    images: [{ url: '/images/destinations/india-hero.webp', alt: 'The Taj Mahal at sunrise seen across misty water' }],
  },
}

export default function DestinationsPage() {
  return (
    <main id="main">
      <PageIntro
        eyebrow="Destination catalogue"
        title={
          <>
            Pick a point on the map.{' '}
            <span className="text-muted-foreground">We will take it from there.</span>
          </>
        }
        description="Nine destination categories across four regions, each with its own rhythm — from the marble mornings of India to reef days in the Maldives and train windows in the Alps. Hover the map, filter by region, then open a destination to see how a journey could look."
      >
        <ul className="flex flex-wrap gap-x-8 gap-y-3 text-[11px] font-medium uppercase tracking-[0.22em] text-muted-foreground">
          <li>
            <span className="text-foreground">9</span> destination categories
          </li>
          <li>
            <span className="text-foreground">4</span> regions
          </li>
          <li>
            <span className="text-foreground">1</span> planet to explore
          </li>
        </ul>
      </PageIntro>

      <section className="shell py-12 md:py-16" aria-label="Destination explorer">
        <DestinationsExplorer />
        <p className="mt-10 max-w-3xl text-xs leading-relaxed text-muted-foreground">
          Destination categories are illustrative and shown to spark ideas — they are
          not a claim that every destination has a fixed package on sale. Durations are
          suggested ranges, and final plans, inclusions and pricing are confirmed with
          your personalised quotation.
        </p>
      </section>

      <CtaBand
        eyebrow="Found your somewhere?"
        title="Turn a pin on the map into a real journey."
        copy="Choose a destination above, or tell us two or three you are torn between. We will help you compare them honestly and shape the route that fits."
      />
    </main>
  )
}
