import { ArrowRight, ArrowUpRight, MessageCircle, Sparkles } from 'lucide-react'
import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import CtaBand from '@/components/cta-band'
import PageIntro from '@/components/page-intro'
import Reveal from '@/components/reveal'
import { getDestination } from '@/lib/destinations'
import {
  EXPERIENCE_HOLIDAY_TYPE,
  EXPERIENCES,
} from '@/lib/experiences'
import { whatsappLink } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Holiday Experiences',
  description:
    'Family journeys, honeymoons, adventure, luxury and slow travel, spiritual and cultural trips, and group celebrations — six ways to travel with TravelScape Holidays.',
  openGraph: {
    title: 'Holiday Experiences | TravelScape Holidays',
    description:
      'Six ways to travel — family, honeymoon, adventure, luxury, spiritual and group journeys, each designed around you.',
    images: [{ url: '/images/experiences/honeymoon.webp', alt: 'A couple walking along an overwater jetty at sunset' }],
  },
}

export default function ExperiencesPage() {
  return (
    <main id="main">
      <PageIntro
        eyebrow="Holiday experiences"
        title={
          <>
            Six ways to travel.{' '}
            <span className="text-muted-foreground">One standard of care.</span>
          </>
        }
        description="The destination is only half the story. How you travel — who is with you, how fast you move, what you linger over — shapes everything. Choose the style that sounds most like you, then let us design the days around it."
      >
        <nav aria-label="Experience styles">
          <ul className="flex flex-wrap gap-2">
            {EXPERIENCES.map((experience) => (
              <li key={experience.slug}>
                <Link
                  href={`#${experience.slug}`}
                  className="inline-flex items-center gap-2 rounded-full border border-line bg-surface/50 px-4 py-2 text-xs font-medium text-foreground/85 transition-colors hover:border-highlight hover:text-highlight"
                >
                  {experience.title}
                  <ArrowUpRight className="size-3.5" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </PageIntro>

      <section className="shell py-16 md:py-24" aria-label="Holiday experience styles">
        <div className="space-y-20 md:space-y-28">
          {EXPERIENCES.map((experience, index) => {
            const reversed = index % 2 === 1
            const holidayType = EXPERIENCE_HOLIDAY_TYPE[experience.slug]
            const relatedDestinations = experience.destinationSlugs
              .map((slug) => getDestination(slug))
              .filter((destination): destination is NonNullable<typeof destination> =>
                Boolean(destination),
              )

            return (
              <article
                key={experience.slug}
                id={experience.slug}
                className="grid scroll-mt-28 gap-8 lg:grid-cols-2 lg:items-center lg:gap-16"
                aria-labelledby={`${experience.slug}-heading`}
              >
                <Reveal className={reversed ? 'lg:order-2' : ''}>
                  <figure className="relative aspect-[4/3] overflow-hidden rounded-[2rem] border border-line">
                    <Image
                      src={experience.image}
                      alt={experience.imageAlt}
                      fill
                      sizes="(min-width: 1024px) 46vw, 92vw"
                      className="object-cover transition-transform duration-[1800ms] ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[1.04]"
                    />
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-background/70 via-transparent to-transparent"
                      aria-hidden="true"
                    />
                    <figcaption className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4">
                      <span className="inline-flex items-center rounded-full border border-foreground/20 bg-background/45 px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.22em] backdrop-blur-md">
                        {experience.eyebrow}
                      </span>
                      <span className="text-[10px] font-medium uppercase tracking-[0.22em] text-foreground/70">
                        TravelScape Experiences
                      </span>
                    </figcaption>
                  </figure>
                </Reveal>

                <div className={reversed ? 'lg:order-1' : ''}>
                  <Reveal>
                    <h2
                      id={`${experience.slug}-heading`}
                      className="text-3xl font-medium leading-[1.04] sm:text-4xl md:text-5xl"
                    >
                      {experience.title}
                    </h2>
                    <p className="mt-3 font-display text-lg text-highlight">
                      {experience.tagline}
                    </p>
                  </Reveal>

                  <div className="mt-5 space-y-4 text-base leading-relaxed text-muted-foreground">
                    {experience.description.map((paragraph, paragraphIndex) => (
                      <Reveal key={paragraphIndex} delay={0.06 + paragraphIndex * 0.06}>
                        <p>{paragraph}</p>
                      </Reveal>
                    ))}
                  </div>

                  <Reveal delay={0.16}>
                    <div className="mt-7">
                      <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-muted-foreground">
                        What that can look like
                      </p>
                      <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                        {experience.ideas.map((idea) => (
                          <li key={idea} className="flex gap-3 text-sm leading-relaxed text-foreground/85">
                            <Sparkles
                              className="mt-0.5 size-4 shrink-0 text-highlight"
                              aria-hidden="true"
                            />
                            {idea}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </Reveal>

                  <Reveal delay={0.22}>
                    <div className="mt-7 flex flex-wrap items-center gap-2">
                      <span className="text-[10px] font-semibold uppercase tracking-[0.24em] text-muted-foreground">
                        Pairs well with
                      </span>
                      {relatedDestinations.map((destination) => (
                        <Link
                          key={destination.slug}
                          href={`/destinations/${destination.slug}`}
                          className="rounded-full border border-line px-3.5 py-1.5 text-xs text-foreground/85 transition-colors hover:border-highlight hover:text-highlight"
                        >
                          {destination.name}
                        </Link>
                      ))}
                    </div>
                  </Reveal>

                  <Reveal delay={0.28}>
                    <div className="mt-8 flex flex-wrap gap-3">
                      <Link
                        href={`/plan?type=${encodeURIComponent(holidayType)}`}
                        className="btn btn-highlight"
                      >
                        Plan this kind of trip
                        <ArrowRight className="size-4" />
                      </Link>
                      <a
                        href={whatsappLink(
                          [
                            'Hello TravelScape Holidays! I would like to plan a trip in this style:',
                            `${experience.title} — ${experience.tagline}`,
                            '',
                            'Could you share some ideas?',
                          ].join('\n'),
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-outline"
                      >
                        <MessageCircle className="size-4" />
                        Ask on WhatsApp
                      </a>
                    </div>
                  </Reveal>
                </div>
              </article>
            )
          })}
        </div>
      </section>

      <CtaBand
        eyebrow="Not sure which fits?"
        title="Mix and match — most great trips do."
        copy="A slow family week in Singapore, a honeymoon that starts in the city and ends over water, an adventure with a spa day at the end. Tell us the ingredients you like and we will blend them."
      />
    </main>
  )
}
