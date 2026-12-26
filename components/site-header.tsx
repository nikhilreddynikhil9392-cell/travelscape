'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import Logo from '@/components/logo'
import { NAV_LINKS, SITE } from '@/lib/site'
import { usePrefersReducedMotion } from '@/lib/use-prefers-reduced-motion'
import { cn } from '@/lib/utils'

export default function SiteHeader() {
  const pathname = usePathname()
  const reduceMotion = usePrefersReducedMotion()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  useEffect(() => {
    if (!open) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`)

  return (
    <>
      <motion.header
        initial={{ y: -28, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={
          reduceMotion
            ? { duration: 0 }
            : { duration: 0.85, ease: [0.22, 1, 0.36, 1] }
        }
        className={cn(
          'fixed inset-x-0 top-0 z-50 border-b transition-all duration-500',
          scrolled || open
            ? 'border-line bg-background/85 backdrop-blur-xl'
            : 'border-transparent bg-transparent',
        )}
      >
        <div className="shell flex h-20 items-center justify-between gap-6">
          <Logo />

          <nav aria-label="Primary" className="hidden items-center lg:flex">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive(link.href) ? 'page' : undefined}
                className={cn(
                  'group relative px-4 py-2 text-[13px] font-medium tracking-wide transition-colors duration-300',
                  isActive(link.href)
                    ? 'text-foreground'
                    : 'text-muted-foreground hover:text-foreground',
                )}
              >
                {link.label}
                <span
                  className="pointer-events-none absolute inset-x-4 -bottom-0.5 h-px origin-left scale-x-0 bg-gradient-to-r from-accent via-foreground/60 to-highlight transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100 group-focus-visible:scale-x-100"
                  aria-hidden="true"
                />
                {isActive(link.href) && (
                  <span
                    className="absolute -bottom-1.5 left-1/2 size-1 -translate-x-1/2 rounded-full bg-highlight"
                    aria-hidden="true"
                  />
                )}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Link
              href="/plan"
              className="btn btn-highlight hidden !px-5 !py-2.5 text-[13px] sm:inline-flex"
            >
              Plan Your Trip
              <ArrowUpRight className="size-4" />
            </Link>
            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
              className="inline-flex size-11 items-center justify-center rounded-full border border-line bg-surface/60 text-foreground transition-colors hover:border-foreground/40 lg:hidden"
            >
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 overflow-y-auto bg-background/[0.98] backdrop-blur-2xl lg:hidden"
          >
            <div className="shell flex min-h-full flex-col justify-between gap-12 pb-10 pt-28">
              <nav aria-label="Mobile" className="flex flex-col">
                {NAV_LINKS.map((link, index) => (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      delay: 0.06 * index + 0.08,
                      duration: 0.45,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    <Link
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className={cn(
                        'flex items-center justify-between border-b border-line py-5 font-display text-4xl font-medium tracking-tight transition-colors',
                        isActive(link.href) ? 'text-highlight' : 'text-foreground',
                      )}
                    >
                      {link.label}
                      <ArrowUpRight className="size-6 text-muted-foreground" />
                    </Link>
                  </motion.div>
                ))}
              </nav>

              <div className="space-y-5">
                <Link
                  href="/plan"
                  onClick={() => setOpen(false)}
                  className="btn btn-highlight w-full"
                >
                  Plan Your Trip
                  <ArrowUpRight className="size-4" />
                </Link>
                <p className="text-center text-xs text-muted-foreground">
                  Prefer to chat?{' '}
                  <a
                    href={SITE.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-foreground underline decoration-highlight/60 underline-offset-4"
                  >
                    Message us on WhatsApp
                  </a>
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
