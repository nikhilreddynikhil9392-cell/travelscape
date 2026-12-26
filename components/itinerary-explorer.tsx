'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, ChevronDown, Clock, MessageCircle } from 'lucide-react'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import ItineraryTimeline from '@/components/itinerary-timeline'
import { ITINERARIES, type Itinerary } from '@/lib/itineraries'
import { whatsappLink } from '@/lib/site'
import { cn } from '@/lib/utils'

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1]

function itineraryMessage(itinerary: Itinerary) {
  return [
    'Hello TravelScape Holidays! I am interested in the sample itinerary:',
    `“${itinerary.title}” — ${itinerary.destinationName}, ${itinerary.durationLabel}.`,
    '',
    'Could we tailor it around my dates and travel style?',
  ].join('\n')
}

export default function ItineraryExplorer() {
  const [openSlug, setOpenSlug] = useState<string | null>(ITINERARIES[0]?.slug ?? null)

  useEffect(() => {
    const openFromHash = () => {
      const hash = window.location.hash.replace('#', '')
      if (hash && ITINERARIES.some((itinerary) => itinerary.slug === hash)) {
        setOpenSlug(hash)
        window.requestAnimationFrame(() => {
          document.getElementById(hash)?.scrollIntoView({ block: 'start' })
        })
      }
    }
    openFromHash()
    window.addEventListener('hashchange', openFromHash)
    return () => window.removeEventListener('hashchange', openFromHash)
  }, [])

  return (
    <div className="space-y-4">
      {ITINERARIES.map((itinerary) => {
        const isOpen = openSlug === itinerary.slug
        const panelId = `itinerary-panel-${itinerary.slug}`
        return (
          <article
            key={itinerary.slug}
            id={itinerary.slug}
            className={cn(
              'scroll-mt-28 overflow-hidden rounded-3xl border transition-colors duration-500',
              isOpen ? 'border-accent/45 bg-surface/65' : 'border-line bg-surface/35',
            )}
          >
            <h2>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenSlug(isOpen ? null : itinerary.slug)}
                className="group flex w-full items-center gap-5 px-5 py-6 text-left sm:px-8"
              >
                <div className="min-w-0 flex-1">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-muted-foreground">
                    {itinerary.destinationName}
                    {itinerary.destinationName !== itinerary.region
                      ? ` · ${itinerary.region}`
                      : ''}
                  </p>
                  <h3 className="mt-2 font-display text-xl font-medium sm:text-2xl md:text-[1.75rem]">
                    {itinerary.title}
                  </h3>
                  <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-muted-foreground">
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="size-3.5" />
                      {itinerary.durationLabel}
                    </span>
                    <span className="hidden sm:inline">·</span>
                    <span>{itinerary.styles.join(' / ')}</span>
                  </div>
                </div>
                <span
                  className={cn(
                    'flex size-10 shrink-0 items-center justify-center rounded-full border transition-all duration-300',
                    isOpen
                      ? 'border-highlight bg-highlight text-highlight-foreground'
                      : 'border-line text-foreground group-hover:border-foreground/40',
                  )}
                  aria-hidden="true"
                >
                  <ChevronDown
                    className={cn('size-4 transition-transform duration-300', isOpen && 'rotate-180')}
                  />
                </span>
              </button>
            </h2>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={panelId}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.45, ease: EASE }}
                  className="overflow-hidden"
                >
                  <div className="border-t border-line px-5 py-8 sm:px-8">
                    <div className="grid gap-10 lg:grid-cols-[0.78fr_1.22fr] lg:gap-14">
                      <div>
                        <p className="text-base leading-relaxed text-foreground/85">
                          {itinerary.summary}
                        </p>

                        <div className="mt-7">
                          <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-muted-foreground">
                            Trip highlights
                          </p>
                          <ul className="mt-4 space-y-3">
                            {itinerary.highlights.map((highlight) => (
                              <li key={highlight} className="flex gap-3 text-sm leading-relaxed">
                                <span
                                  className="mt-2 size-1.5 shrink-0 rounded-full bg-highlight"
                                  aria-hidden="true"
                                />
                                {highlight}
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="mt-8 flex flex-wrap gap-3">
                          <Link
                            href={`/plan?itinerary=${itinerary.slug}`}
                            className="btn btn-highlight"
                          >
                            Plan this route
                            <ArrowRight className="size-4" />
                          </Link>
                          <a
                            href={whatsappLink(itineraryMessage(itinerary))}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn btn-outline"
                          >
                            <MessageCircle className="size-4" />
                            Ask on WhatsApp
                          </a>
                        </div>
                      </div>

                      <div>
                        <p className="mb-6 text-[10px] font-semibold uppercase tracking-[0.24em] text-muted-foreground">
                          Day by day
                        </p>
                        <ItineraryTimeline days={itinerary.itinerary} />
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </article>
        )
      })}
    </div>
  )
}
