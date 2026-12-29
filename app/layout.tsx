import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Manrope, Unbounded } from 'next/font/google'
import './globals.css'

const manrope = Manrope({ subsets: ['latin'], variable: '--font-manrope' })
const unbounded = Unbounded({ subsets: ['latin'], variable: '--font-unbounded' })

export const metadata: Metadata = {
  title: 'notex — quiet infrastructure for unfinished things',
  description:
    'notex is an independent hosting layer for prototypes, demos and small tools. One sign-in, scoped access, nothing listed in public.',
  robots: { index: true, follow: true },
}

export const viewport: Viewport = {
  themeColor: '#0e1726',
  colorScheme: 'dark',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${manrope.variable} ${unbounded.variable} bg-background`}>
      <body className="antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
