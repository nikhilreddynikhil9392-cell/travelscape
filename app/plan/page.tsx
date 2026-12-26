import { Compass, MessageCircle, Route } from 'lucide-react'
import type { Metadata } from 'next'
import Image from 'next/image'
import EnquiryForm from '@/components/enquiry-form'
import Reveal from '@/components/reveal'
import { DESTINATIONS } from '@/lib/destinations'
import { getItinerary } from '@/lib/itineraries'
import { HOLIDAY_TYPES } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Plan Your Trip',
  description:
    'Tell TravelScape Holidays where you dream of going, your dates, travellers, holiday style and budget. Your answers become a pre-filled WhatsApp enquiry ready to send.',
  openGraph: {
    title: 'Plan Your Trip | TravelScape Holidays',
    description:
      'Share a few trip details and your enquiry opens in WhatsApp, ready to send. We reply with route ideas and honest advice.',
    images: [{ url: '/images/plan.webp', alt: 'An airplane wing above a sea of clouds at dawn' }],
  },
}

const ASSURANCES = [
  { icon: MessageCircle, label: 'A personal reply on WhatsApp' },
  { icon: Compass, label: 'A human planner, not a call centre' },
  { icon: Route, label: 'A route shaped around you' },
]

type PlanPageProps = {
  searchParams: Promise<{
    destination?: string
    type?: string
    itinerary?: string
  }>
}

export default async function PlanPage({ searchParams }: PlanPageProps) {
  const params = await searchParams

  const itinerary = params.itinerary ? getItinerary(params.itinerary) : undefined

  const destinationParam = params.destination ?? itinerary?.destinationName
  const matchedDestination = destinationParam
    ? DESTINATIONS.find(
        (destination) => destination.name.toLowerCase() === destinationParam.toLowerCase(),
      )
    : undefined
  const validDestinationNames = DESTINATIONS.map((destination) => destination.name)
  const defaultDestination = matchedDestination?.name
    ? matchedDestination.name
    : destinationParam && validDestinationNames.includes(destinationParam)
      ? destinationParam
      : undefined

  const typeParam = params.type?.toLowerCase()
  const matchedType = typeParam
    ? HOLIDAY_TYPES.find((type) => type.toLowerCase() === typeParam)
    : undefined
  const itineraryType =
    itinerary?.styles
      .map((style) =>
        HOLIDAY_TYPES.find(
          (type) =>
            type.toLowerCase() === style.toLowerCase() ||
            type.toLowerCase().startsWith(style.toLowerCase()),
        ),
      )
      .find(Boolean) ?? undefined
  const defaultHolidayType = matchedType ?? itineraryType

  const contextNote = itinerary
    ? `Sample itinerary: ${itinerary.title} (${itinerary.destinationName}, ${itinerary.durationLabel})`
    : undefined

  return (
    <main id="main">
      <section className="relative isolate overflow-hidden border-b border-line">
        <Image
          src="/images/plan.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          className="-z-20 object-cover object-center"
        />
        <div
          className="-z-10 absolute inset-0 bg-gradient-to-r from-background via-background/90 to-background/35"
          aria-hidden="true"
        />
        <div
          className="-z-10 absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/40"
          aria-hidden="true"
        />

        <div className="shell relative pb-14 pt-36 md:pb-20 md:pt-44">
          <Reveal>
            <p className="eyebrow">
              <span className="size-1.5 rounded-full bg-highlight" aria-hidden="true" />
              Plan your trip
            </p>
          </Reveal>
          <Reveal delay={0.08}>
            <h1 className="mt-5 max-w-3xl text-[clamp(2.6rem,5.8vw,5rem)] font-medium leading-[0.97] tracking-[-0.03em]">
              Tell us where you dream of going
              <span className="text-highlight">.</span>
            </h1>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">
              Share a few details and we will come back with route ideas, honest advice
              and a personalised quote. Your answers go straight into a WhatsApp
              message — you decide when to send it.
            </p>
          </Reveal>
          <Reveal delay={0.22}>
            <ul className="mt-8 flex flex-wrap gap-x-7 gap-y-3">
              {ASSURANCES.map((item) => (
                <li
                  key={item.label}
                  className="flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-foreground/80"
                >
                  <item.icon className="size-4 text-highlight" aria-hidden="true" />
                  {item.label}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="shell py-12 md:py-16" aria-label="Trip enquiry form">
        {itinerary ? (
          <div className="mb-8 flex flex-wrap items-center gap-3 rounded-2xl border border-highlight/35 bg-highlight/10 px-5 py-4 text-sm">
            <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-highlight">
              Starting point
            </span>
            <span className="text-foreground/90">
              {itinerary.title} — {itinerary.destinationName}, {itinerary.durationLabel}
            </span>
          </div>
        ) : null}
        <EnquiryForm
          defaultDestination={defaultDestination}
          defaultHolidayType={defaultHolidayType}
          contextNote={contextNote}
        />
      </section>
    </main>
  )
}
