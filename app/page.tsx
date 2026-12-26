import CtaBand from '@/components/cta-band'
import DestinationsPreview from '@/components/home/destinations-preview'
import ExperiencesPreview from '@/components/home/experiences-preview'
import Hero from '@/components/home/hero'
import ItinerariesPreview from '@/components/home/itineraries-preview'
import JourneyRoutes from '@/components/home/journey-routes'
import Manifesto from '@/components/home/manifesto'
import Marquee from '@/components/home/marquee'
import PlanningPreview from '@/components/home/planning-preview'

export default function HomePage() {
  return (
    <main id="main">
      <Hero />
      <JourneyRoutes />
      <Marquee />
      <Manifesto />
      <DestinationsPreview />
      <ExperiencesPreview />
      <ItinerariesPreview />
      <PlanningPreview />
      <CtaBand
        eyebrow="Where to next?"
        title="The world is waiting. Let us take care of the map."
        copy="One WhatsApp message is all it takes to start. Share your dates and dreams, and we will come back with a route that feels like yours."
      />
    </main>
  )
}
