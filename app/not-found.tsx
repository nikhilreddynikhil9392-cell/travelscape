import { ArrowLeft, Compass } from 'lucide-react'
import Link from 'next/link'

export default function NotFound() {
  return (
    <main
      id="main"
      className="relative isolate flex min-h-[80svh] items-center overflow-hidden pb-20 pt-36"
    >
      <div
        className="absolute inset-0 -z-10 bg-[radial-gradient(80%_90%_at_70%_30%,color-mix(in_oklab,var(--accent)_16%,transparent),transparent_62%)]"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 -z-10 bg-grid opacity-25 [mask-image:radial-gradient(70%_65%_at_50%_40%,black,transparent)]"
        aria-hidden="true"
      />
      <div className="shell relative">
        <p className="eyebrow">
          <span className="size-1.5 rounded-full bg-highlight" aria-hidden="true" />
          Off the map
        </p>
        <h1 className="mt-5 max-w-3xl text-[clamp(2.8rem,7vw,5.5rem)] font-medium leading-[0.96] tracking-[-0.035em]">
          This route does not exist
          <span className="text-highlight">.</span>
        </h1>
        <p className="mt-6 max-w-lg text-base leading-relaxed text-muted-foreground md:text-lg">
          The page you were looking for has moved, or was never on our map. Let us point
          you back toward somewhere worth exploring.
        </p>
        <div className="mt-9 flex flex-wrap gap-3">
          <Link href="/" className="btn btn-highlight">
            <ArrowLeft className="size-4" />
            Back to home
          </Link>
          <Link href="/destinations" className="btn btn-outline">
            <Compass className="size-4" />
            Explore destinations
          </Link>
        </div>
      </div>
    </main>
  )
}
