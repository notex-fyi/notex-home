import Link from 'next/link'
import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'
import { CONTACT_EMAIL, LOGIN_URL, SOVEREIGNTY_LINE } from '@/lib/site'
import wallFooter from '@/public/images/wall-footer.webp'
import { Logo } from './logo'

const capabilities = ['Secure dashboards', 'Scalable data storage', 'Containerized apps', '3D/4D modeling', 'Seamless integrations']

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden border-t border-border">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <Image src={wallFooter} alt="" fill sizes="100vw" className="object-cover object-bottom opacity-70" />
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background/50 to-background/90" />
      </div>

      <div className="relative mx-auto flex max-w-7xl flex-col gap-16 px-5 pt-28 pb-12 md:px-10 md:pt-40 lg:pl-28">
        <div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
          <div className="flex flex-col gap-5">
            <h2 className="font-display text-4xl leading-none font-semibold tracking-tight text-balance md:text-7xl">
              Try notex <span className="festival-text">today.</span>
            </h2>
            <p className="text-lg text-foreground/80 md:text-2xl">Start today, and grow with your team.</p>
          </div>
          <a
            href={LOGIN_URL}
            className="group inline-flex w-fit items-center gap-3 rounded-full bg-primary py-3 pr-3 pl-7 text-lg font-medium text-primary-foreground transition-transform hover:-translate-y-0.5"
          >
            Step inside
            <span className="inline-flex size-10 items-center justify-center rounded-full bg-primary-foreground text-primary transition-transform group-hover:rotate-45">
              <ArrowUpRight className="size-5" aria-hidden="true" />
            </span>
          </a>
        </div>

        <span className="najdi w-full text-border" aria-hidden="true" />

        <div className="flex flex-col gap-8 text-sm text-muted-foreground md:flex-row md:items-center md:justify-between">
          <Logo className="text-foreground" />
          <nav aria-label="Footer" className="flex flex-wrap gap-x-8 gap-y-3">
            <Link href="/articles" className="hover:text-foreground">
              Articles
            </Link>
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
        </div>

        <div className="flex flex-col gap-2 text-sm leading-relaxed text-muted-foreground md:flex-row md:justify-between">
          <p>
            &copy; {new Date().getFullYear()} notex &ndash; {capabilities.join(' • ')}
          </p>
          <p className="text-foreground/80">{SOVEREIGNTY_LINE}</p>
        </div>
      </div>
    </footer>
  )
}
