import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { CONTACT_EMAIL, LOGIN_URL } from '@/lib/site'
import { Logo } from './logo'

export function SiteFooter() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-7xl flex-col gap-16 px-5 py-20 md:px-10 lg:pl-28">
        <a
          href={LOGIN_URL}
          className="group flex flex-col gap-4 md:flex-row md:items-end md:justify-between"
        >
          <span className="font-display text-4xl leading-none font-semibold tracking-tight text-balance md:text-7xl">
            Already invited?
            <br />
            <span className="festival-text">Step inside.</span>
          </span>
          <span className="inline-flex size-16 items-center justify-center rounded-full bg-primary text-primary-foreground transition-transform group-hover:rotate-45 md:size-24">
            <ArrowUpRight className="size-7 md:size-10" aria-hidden="true" />
            <span className="sr-only">Sign in at login.notex.fyi</span>
          </span>
        </a>

        <span className="najdi w-full text-border" aria-hidden="true" />

        <div className="flex flex-col gap-8 text-sm text-muted-foreground md:flex-row md:items-center md:justify-between">
          <Logo className="text-foreground" />
          <nav aria-label="Footer" className="flex flex-wrap gap-x-8 gap-y-3">
            <Link href="/privacy" className="hover:text-foreground">
              Privacy
            </Link>
            <Link href="/contact" className="hover:text-foreground">
              Contact
            </Link>
            <a href={`mailto:${CONTACT_EMAIL}`} className="hover:text-foreground">
              {CONTACT_EMAIL}
            </a>
            <a href={LOGIN_URL} className="hover:text-foreground">
              login.notex.fyi
            </a>
          </nav>
          <p>&copy; {new Date().getFullYear()} notex</p>
        </div>
      </div>
    </footer>
  )
}
