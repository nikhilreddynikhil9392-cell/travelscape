'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowUpRight, Plane } from 'lucide-react'
import Link from 'next/link'
import { useRef } from 'react'
import ParallaxImage from '@/components/parallax-image'
import Reveal from '@/components/reveal'
import { getDestination } from '@/lib/destinations'
import { JOURNEY_STOPS } from '@/lib/globe-destinations'
import { cn } from '@/lib/utils'

export default function JourneyRoutes() {
  const timelineRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 72%', 'end 78%'],
  })
  const lineScale = useTransform(scrollYProgress, [0, 1], [0.02, 1])
  const planeTop = useTransform(scrollYProgress, [0, 1], ['0%', '100%'])

  return (
    <section
      className="relative overflow-hidden border-b border-line py-20 md:py-28"
      aria-labelledby="journey-heading"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(55%_42%_at_50%_0%,color-mix(in_oklab,var(--accent)_13%,transparent),transparent_72%)]"
        aria-hidden="true"
      />
      <div className="shell relative">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="eyebrow justify-center">
            <span className="size-1.5 rounded-full bg-highlight" aria-hidden="true" />
            The flight path
          </p>
          <h2
            id="journey-heading"
            className="mt-4 text-4xl font-medium leading-[1.04] sm:text-5xl md:text-6xl"
          >
            Every route is a story.{' '}
            <span className="text-muted-foreground">Here is where it lands.</span>
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-muted-foreground">
            Follow the path out from India, stop by stop. Each destination is a
            starting point we shape around your dates, pace and people.
          </p>
        </Reveal>

        <div ref={timelineRef} className="relative mx-auto mt-16 max-w-5xl md:mt-20">
          <div
            className="pointer-events-none absolute bottom-0 left-3 top-0 w-px -translate-x-1/2 lg:left-1/2"
            aria-hidden="true"
          >
            <div className="absolute inset-0 bg-foreground/10" />
            <motion.div
              style={{ scaleY: lineScale }}
              className="absolute inset-0 origin-top bg-gradient-to-b from-accent via-accent to-highlight shadow-[0_0_18px_color-mix(in_oklab,var(--highlight)_45%,transparent)]"
            />
          </div>

          <motion.div
            style={{ top: planeTop }}
            className="pointer-events-none absolute left-3 z-10 -translate-x-1/2 -translate-y-1/2 lg:left-1/2 motion-reduce:hidden"
            aria-hidden="true"
          >
            <span className="flex size-8 items-center justify-center rounded-full border border-highlight/60 bg-background/90 text-highlight shadow-[0_0_24px_color-mix(in_oklab,var(--highlight)_55%,transparent)] backdrop-blur-sm">
              <Plane className="size-3.5 rotate-[135deg]" />
            </span>
          </motion.div>

          <ol className="relative space-y-6 md:space-y-8">
            {JOURNEY_STOPS.map((stop, index) => {
              const destination = getDestination(stop.slug)
              if (!destination) return null
              const isLeft = index % 2 === 0

              return (
                <li
                  key={stop.slug}
                  className="relative grid grid-cols-[24px_1fr] items-center gap-x-4 lg:grid-cols-[1fr_72px_1fr] lg:gap-x-0"
                >
                  <div className="flex justify-center lg:col-start-2 lg:row-start-1">
                    <span className="relative flex size-3 items-center justify-center">
                      <span
                        className="pin-pulse absolute size-3 rounded-full bg-highlight/70"
                        aria-hidden="true"
                      />
                      <span
                        className="relative size-2.5 rounded-full border border-highlight bg-background shadow-[0_0_12px_2px_color-mix(in_oklab,var(--highlight)_55%,transparent)]"
                        aria-hidden="true"
                      />
                    </span>
                  </div>

                  <div
                    className={cn(
                      'min-w-0 lg:row-start-1',
                      isLeft ? 'lg:col-start-1' : 'lg:col-start-3',
                    )}
                  >
                    <Reveal y={30}>
                      <Link
                        href={`/destinations/${destination.slug}`}
                        className="group relative flex items-center gap-3 overflow-hidden rounded-2xl border border-line bg-surface/55 p-3 backdrop-blur-sm transition-all duration-500 hover:border-highlight/45 hover:bg-surface/80 sm:gap-5 sm:p-4"
                      >
                        <div className="relative isolate h-24 w-24 shrink-0 overflow-hidden rounded-xl sm:h-28 sm:w-36">
                          <ParallaxImage
                            src={destination.heroImage}
                            sizes="(min-width: 640px) 144px, 96px"
                            strength={12}
                          />
                        </div>

                        <div className="min-w-0 flex-1 py-1">
                          <p className="flex items-center gap-1.5 text-[9px] font-semibold uppercase tracking-[0.14em] text-muted-foreground sm:gap-2 sm:text-[10px] sm:tracking-[0.24em]">
                            <span className="text-highlight">
                              {String(index + 1).padStart(2, '0')}
                            </span>
                            <span
                              className="h-px w-3 bg-foreground/20 sm:w-4"
                              aria-hidden="true"
                            />
                            <span>{stop.shortPlace}</span>
                          </p>
                          <h3 className="mt-1.5 font-display text-xl font-medium sm:text-2xl">
                            {stop.label}
                          </h3>
                          <p className="mt-1 line-clamp-2 text-sm leading-relaxed text-foreground/70">
                            {destination.tagline}
                          </p>
                          <p className="mt-2 text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
                            {destination.suggestedDuration}
                          </p>
                        </div>

                        <span className="mr-0.5 flex size-8 shrink-0 items-center justify-center rounded-full border border-foreground/15 text-foreground transition-all duration-300 group-hover:border-highlight group-hover:bg-highlight group-hover:text-highlight-foreground sm:mr-1 sm:size-9">
                          <ArrowUpRight className="size-4" />
                        </span>
                      </Link>
                    </Reveal>
                  </div>
                </li>
              )
            })}
          </ol>
        </div>
      </div>
    </section>
  )
}
