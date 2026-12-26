'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowRight, Compass } from 'lucide-react'
import Link from 'next/link'
import { Fragment, useRef, useState } from 'react'
import GlobeStage from '@/components/globe/globe-stage'
import { DESTINATIONS } from '@/lib/destinations'
import { usePrefersReducedMotion } from '@/lib/use-prefers-reduced-motion'
import { cn } from '@/lib/utils'

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1]
const HEADING_WORDS = [
  { word: 'Explore', line: 0 },
  { word: 'the', line: 0 },
  { word: 'World', line: 0 },
  { word: 'Beyond', line: 1 },
  { word: 'Boundaries', line: 1 },
]

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null)
  const reduceMotion = usePrefersReducedMotion()
  const [highlightSlug, setHighlightSlug] = useState<string | null>(null)
  const [selectedSlug, setSelectedSlug] = useState<string | null>(null)
  const activeSlug = highlightSlug ?? selectedSlug

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })
  const globeY = useTransform(scrollYProgress, [0, 1], [0, 80])
  const globeScale = useTransform(scrollYProgress, [0, 1], [1, 0.8])
  const globeOpacity = useTransform(scrollYProgress, [0, 0.55, 1], [1, 0.85, 0.12])
  const contentY = useTransform(scrollYProgress, [0, 1], [0, -70])
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0])

  const active = DESTINATIONS.find((destination) => destination.slug === activeSlug)

  const globeStyle = reduceMotion
    ? undefined
    : { y: globeY, scale: globeScale, opacity: globeOpacity }
  const contentStyle = reduceMotion ? undefined : { y: contentY, opacity: contentOpacity }

  const enter = (delay: number) => ({
    initial: { opacity: 0, y: 22 },
    animate: { opacity: 1, y: 0 },
    transition: reduceMotion
      ? { duration: 0 }
      : { duration: 0.85, delay, ease: EASE },
  })

  return (
    <section
      ref={sectionRef}
      aria-labelledby="hero-heading"
      className="relative isolate min-h-[100svh] overflow-hidden"
    >
      <div
        className="absolute inset-0 -z-20 bg-[radial-gradient(110%_90%_at_76%_38%,color-mix(in_oklab,var(--accent)_17%,transparent),transparent_60%)]"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 -z-20 bg-grid opacity-[0.14] [mask-image:radial-gradient(75%_65%_at_50%_35%,black,transparent)]"
        aria-hidden="true"
      />

      <motion.div
        style={globeStyle}
        className="absolute inset-0 -z-10 lg:left-[15%]"
        aria-hidden="false"
      >
        <GlobeStage
          activeSlug={activeSlug}
          highlightSlug={highlightSlug}
          selectedSlug={selectedSlug}
          onHighlight={setHighlightSlug}
          onSelect={setSelectedSlug}
          scrollProgress={scrollYProgress}
        />
      </motion.div>

      <div
        className="pointer-events-none absolute inset-0 -z-10 bg-background/45 lg:bg-transparent"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-r from-background via-background/85 to-background/0 lg:from-background/95 lg:via-background/40 lg:to-background/0"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-48 bg-gradient-to-t from-background via-background/70 to-transparent lg:via-background/45"
        aria-hidden="true"
      />

      <motion.div
        style={contentStyle}
        className="shell pointer-events-none relative z-10 flex min-h-[100svh] flex-col pb-10 pt-32 md:pb-14 lg:pt-36"
      >
        <div className="flex flex-1 flex-col justify-center py-6 md:py-10">
          <motion.p {...enter(0.05)} className="eyebrow">
            <span className="size-1.5 rounded-full bg-highlight" aria-hidden="true" />
            TravelScape Holidays — Escape to Explore
          </motion.p>

          <h1
            id="hero-heading"
            className="mt-7 max-w-[15ch] font-display text-[clamp(2.7rem,7.4vw,6.2rem)] font-medium leading-[0.94] tracking-[-0.035em] text-foreground"
          >
            {HEADING_WORDS.map((item, index) => (
              <Fragment key={item.word}>
                {index > 0 && ' '}
                <span className="inline-block overflow-hidden pb-[0.12em] -mb-[0.12em] align-top">
                  <motion.span
                    className="inline-block"
                    initial={reduceMotion ? false : { y: '112%' }}
                    animate={{ y: '0%' }}
                    transition={
                      reduceMotion
                        ? { duration: 0 }
                        : {
                            duration: 0.95,
                            delay: 0.16 + item.line * 0.16 + (index % 3) * 0.04,
                            ease: EASE,
                          }
                    }
                  >
                    {item.word}
                  </motion.span>
                </span>
              </Fragment>
            ))}
            <span className="inline-block overflow-hidden pb-[0.12em] -mb-[0.12em] align-top">
              <motion.span
                className="inline-block text-highlight origin-bottom"
                initial={reduceMotion ? false : { scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={
                  reduceMotion
                    ? { duration: 0 }
                    : { delay: 0.68, duration: 0.5, ease: EASE }
                }
              >
                .
              </motion.span>
            </span>
          </h1>

          <motion.p
            {...enter(0.6)}
            className="mt-7 max-w-md text-base leading-relaxed text-muted-foreground sm:text-lg"
          >
            Discover extraordinary destinations. Let us craft your next journey.
          </motion.p>

          <motion.div
            {...enter(0.74)}
            className="pointer-events-auto mt-9 flex flex-wrap items-center gap-3"
          >
            <Link href="/destinations" className="btn btn-highlight">
              Explore Destinations
              <ArrowRight className="size-4" />
            </Link>
            <Link href="/plan" className="btn btn-outline">
              <Compass className="size-4" />
              Plan Your Trip
            </Link>
          </motion.div>
        </div>

        <motion.div
          {...enter(0.9)}
          className="mt-6 flex flex-col gap-6 sm:gap-8 lg:mt-10 lg:flex-row lg:items-end lg:justify-between"
        >
          <div className="hidden items-center gap-4 text-[10px] font-medium uppercase tracking-[0.28em] text-muted-foreground sm:flex">
            <span
              className="relative hidden h-12 w-px overflow-hidden bg-foreground/15 sm:block"
              aria-hidden="true"
            >
              <span className="absolute inset-0 block animate-scroll-cue bg-highlight" />
            </span>
            Scroll to discover
          </div>

          <div className="lg:max-w-2xl">
            <p aria-live="polite" className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
              {active ? (
                <>
                  <span className="text-highlight">{active.name}</span>
                  {' · '}
                  {active.tagline}
                  {' · '}
                  {active.suggestedDuration}
                </>
              ) : (
                'Choose a destination to trace its route'
              )}
            </p>
            <ul
              className="pointer-events-auto mt-3 flex flex-wrap gap-2 lg:justify-end"
              onMouseLeave={() => setHighlightSlug(null)}
              onBlur={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
                  setHighlightSlug(null)
                }
              }}
            >
              {DESTINATIONS.map((destination) => {
                const isActive = activeSlug === destination.slug
                return (
                  <li key={destination.slug}>
                    <Link
                      href={`/destinations/${destination.slug}`}
                      onMouseEnter={() => setHighlightSlug(destination.slug)}
                      onFocus={() => setHighlightSlug(destination.slug)}
                      className={cn(
                        'inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-medium backdrop-blur-md transition-all duration-300',
                        isActive
                          ? 'border-highlight/70 bg-highlight/15 text-foreground'
                          : 'border-foreground/15 bg-background/35 text-foreground/75 hover:border-foreground/40 hover:text-foreground',
                      )}
                    >
                      <span
                        className={cn(
                          'size-1.5 rounded-full transition-colors',
                          isActive ? 'bg-highlight' : 'bg-accent',
                        )}
                        aria-hidden="true"
                      />
                      {destination.name}
                    </Link>
                  </li>
                )
              })}
            </ul>
          </div>
        </motion.div>
      </motion.div>
    </section>
  )
}
