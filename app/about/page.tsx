import {
  ArrowRight,
  Compass,
  HeartHandshake,
  Map,
  MessageCircle,
  ShieldCheck,
} from 'lucide-react'
import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import CtaBand from '@/components/cta-band'
import PageIntro from '@/components/page-intro'
import Reveal from '@/components/reveal'
import { SITE } from '@/lib/site'

export const metadata: Metadata = {
  title: 'About TravelScape Holidays',
  description:
    'TravelScape Holidays is a travel design studio built on a simple belief: a great trip should feel like it was made for you. Read our story, philosophy and how we work.',
  openGraph: {
    title: 'About TravelScape Holidays',
    description:
      'Our story, service philosophy and how we design journeys built around the way you want to feel.',
    images: [{ url: '/images/about.webp', alt: 'A travel designer’s studio desk with an illuminated world map at night' }],
  },
}

const principles = [
  {
    icon: Compass,
    title: 'Slow over rushed',
    description:
      'Fewer places, longer stays. We would rather you remember one unforgettable morning than seven blurred ones.',
  },
  {
    icon: HeartHandshake,
    title: 'One planner, start to finish',
    description:
      'The person who hears your idea is the person who designs your route and answers your questions while you travel.',
  },
  {
    icon: Map,
    title: 'Local hands, global standards',
    description:
      'Guides and partners who live where you are going, held to the standards we would want for our own family.',
  },
  {
    icon: ShieldCheck,
    title: 'Honest advice, clear inclusions',
    description:
      'We tell you when a destination does not suit your dates or budget — and we spell out what is and is not included.',
  },
]

const process = [
  {
    step: '01',
    title: 'The conversation',
    description:
      'A WhatsApp chat or a filled trip brief. We ask about your dates, your people, your pace and what you keep coming back to.',
  },
  {
    step: '02',
    title: 'The first draft',
    description:
      'A personal route with destination ideas, suggested stays, pacing and the experiences we think you will love.',
  },
  {
    step: '03',
    title: 'The fine-tuning',
    description:
      'Swap a city for a beach, add a night, change the hotel style. We revise until the journey reads like yours.',
  },
  {
    step: '04',
    title: 'The journey',
    description:
      'Every booking, document and day-by-day detail in one place — with your planner reachable on WhatsApp while you travel.',
  },
]

