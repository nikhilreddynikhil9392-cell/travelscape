import { ArrowRight, Headphones, Map, MessageCircle } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import Reveal from '@/components/reveal'
import { SITE } from '@/lib/site'

const steps = [
  {
    icon: MessageCircle,
    title: 'Tell us what you love',
    description:
      'Share your dates, the people coming along and the kind of days you are imagining. A quick WhatsApp chat is enough to begin.',
  },
  {
    icon: Map,
    title: 'We design your route',
    description:
      'You receive a personal itinerary with destination ideas, stays, pacing and suggested experiences — refined until it feels right.',
  },
  {
    icon: Headphones,
    title: 'Travel with a real person on call',
    description:
      'Bookings, documents and day-by-day details in one place, with someone reachable on WhatsApp while you are away.',
  },
]

export default function PlanningPreview() {
  return (
    <section className="shell py-8 md:py-12" aria-labelledby="planning-heading">
      <div className="grid overflow-hidden rounded-[2rem] border border-line bg-surface/50 lg:grid-cols-2">
        <Reveal className="relative min-h-[320px] lg:min-h-[640px]">
          <Image
            src="/images/plan.webp"
            alt="An airplane wing above a sea of clouds at dawn, the horizon glowing orange"
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent"
            aria-hidden="true"
          />
          <div className="absolute inset-x-6 bottom-6 sm:inset-x-9 sm:bottom-9">
            <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-foreground/70">
              TravelScape trip design
            </p>
            <p className="mt-2 font-display text-2xl font-medium sm:text-3xl">
              From first idea to boarding pass.
            </p>
          </div>
        </Reveal>

        <div className="flex flex-col justify-center p-8 sm:p-12 lg:p-14 xl:p-16">
          <Reveal>
            <p className="eyebrow">
              <span className="size-1.5 rounded-full bg-highlight" aria-hidden="true" />
              Personalised travel planning
            </p>
            <h2
              id="planning-heading"
              className="mt-4 text-3xl font-medium leading-[1.06] sm:text-4xl md:text-[2.65rem]"
            >
              Tell us the feeling. We will find the place.
            </h2>
          </Reveal>

          <ol className="mt-9 space-y-7">
            {steps.map((step, index) => (
              <Reveal key={step.title} delay={0.08 + index * 0.08}>
                <li className="flex gap-5">
                  <span className="mt-0.5 flex size-10 shrink-0 items-center justify-center rounded-full border border-highlight/40 bg-highlight/10 text-highlight">
                    <step.icon className="size-4" />
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-medium">{step.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                      {step.description}
                    </p>
                  </div>
                </li>
              </Reveal>
            ))}
          </ol>

          <Reveal delay={0.3}>
            <div className="mt-10 flex flex-wrap gap-3">
              <Link href="/plan" className="btn btn-highlight">
                Start your trip brief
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
          </Reveal>
        </div>
      </div>
    </section>
  )
}
