import Reveal from '@/components/reveal'

export default function Manifesto() {
  return (
    <section className="shell py-20 md:py-28" aria-labelledby="manifesto-heading">
      <div className="grid gap-10 border-y border-line py-12 md:grid-cols-[0.8fr_1.5fr] md:gap-16 md:py-16">
        <Reveal>
          <p className="eyebrow">
            <span className="size-1.5 rounded-full bg-highlight" aria-hidden="true" />
            The TravelScape idea
          </p>
        </Reveal>
        <div>
          <Reveal delay={0.08}>
            <h2
              id="manifesto-heading"
              className="font-display text-3xl font-medium leading-[1.16] sm:text-4xl md:text-[2.85rem]"
            >
              The world is not a checklist. It is a set of moments —{' '}
              <span className="text-muted-foreground">
                a first glimpse of the Taj, a train winding into the Alps, an evening
                that runs long because nobody wants it to end.
              </span>
            </h2>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mt-7 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
              TravelScape Holidays exists to design those moments. We begin with how you
              want to feel, then build the route, the stays and the timing around it —
              with real people on WhatsApp from the first idea to the flight home.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
