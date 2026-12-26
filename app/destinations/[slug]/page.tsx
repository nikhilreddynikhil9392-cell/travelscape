import {
  ArrowRight,
  CalendarDays,
  Clock,
  MapPin,
  MessageCircle,
  Sparkles,
  Users,
} from 'lucide-react'
import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import CtaBand from '@/components/cta-band'
import { DestinationCard } from '@/components/destination-card'
import ItineraryTimeline from '@/components/itinerary-timeline'
import Reveal from '@/components/reveal'
import {
  DESTINATIONS,
  formatCoordinates,
  getDestination,
} from '@/lib/destinations'
import { getExperience } from '@/lib/experiences'
import { getItinerary } from '@/lib/itineraries'
import { destinationEnquiryMessage, whatsappLink } from '@/lib/site'

type PageProps = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return DESTINATIONS.map((destination) => ({ slug: destination.slug }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const destination = getDestination(slug)
  if (!destination) return { title: 'Destination not found' }

  return {
    title: `${destination.name} — Destination Guide`,
    description: destination.summary,
    openGraph: {
      title: `${destination.name} | TravelScape Holidays`,
      description: destination.summary,
      images: [{ url: destination.heroImage, alt: destination.gallery[0]?.alt }],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${destination.name} | TravelScape Holidays`,
      description: destination.summary,
      images: [destination.heroImage],
    },
  }
}

export default async function DestinationPage({ params }: PageProps) {
  const { slug } = await params
  const destination = getDestination(slug)
  if (!destination) notFound()

  const itinerary = getItinerary(destination.itinerarySlug)
  const holidayStyles = destination.relatedExperiences
    .map((experienceSlug) => getExperience(experienceSlug))
    .filter((experience): experience is NonNullable<typeof experience> => Boolean(experience))

  const related = [
    ...DESTINATIONS.filter(
      (candidate) => candidate.slug !== destination.slug && candidate.region === destination.region,
    ),
    ...DESTINATIONS.filter(
      (candidate) => candidate.slug !== destination.slug && candidate.region !== destination.region,
    ),
  ].slice(0, 3)

  const planHref = `/plan?destination=${encodeURIComponent(destination.name)}`

  return (
    <main id="main">
      {/* Immersive hero */}
      <section className="relative isolate flex min-h-[82svh] items-end overflow-hidden">
        <Image
          src={destination.heroImage}
          alt={destination.gallery[0]?.alt ?? `${destination.name} landscape`}
          fill
          priority
          sizes="100vw"
          className="-z-20 object-cover"
        />
        <div
          className="-z-10 absolute inset-0 bg-gradient-to-t from-background via-background/55 to-background/30"
          aria-hidden="true"
        />
        <div
          className="-z-10 absolute inset-0 bg-gradient-to-r from-background/70 via-background/10 to-transparent"
          aria-hidden="true"
        />

        <div className="shell relative w-full pb-12 pt-36 md:pb-16 md:pt-44">
          <nav aria-label="Breadcrumb" className="mb-7">
            <ol className="flex flex-wrap items-center gap-2 text-xs text-foreground/65">
              <li>
                <Link href="/" className="transition-colors hover:text-foreground">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link href="/destinations" className="transition-colors hover:text-foreground">
                  Destinations
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-foreground">
                {destination.name}
              </li>
            </ol>
          </nav>

          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-2 rounded-full border border-foreground/20 bg-background/45 px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.22em] backdrop-blur-md">
              <MapPin className="size-3.5 text-highlight" />
              {destination.region}
            </span>
            <span className="inline-flex items-center rounded-full border border-foreground/20 bg-background/45 px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.22em] backdrop-blur-md">
              {formatCoordinates(destination.coordinates)}
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border border-foreground/20 bg-background/45 px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.22em] backdrop-blur-md">
              <Clock className="size-3.5 text-highlight" />
              {destination.suggestedDuration}
            </span>
          </div>

          <h1 className="mt-5 font-display text-[clamp(3.2rem,9vw,7.5rem)] font-medium leading-[0.88] tracking-[-0.04em]">
            {destination.name}
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-foreground/85 md:text-xl">
            {destination.tagline}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link href={planHref} className="btn btn-highlight">
              Plan Your Trip
              <ArrowRight className="size-4" />
            </Link>
            <a
              href={whatsappLink(destinationEnquiryMessage(destination.name))}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline"
            >
              <MessageCircle className="size-4" />
              Ask about {destination.name} on WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* Overview */}
      <section className="shell py-16 md:py-24" aria-labelledby="overview-heading">
        <div className="grid gap-12 lg:grid-cols-[1.35fr_0.8fr] lg:gap-20">
          <div>
            <Reveal>
              <p className="eyebrow">
                <span className="size-1.5 rounded-full bg-highlight" aria-hidden="true" />
                The destination
              </p>
              <h2
                id="overview-heading"
                className="mt-4 max-w-2xl text-3xl font-medium leading-[1.08] sm:text-4xl md:text-[2.75rem]"
              >
                {destination.tagline}
              </h2>
            </Reveal>
            <div className="mt-7 space-y-5 text-base leading-relaxed text-muted-foreground md:text-lg">
              {destination.overview.map((paragraph, index) => (
                <Reveal key={index} delay={index * 0.08}>
                  <p>{paragraph}</p>
                </Reveal>
              ))}
            </div>
          </div>

          <Reveal delay={0.1}>
            <aside className="panel p-7 sm:p-8 lg:sticky lg:top-28">
              <p className="eyebrow">At a glance</p>
              <dl className="mt-6 space-y-6">
                <div className="flex gap-4">
                  <Clock className="mt-1 size-4 shrink-0 text-highlight" aria-hidden="true" />
                  <div>
                    <dt className="text-[10px] font-semibold uppercase tracking-[0.22em] text-muted-foreground">
                      Suggested duration
                    </dt>
                    <dd className="mt-1 font-display text-lg">{destination.suggestedDuration}</dd>
                  </div>
                </div>
                <div className="flex gap-4">
                  <CalendarDays className="mt-1 size-4 shrink-0 text-highlight" aria-hidden="true" />
                  <div>
                    <dt className="text-[10px] font-semibold uppercase tracking-[0.22em] text-muted-foreground">
                      Best time to travel
                    </dt>
                    <dd className="mt-1 font-display text-lg">{destination.bestTime}</dd>
                  </div>
                </div>
                <div className="flex gap-4">
                  <Users className="mt-1 size-4 shrink-0 text-highlight" aria-hidden="true" />
                  <div>
                    <dt className="text-[10px] font-semibold uppercase tracking-[0.22em] text-muted-foreground">
                      Ideal for
                    </dt>
                    <dd className="mt-1 text-sm leading-relaxed text-foreground/85">
                      {destination.idealFor.join(' · ')}
                    </dd>
                  </div>
                </div>
              </dl>

              <div className="mt-7 border-t border-line pt-6">
                <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-muted-foreground">
                  Holiday styles
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {holidayStyles.map((experience) => (
                    <Link
                      key={experience.slug}
                      href={`/experiences#${experience.slug}`}
                      className="rounded-full border border-line px-3.5 py-1.5 text-xs text-foreground/85 transition-colors hover:border-highlight hover:text-highlight"
                    >
                      {experience.title}
                    </Link>
                  ))}
                </div>
              </div>
            </aside>
          </Reveal>
        </div>
      </section>

      {/* Highlights */}
      <section className="border-y border-line bg-surface/30 py-16 md:py-20" aria-labelledby="highlights-heading">
        <div className="shell">
          <Reveal>
            <p className="eyebrow">
              <span className="size-1.5 rounded-full bg-highlight" aria-hidden="true" />
              Highlights
            </p>
            <h2
              id="highlights-heading"
              className="mt-4 max-w-3xl text-3xl font-medium leading-[1.06] sm:text-4xl md:text-5xl"
            >
              What makes {destination.name} unforgettable.
            </h2>
          </Reveal>

          <ul className="mt-10 grid gap-x-10 sm:grid-cols-2">
            {destination.highlights.map((highlight, index) => (
              <Reveal key={highlight} delay={Math.min(index * 0.05, 0.25)}>
                <li className="flex items-start gap-4 border-t border-line py-5">
                  <span
                    className="mt-2.5 size-1.5 shrink-0 rounded-full bg-highlight"
                    aria-hidden="true"
                  />
                  <span className="font-display text-lg leading-snug text-foreground/90">
                    {highlight}
                  </span>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Best experiences */}
      <section className="shell py-16 md:py-24" aria-labelledby="best-experiences-heading">
        <Reveal>
          <p className="eyebrow">
            <span className="size-1.5 rounded-full bg-highlight" aria-hidden="true" />
            Best experiences
          </p>
          <h2
            id="best-experiences-heading"
            className="mt-4 max-w-3xl text-3xl font-medium leading-[1.06] sm:text-4xl md:text-5xl"
          >
            Ways to experience {destination.name}.
          </h2>
        </Reveal>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {destination.bestExperiences.map((experience, index) => (
            <Reveal key={experience.title} delay={index * 0.08} className="h-full">
              <article className="panel flex h-full flex-col p-7 transition-colors duration-500 hover:border-accent/45 sm:p-8">
                <Sparkles className="size-5 text-highlight" aria-hidden="true" />
                <h3 className="mt-6 font-display text-2xl font-medium">{experience.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {experience.description}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Sample itinerary */}
      {itinerary ? (
        <section
          className="border-y border-line bg-surface/30 py-16 md:py-24"
          aria-labelledby="sample-itinerary-heading"
        >
          <div className="shell">
            <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <Reveal>
                <p className="eyebrow">
                  <span className="size-1.5 rounded-full bg-highlight" aria-hidden="true" />
                  Sample itinerary
                </p>
                <h2
                  id="sample-itinerary-heading"
                  className="mt-4 max-w-2xl text-3xl font-medium leading-[1.06] sm:text-4xl md:text-5xl"
                >
                  {itinerary.title}
                </h2>
                <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground">
                  A suggested {itinerary.durationLabel.toLowerCase()} shape for your trip —
                  an idea to react to, not a set departure.
                </p>
              </Reveal>
              <Reveal delay={0.1}>
                <Link href="/itineraries" className="btn btn-outline">
                  See all itineraries
                  <ArrowRight className="size-4" />
                </Link>
              </Reveal>
            </div>

            <div className="mt-12 grid gap-10 lg:grid-cols-[0.78fr_1.22fr] lg:gap-16">
              <Reveal>
                <div className="panel p-7 sm:p-8">
                  <p className="eyebrow">Trip highlights</p>
                  <ul className="mt-5 space-y-4">
                    {itinerary.highlights.map((highlight) => (
                      <li key={highlight} className="flex gap-3 text-sm leading-relaxed text-foreground/85">
                        <span
                          className="mt-2 size-1.5 shrink-0 rounded-full bg-highlight"
                          aria-hidden="true"
                        />
                        {highlight}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-7 border-t border-line pt-5 text-xs leading-relaxed text-muted-foreground">
                    Sample routes are illustrative and fully customisable. Final
                    inclusions and pricing are shared with your personal quote.
                  </p>
                </div>
              </Reveal>
              <Reveal delay={0.08}>
                <ItineraryTimeline days={itinerary.itinerary} />
              </Reveal>
            </div>
          </div>
        </section>
      ) : null}

      {/* Gallery */}
      <section className="shell py-16 md:py-24" aria-labelledby="gallery-heading">
        <Reveal>
          <p className="eyebrow">
            <span className="size-1.5 rounded-full bg-highlight" aria-hidden="true" />
            Photo gallery
          </p>
          <h2
            id="gallery-heading"
            className="mt-4 text-3xl font-medium leading-[1.06] sm:text-4xl md:text-5xl"
          >
            Scenes from {destination.name}.
          </h2>
        </Reveal>

        <div className="mt-10 grid gap-4 md:grid-cols-[1.35fr_1fr]">
          {destination.gallery.map((image, index) => (
            <Reveal
              key={image.src}
              delay={index * 0.08}
              className={index === 0 ? 'md:row-span-2' : ''}
            >
              <figure
                className={
                  index === 0
                    ? 'relative h-full min-h-[320px] overflow-hidden rounded-3xl border border-line md:min-h-[580px]'
                    : 'relative min-h-[240px] overflow-hidden rounded-3xl border border-line md:min-h-[282px]'
                }
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="(min-width: 768px) 60vw, 92vw"
                  className="object-cover transition-transform duration-[1800ms] ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[1.04]"
                />
              </figure>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Continue exploring */}
      <section className="shell pb-16 md:pb-24" aria-labelledby="related-heading">
        <Reveal>
          <p className="eyebrow">
            <span className="size-1.5 rounded-full bg-highlight" aria-hidden="true" />
            Keep exploring
          </p>
          <h2
            id="related-heading"
            className="mt-4 text-3xl font-medium leading-[1.06] sm:text-4xl md:text-5xl"
          >
            More of the world to explore.
          </h2>
        </Reveal>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {related.map((candidate, index) => (
            <Reveal key={candidate.slug} delay={index * 0.07} className="h-full">
              <DestinationCard destination={candidate} />
            </Reveal>
          ))}
        </div>
      </section>

      <CtaBand
        eyebrow="Make it happen"
        planHref={planHref}
        whatsappMessage={destinationEnquiryMessage(destination.name)}
        title={`Let’s build your ${destination.name} journey.`}
        copy={`Tell us your dates and who is coming along. We will shape a ${destination.name} route around you — with honest advice on pacing, stays and the best time to travel.`}
      />
    </main>
  )
}
