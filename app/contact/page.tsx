import {
  ArrowRight,
  ArrowUpRight,
  Camera,
  Mail,
  MessageCircle,
  MessageSquare,
  Play,
} from 'lucide-react'
import type { Metadata } from 'next'
import Link from 'next/link'
import EnquiryForm from '@/components/enquiry-form'
import PageIntro from '@/components/page-intro'
import Reveal from '@/components/reveal'
import { SITE } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Contact TravelScape Holidays on WhatsApp, by email or through the trip enquiry form. Tell us your destination, dates and travel style and we will reply personally.',
  openGraph: {
    title: 'Contact | TravelScape Holidays',
    description:
      'WhatsApp is our primary enquiry channel — send a message or fill in the trip brief and it opens in your chat, ready to send.',
    images: [{ url: '/images/globe-fallback.webp', alt: 'Planet Earth seen from orbit at night' }],
  },
}

const socialIcons = {
  Instagram: Camera,
  Facebook: MessageSquare,
  YouTube: Play,
} as const

export default function ContactPage() {
  return (
    <main id="main">
      <PageIntro
        eyebrow="Contact"
        title={
          <>
            Say hello.{' '}
            <span className="text-muted-foreground">We are listening.</span>
          </>
        }
        description="Whether you have a fully formed plan or just a destination and a month in mind, we would love to hear from you. WhatsApp is the fastest way to reach us — the trip brief below works just as well."
      />

      <section className="shell py-12 md:py-16" aria-label="Contact options">
        <div className="grid gap-5 lg:grid-cols-3">
          {/* WhatsApp — primary */}
          <Reveal className="h-full lg:col-span-2">
            <div className="panel relative flex h-full flex-col justify-between overflow-hidden p-7 sm:p-10">
              <div
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(95%_130%_at_100%_0%,color-mix(in_oklab,var(--accent)_20%,transparent),transparent_58%)]"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute inset-0 bg-grid opacity-30 [mask-image:linear-gradient(to_left,black,transparent_75%)]"
                aria-hidden="true"
              />
              <div className="relative">
                <p className="eyebrow">
                  <span className="size-1.5 rounded-full bg-highlight" aria-hidden="true" />
                  Primary enquiry channel
                </p>
                <h2 className="mt-4 max-w-lg text-3xl font-medium leading-[1.06] sm:text-4xl md:text-[2.75rem]">
                  Message us on WhatsApp.
                </h2>
                <p className="mt-5 max-w-lg text-base leading-relaxed text-muted-foreground">
                  Share your destination, dates, number of travellers and holiday type.
                  A real planner reads every message and replies personally — usually
                  with a few questions and the first ideas for your route.
                </p>
              </div>
              <div className="relative mt-9">
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={SITE.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-highlight"
                  >
                    <MessageCircle className="size-4" />
                    Start a WhatsApp chat
                    <ArrowUpRight className="size-4" />
                  </a>
                  <Link href="/plan" className="btn btn-outline">
                    Use the trip brief instead
                    <ArrowRight className="size-4" />
                  </Link>
                </div>
                <p className="mt-5 text-xs text-muted-foreground">
                  Opens{' '}
                  <span className="font-medium text-foreground/80">
                    wa.me/message/2TEVHBUZMXX3C1
                  </span>
                </p>
              </div>
            </div>
          </Reveal>

          {/* Other details */}
          <Reveal delay={0.08} className="h-full">
            <div className="panel flex h-full flex-col p-7 sm:p-8">
              <p className="eyebrow">Other ways to reach us</p>
              <dl className="mt-7 space-y-7">
                <div>
                  <dt className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-muted-foreground">
                    <Mail className="size-3.5 text-highlight" aria-hidden="true" />
                    Email
                  </dt>
                  <dd className="mt-2">
                    <a
                      href={`mailto:${SITE.email}`}
                      className="break-all font-display text-lg text-foreground transition-colors hover:text-highlight"
                    >
                      {SITE.email}
                    </a>
                    <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                      For documents, quotes and longer notes.
                    </p>
                  </dd>
                </div>

                <div>
                  <dt className="text-[10px] font-semibold uppercase tracking-[0.22em] text-muted-foreground">
                    Social
                  </dt>
                  <dd className="mt-3 grid gap-2">
                    {SITE.socials.map((social) => {
                      const Icon = socialIcons[social.label as keyof typeof socialIcons]
                      return (
                        <a
                          key={social.label}
                          href={social.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group flex items-center justify-between rounded-2xl border border-line bg-surface/40 px-4 py-3 text-sm text-foreground/90 transition-colors hover:border-highlight/60 hover:text-highlight"
                        >
                          <span className="inline-flex items-center gap-3">
                            {Icon ? <Icon className="size-4" aria-hidden="true" /> : null}
                            {social.label}
                          </span>
                          <ArrowUpRight
                            className="size-4 text-muted-foreground transition-colors group-hover:text-highlight"
                            aria-hidden="true"
                          />
                        </a>
                      )
                    })}
                  </dd>
                </div>

                <div>
                  <dt className="text-[10px] font-semibold uppercase tracking-[0.22em] text-muted-foreground">
                    Enquiries
                  </dt>
                  <dd className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    Tell us your destination, travel dates, travellers, holiday type and
                    budget range — the form below turns it into a ready-to-send
                    WhatsApp message.
                  </dd>
                </div>
              </dl>
            </div>
          </Reveal>
        </div>
      </section>

      <section
        className="shell pb-16 md:pb-24"
        aria-labelledby="contact-form-heading"
      >
        <Reveal>
          <p className="eyebrow">
            <span className="size-1.5 rounded-full bg-highlight" aria-hidden="true" />
            Prefer to write it down?
          </p>
          <h2
            id="contact-form-heading"
            className="mt-4 max-w-2xl text-3xl font-medium leading-[1.06] sm:text-4xl md:text-5xl"
          >
            Send an enquiry.
          </h2>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground">
            Fill in the trip brief and watch your message build on the right. One tap
            opens WhatsApp with everything pre-filled — you stay in control of when to
            send it.
          </p>
        </Reveal>

        <div className="mt-10">
          <EnquiryForm />
        </div>
      </section>
    </main>
  )
}
