import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { ArticleCard, type ArticleSummary } from './article-card'
import { RevealSection } from './reveal-section'

export function ArticlesSection({ articles }: { articles: ArticleSummary[] }) {
  const [featured, ...rest] = articles
  return (
    <RevealSection
      id="articles"
      index="06"
      eyebrow="Articles"
      title={
        <>
          Field notes on <span className="text-primary">building in private.</span>
        </>
      }
      lead="Short reads on analytics, integrations and shipping quietly."
    >
      <div className="flex flex-col gap-10">
        <div className="grid gap-4 lg:grid-cols-5">
          {featured && (
            <div data-reveal className="h-full lg:col-span-3">
              <ArticleCard article={featured} featured />
            </div>
          )}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-2 lg:grid-cols-1">
            {rest.slice(0, 2).map((a) => (
              <div key={a.slug} data-reveal>
                <ArticleCard article={a} />
              </div>
            ))}
          </div>
        </div>
        <Link
          data-reveal
          href="/articles"
          className="group inline-flex w-fit items-center gap-2 rounded-full border border-border px-6 py-3 text-foreground transition-colors hover:border-foreground"
        >
          All {articles.length} articles
          <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
        </Link>
      </div>
    </RevealSection>
  )
}
