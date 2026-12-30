import type { Metadata } from 'next'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { ArticleCard } from '@/components/article-card'
import { getArticleSummaries } from '@/lib/articles'

export const metadata: Metadata = {
  title: 'Articles',
  description: 'Field notes on analytics, integrations, scoped access and shipping prototypes in private.',
  alternates: { canonical: '/articles' },
  openGraph: { url: '/articles', title: 'Articles — notex' },
}

export default async function ArticlesPage() {
  const [featured, ...rest] = await getArticleSummaries()
  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-7xl px-5 pt-40 pb-24 md:px-10 lg:pl-28">
        <p className="mb-6 inline-flex items-center gap-3 text-xs tracking-[0.3em] text-muted-foreground uppercase">
          <span className="najdi w-10 text-primary" aria-hidden="true" />
          Articles
        </p>
        <h1 className="max-w-4xl font-display text-4xl font-semibold tracking-tight text-balance md:text-6xl">
          Field notes on <span className="festival-text">building in private.</span>
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-pretty text-foreground/80 md:text-2xl">
          Analytics, integrations and the quiet craft of shipping prototypes.
        </p>

        {featured && (
          <div className="mt-16">
            <ArticleCard article={featured} featured />
          </div>
        )}
        <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((a) => (
            <li key={a.slug}>
              <ArticleCard article={a} />
            </li>
          ))}
        </ul>
      </main>
      <SiteFooter />
    </>
  )
}
