import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { LOGIN_URL } from '@/lib/site'
import { Logo } from './logo'

export function SiteHeader() {
  return (
    <header className="fixed inset-x-0 top-0 z-40 bg-background/70 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 md:px-10 lg:pl-28">
        <Link href="/" aria-label="notex home" className="text-foreground">
          <Logo />
        </Link>
        <nav aria-label="Primary" className="flex items-center gap-6 text-sm">
          <Link href="/#platform" className="hidden text-muted-foreground transition-colors hover:text-foreground md:inline">
            Platform
          </Link>
          <Link href="/#features" className="hidden text-muted-foreground transition-colors hover:text-foreground md:inline">
            Features
          </Link>
          <Link href="/#integrations" className="hidden text-muted-foreground transition-colors hover:text-foreground md:inline">
            Integrations
          </Link>
          <Link href="/articles" className="hidden text-muted-foreground transition-colors hover:text-foreground md:inline">
            Articles
          </Link>
          <Link href="/contact" className="hidden text-muted-foreground transition-colors hover:text-foreground md:inline">
            Contact
          </Link>
          <a
            href={LOGIN_URL}
            className="group inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 font-medium text-primary-foreground transition-transform hover:-translate-y-0.5"
          >
            Sign in
            <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
          </a>
        </nav>
      </div>
    </header>
  )
}
