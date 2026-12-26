import { ArrowRight, MessageCircle } from 'lucide-react'
import Link from 'next/link'
import Reveal from '@/components/reveal'
import { whatsappLink } from '@/lib/site'

export default function CtaBand({
  eyebrow = 'Start planning',
  title = 'Your next escape starts with a conversation.',
  copy = 'Tell us where you are dreaming of — or simply the kind of feeling you are after. We will shape a route around you and reply on WhatsApp.',
  whatsappMessage,
  planHref = '/plan',
}: {
  eyebrow?: string
  title?: string
  copy?: string
  whatsappMessage?: string
  planHref?: string
}) {
  return (
    <section className="shell py-20 md:py-28">
      <Reveal>
        <div className="relative overflow-hidden rounded-[2rem] border border-line px-6 py-14 sm:px-12 md:px-16 md:py-20">
          <div
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_140%_at_100%_0%,color-mix(in_oklab,var(--accent)_22%,transparent),transparent_58%)]"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute inset-0 bg-grid opacity-50 [mask-image:linear-gradient(to_left,black,transparent_70%)]"
            aria-hidden="true"
          />
          <div className="relative max-w-3xl">
            <p className="eyebrow">
              <span className="size-1.5 rounded-full bg-highlight" aria-hidden="true" />
              {eyebrow}
            </p>
            <h2 className="mt-5 text-4xl font-medium leading-[1.04] sm:text-5xl md:text-6xl">
              {title}
            </h2>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">
              {copy}
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Link href={planHref} className="btn btn-highlight">
                Plan Your Trip
                <ArrowRight className="size-4" />
              </Link>
              <a
                href={whatsappLink(whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline"
              >
                <MessageCircle className="size-4" />
                Chat on WhatsApp
              </a>
            </div>
          </div>
          <p className="absolute bottom-6 right-8 hidden font-display text-[11px] uppercase tracking-[0.3em] text-muted-foreground/70 md:block">
            Escape to Explore
          </p>
        </div>
      </Reveal>
    </section>
  )
}
