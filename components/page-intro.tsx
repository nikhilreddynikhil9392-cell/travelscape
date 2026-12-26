import type { ReactNode } from 'react'
import Reveal from '@/components/reveal'

export default function PageIntro({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow: string
  title: ReactNode
  description?: ReactNode
  children?: ReactNode
}) {
  return (
    <section className="relative isolate overflow-hidden border-b border-line pb-14 pt-36 md:pb-20 md:pt-44">
      <div
        className="absolute inset-0 -z-10 bg-[radial-gradient(90%_120%_at_85%_0%,color-mix(in_oklab,var(--accent)_16%,transparent),transparent_60%)]"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 -z-10 bg-grid opacity-30 [mask-image:linear-gradient(to_bottom,black,transparent_85%)]"
        aria-hidden="true"
      />
      <div className="shell relative">
        <Reveal>
          <p className="eyebrow">
            <span className="size-1.5 rounded-full bg-highlight" aria-hidden="true" />
            {eyebrow}
          </p>
        </Reveal>
        <Reveal delay={0.08}>
          <h1 className="mt-5 max-w-5xl text-[clamp(2.5rem,5.8vw,5rem)] font-medium leading-[0.97] tracking-[-0.03em]">
            {title}
          </h1>
        </Reveal>
        {description ? (
          <Reveal delay={0.16}>
            <div className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
              {description}
            </div>
          </Reveal>
        ) : null}
        {children ? (
          <Reveal delay={0.22} className="mt-9">
            {children}
          </Reveal>
        ) : null}
      </div>
    </section>
  )
}