export default function AboutPage() {
  return (
    <main id="main">
      <PageIntro
        eyebrow="About TravelScape"
        title={
          <>
            We design journeys.{' '}
            <span className="text-muted-foreground">You collect moments.</span>
          </>
        }
        description="TravelScape Holidays is a travel design studio built on a simple belief: a great trip should feel like it was made for you — because it was. This is who we are, how we think and how we work."
      />

      {/* Story */}
      <section className="shell py-16 md:py-24" aria-labelledby="story-heading">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
          <div>
            <Reveal>
              <p className="eyebrow">
                <span className="size-1.5 rounded-full bg-highlight" aria-hidden="true" />
                Our story
              </p>
              <h2
                id="story-heading"
                className="mt-4 text-3xl font-medium leading-[1.06] sm:text-4xl md:text-5xl"
              >
                Born from a map, a notebook and far too many open tabs.
              </h2>
            </Reveal>
            <div className="mt-6 space-y-5 text-base leading-relaxed text-muted-foreground">
              <Reveal delay={0.05}>
                <p>
                  TravelScape Holidays began with a familiar feeling: the world is
                  enormous, and most holidays barely scratch its surface. We kept
                  meeting travellers who had seen twelve countries in ten days and
                  remembered two meals. We wanted to build the opposite.
                </p>
              </Reveal>
              <Reveal delay={0.1}>
                <p>
                  So we started with a conversation instead of a brochure. What do you
                  want to feel? Whose company are you keeping? What would make the trip
                  worth it? Only then do we open the map — and design the route, the
                  stays and the timing around the answers.
                </p>
              </Reveal>
              <Reveal delay={0.15}>
                <p>
                  Today we plan journeys across India, Europe, Southeast Asia, the
                  Middle East, the Maldives and Oceania, with a single channel for
                  everything: a WhatsApp conversation with a real person who knows your
                  trip inside out. The tagline says the rest — Escape to Explore.
                </p>
              </Reveal>
            </div>
          </div>

          <Reveal delay={0.1}>
            <figure className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-line lg:aspect-[4/4.6]">
              <Image
                src="/images/about.webp"
                alt="A travel designer’s studio desk at night with an illuminated world map, notebooks and route sketches"
                fill
                sizes="(min-width: 1024px) 46vw, 92vw"
                className="object-cover"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-background/75 via-transparent to-transparent"
                aria-hidden="true"
              />
              <figcaption className="absolute inset-x-6 bottom-6 flex items-end justify-between gap-4">
                <span className="font-display text-lg text-foreground/90">
                  Every route starts with a question.
                </span>
                <span className="hidden text-[10px] font-semibold uppercase tracking-[0.24em] text-foreground/60 sm:block">
                  Escape to Explore
                </span>
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </section>

      {/* Philosophy */}
      <section
        className="border-y border-line bg-surface/30 py-16 md:py-24"
        aria-labelledby="philosophy-heading"
      >
        <div className="shell">
          <Reveal>
            <p className="eyebrow">
              <span className="size-1.5 rounded-full bg-highlight" aria-hidden="true" />
              Service philosophy
            </p>
            <h2
              id="philosophy-heading"
              className="mt-4 max-w-3xl text-3xl font-medium leading-[1.06] sm:text-4xl md:text-5xl"
            >
              Four principles behind every journey we plan.
            </h2>
          </Reveal>

          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {principles.map((principle, index) => (
              <Reveal key={principle.title} delay={index * 0.07} className="h-full">
                <article className="panel flex h-full gap-5 p-7 transition-colors duration-500 hover:border-accent/45 sm:p-8">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-full border border-highlight/40 bg-highlight/10 text-highlight">
                    <principle.icon className="size-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-display text-xl font-medium sm:text-2xl">
                      {principle.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                      {principle.description}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* How we work */}
      <section className="shell py-16 md:py-24" aria-labelledby="process-heading">
        <Reveal>
          <p className="eyebrow">
            <span className="size-1.5 rounded-full bg-highlight" aria-hidden="true" />
            How we work
          </p>
          <h2
            id="process-heading"
            className="mt-4 max-w-3xl text-3xl font-medium leading-[1.06] sm:text-4xl md:text-5xl"
          >
            From first message to flight home.
          </h2>
        </Reveal>

        <ol className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {process.map((item, index) => (
            <Reveal key={item.step} delay={index * 0.08} className="h-full">
              <li className="panel flex h-full flex-col p-7">
                <span className="font-display text-xs font-semibold tracking-[0.24em] text-highlight">
                  Step {item.step}
                </span>
                <h3 className="mt-5 font-display text-2xl font-medium">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              </li>
            </Reveal>
          ))}
        </ol>
      </section>

      {/* Company information */}
      <section className="shell pb-8 md:pb-12" aria-labelledby="company-heading">
        <Reveal>
          <div className="panel relative overflow-hidden p-7 sm:p-10 md:p-12">
            <div
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(90%_120%_at_100%_0%,color-mix(in_oklab,var(--accent)_14%,transparent),transparent_55%)]"
              aria-hidden="true"
            />
            <div className="relative grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
              <div>
                <p className="eyebrow">
                  <span className="size-1.5 rounded-full bg-highlight" aria-hidden="true" />
                  Company information
                </p>
                <h2
                  id="company-heading"
                  className="mt-4 text-3xl font-medium leading-[1.06] sm:text-4xl"
                >
                  The essentials, in plain sight.
                </h2>
                <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
                  We publish only what we can stand behind. Where a detail depends on
                  your trip or on local regulations, we share it in writing before you
                  commit — never in fine print.
                </p>
                <div className="mt-7 flex flex-wrap gap-3">
                  <Link href="/plan" className="btn btn-highlight">
                    Start a trip brief
                    <ArrowRight className="size-4" />
                  </Link>
                  <a
                    href={SITE.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-outline"
                  >
                    <MessageCircle className="size-4" />
                    WhatsApp us
                  </a>
                </div>
              </div>

              <dl className="divide-y divide-line border-t border-line">
                <div className="grid gap-1.5 py-5 sm:grid-cols-[0.42fr_1fr] sm:gap-6">
                  <dt className="text-[10px] font-semibold uppercase tracking-[0.22em] text-muted-foreground">
                    Brand
                  </dt>
                  <dd className="font-display text-lg">{SITE.name}</dd>
                </div>
                <div className="grid gap-1.5 py-5 sm:grid-cols-[0.42fr_1fr] sm:gap-6">
                  <dt className="text-[10px] font-semibold uppercase tracking-[0.22em] text-muted-foreground">
                    Tagline
                  </dt>
                  <dd className="font-display text-lg">{SITE.tagline}</dd>
                </div>
                <div className="grid gap-1.5 py-5 sm:grid-cols-[0.42fr_1fr] sm:gap-6">
                  <dt className="text-[10px] font-semibold uppercase tracking-[0.22em] text-muted-foreground">
                    Primary enquiry channel
                  </dt>
                  <dd className="text-sm leading-relaxed text-foreground/85">
                    <a
                      href={SITE.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-highlight underline decoration-highlight/50 underline-offset-4"
                    >
                      WhatsApp — wa.me/message/2TEVHBUZMXX3C1
                    </a>
                  </dd>
                </div>
                <div className="grid gap-1.5 py-5 sm:grid-cols-[0.42fr_1fr] sm:gap-6">
                  <dt className="text-[10px] font-semibold uppercase tracking-[0.22em] text-muted-foreground">
                    What we plan
                  </dt>
                  <dd className="text-sm leading-relaxed text-foreground/85">
                    Tailor-made journeys across Asia, Europe, the Middle East and
                    Oceania — family, honeymoon, adventure, luxury, spiritual and group
                    travel.
                  </dd>
                </div>
                <div className="grid gap-1.5 py-5 sm:grid-cols-[0.42fr_1fr] sm:gap-6">
                  <dt className="text-[10px] font-semibold uppercase tracking-[0.22em] text-muted-foreground">
                    Quotes & pricing
                  </dt>
                  <dd className="text-sm leading-relaxed text-foreground/85">
                    Personal and itemised, prepared for your dates, party size and
                    preferred travel style. We do not publish fixed package prices.
                  </dd>
                </div>
                <div className="grid gap-1.5 py-5 sm:grid-cols-[0.42fr_1fr] sm:gap-6">
                  <dt className="text-[10px] font-semibold uppercase tracking-[0.22em] text-muted-foreground">
                    Registration & office details
                  </dt>
                  <dd className="text-sm leading-relaxed text-foreground/85">
                    Shared with your personalised quotation and travel documents before
                    any booking is confirmed.
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </Reveal>
      </section>

      <CtaBand
        eyebrow="Say hello"
        title="Good journeys begin with a good conversation."
        copy="Tell us what you have in mind — even if it is just a feeling and a month. We will take it from there."
      />
    </main>
  )
}
