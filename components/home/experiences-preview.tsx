import { ArrowRight, ArrowUpRight } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import Reveal from '@/components/reveal'
import { EXPERIENCES } from '@/lib/experiences'

export default function ExperiencesPreview() {
  return (
    <section
      className="border-y border-line bg-surface/30 py-20 md:py-28"
      aria-labelledby="experiences-heading"
    >
      <div className="shell">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <Reveal>
            <p className="eyebrow">
              <span className="size-1.5 rounded-full bg-highlight" aria-hidden="true" />
              Holiday experiences
            </p>
            <h2
              id="experiences-heading"
              className="mt-4 max-w-2xl text-4xl font-medium leading-[1.04] sm:text-5xl md:text-6xl"
            >
              However you travel,{' '}
              <span className="text-muted-foreground">the route bends to you.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <Link href="/experiences" className="btn btn-outline">
              All experiences
              <ArrowRight className="size-4" />
            </Link>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {EXPERIENCES.map((experience, index) => (
            <Reveal key={experience.slug} delay={Math.min(index * 0.06, 0.3)} className="h-full">
              <Link
                href={`/experiences#${experience.slug}`}
                className="group relative isolate flex h-full min-h-[400px] flex-col justify-end overflow-hidden rounded-3xl border border-line p-6 sm:p-7"
              >
                <Image
                  src={experience.image}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 92vw"
                  className="-z-20 object-cover transition-transform duration-[1600ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
                />
                <div
                  className="-z-10 absolute inset-0 bg-gradient-to-t from-background via-background/55 to-background/10"
                  aria-hidden="true"
                />
                <div className="absolute right-5 top-5 flex size-10 items-center justify-center rounded-full border border-foreground/20 bg-background/35 text-foreground backdrop-blur-md transition-all duration-300 group-hover:border-highlight group-hover:bg-highlight group-hover:text-highlight-foreground">
                  <ArrowUpRight className="size-4" />
                </div>

                <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-foreground/65">
                  {experience.eyebrow}
                </p>
                <h3 className="mt-2.5 font-display text-2xl font-medium sm:text-[1.75rem]">
                  {experience.title}
                </h3>
                <p className="mt-2 max-w-xs text-sm leading-relaxed text-foreground/75">
                  {experience.tagline}
                </p>
                <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold">
                  <span className="link-underline">Discover this style</span>
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
