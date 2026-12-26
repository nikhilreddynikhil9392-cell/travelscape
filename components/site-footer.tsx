import { ArrowUpRight, MessageCircle } from 'lucide-react'
import Link from 'next/link'
import Logo from '@/components/logo'
import { SITE } from '@/lib/site'

const exploreLinks = [
  { href: '/destinations', label: 'Destinations' },
  { href: '/experiences', label: 'Holiday Experiences' },
  { href: '/itineraries', label: 'Sample Itineraries' },
  { href: '/plan', label: 'Plan Your Trip' },
]

const companyLinks = [
  { href: '/about', label: 'About TravelScape' },
  { href: '/contact', label: 'Contact' },
]

export default function SiteFooter() {
  return (
    <footer className="relative border-t border-line bg-background">
      <div className="shell py-16 md:py-24">
        <div className="grid gap-14 lg:grid-cols-[1.15fr_1fr]">
          <div>
            <Logo />
            <p className="mt-9 max-w-xl font-display text-4xl font-medium leading-[1.02] tracking-tight sm:text-5xl md:text-6xl">
              Escape to <span className="text-highlight">Explore</span>.
            </p>
            <p className="mt-6 max-w-md text-sm leading-relaxed text-muted-foreground md:text-base">
              A travel studio for people who would rather feel a place than tick it
              off. We design the route, the rooms and the moments in between.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            <div>
              <h2 className="text-[11px] font-semibold uppercase tracking-[0.24em] text-muted-foreground">
                Explore
              </h2>
              <ul className="mt-5 space-y-3">
                {exploreLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-foreground/85 transition-colors hover:text-highlight"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-[11px] font-semibold uppercase tracking-[0.24em] text-muted-foreground">
                Company
              </h2>
              <ul className="mt-5 space-y-3">
                {companyLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-foreground/85 transition-colors hover:text-highlight"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h2 className="text-[11px] font-semibold uppercase tracking-[0.24em] text-muted-foreground">
                Connect
              </h2>
              <ul className="mt-5 space-y-3">
                <li>
                  <a
                    href={SITE.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm text-foreground/85 transition-colors hover:text-highlight"
                  >
                    <MessageCircle className="size-4" />
                    WhatsApp enquiry
                    <ArrowUpRight className="size-3.5 text-muted-foreground" />
                  </a>
                </li>
                {SITE.socials.map((social) => (
                  <li key={social.label}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-foreground/85 transition-colors hover:text-highlight"
                    >
                      {social.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-line pt-8 text-xs leading-relaxed text-muted-foreground md:flex-row md:items-start md:justify-between">
          <p>© {new Date().getFullYear()} {SITE.name}. All rights reserved.</p>
          <p className="max-w-xl md:text-right">
            Destination categories, durations and sample itineraries are illustrative
            starting points. Final plans, inclusions and pricing are confirmed with
            your personalised quotation.
          </p>
        </div>
      </div>
    </footer>
  )
}
