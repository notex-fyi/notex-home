import type { Metadata } from 'next'
import { ArrowUpRight } from 'lucide-react'
import { PlainPage } from '@/components/plain-page'
import { CONTACT_EMAIL, LOGIN_URL } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Reach the notex team about access, workspaces or anything else.',
  alternates: { canonical: '/contact' },
  openGraph: { url: '/contact', title: 'Contact — notex' },
}

export default function ContactPage() {
  return (
    <PlainPage eyebrow="Contact" title="One inbox. Read by a person.">
      <p>For access issues, data requests or anything else, write to:</p>
      <a
        href={`mailto:${CONTACT_EMAIL}`}
        className="group inline-flex w-fit items-center gap-3 font-display text-2xl text-foreground md:text-4xl"
      >
        {CONTACT_EMAIL}
        <ArrowUpRight className="size-6 text-primary transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" aria-hidden="true" />
      </a>
      <p>
        Already have an invitation? Sign in at{' '}
        <a href={LOGIN_URL} className="text-foreground underline underline-offset-4">
          login.notex.fyi
        </a>
        .
      </p>
    </PlainPage>
  )
}
