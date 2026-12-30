import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft } from 'lucide-react'
import { Content, formatDate } from 'v0-cms/react'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { ArticleCard } from '@/components/article-card'
import { cms, getPublishedArticles } from '@/lib/cms'
import { getArticleSummaries } from '@/lib/articles'

export const dynamicParams = false

type Props = { params: Promise<{ slug: string }> }

export async function generateStaticParams() {
  const articles = await getPublishedArticles()
  return articles.map((a) => ({ slug: a.slug }))
}

async function getArticle(slug: string) {
  const entry = await cms.getEntry('articles', slug)
  if (!entry || entry.data.status !== 'published') return null
  return entry
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const article = await getArticle((await params).slug)
  if (!article) return {}
  const url = `/articles/${article.slug}`
  return {
    title: article.data.title,
    description: article.data.description,
    alternates: { canonical: url },
    openGraph: {
      type: 'article',
      url,
      title: `${article.data.title} — notex`,
      description: article.data.description,
      images: article.data.image ? [article.data.image] : undefined,
    },
  }
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params
  const article = await getArticle(slug)
  if (!article) notFound()

  const related = (await getArticleSummaries()).filter((a) => a.slug !== slug).slice(0, 3)
  const date = String(article.data.date)

  return (
    <>
      <SiteHeader />
      <main className="pt-32 pb-24">
        <article className="mx-auto max-w-3xl px-5 md:px-10">
          <Link
            href="/articles"
            className="mb-10 inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            All articles
          </Link>
          <div className="mb-6 flex items-center gap-3 text-xs tracking-widest text-muted-foreground uppercase">
            <span className="text-accent">{article.data.category}</span>
            <span aria-hidden="true">&middot;</span>
            <span>{article.data.readingTime} min read</span>
            <span aria-hidden="true">&middot;</span>
            <time dateTime={date}>{formatDate(date)}</time>
          </div>
          <h1 className="font-display text-4xl leading-tight font-semibold tracking-tight text-balance md:text-5xl">
            {article.data.title}
          </h1>
          {article.data.description && (
            <p className="mt-6 text-xl leading-relaxed text-pretty text-foreground/80 md:text-2xl">
              {article.data.description}
            </p>
          )}
        </article>

        {article.data.image && (
          <div className="relative mx-auto mt-12 aspect-[16/9] max-w-5xl overflow-hidden md:rounded-lg">
            <Image src={article.data.image} alt="" fill priority sizes="(min-width: 1024px) 1024px, 100vw" className="object-cover" />
          </div>
        )}

        <div className="mx-auto max-w-3xl px-5 md:px-10">
          <Content
            markdown={article.body}
            className="mt-12 flex flex-col gap-6 text-lg leading-relaxed text-muted-foreground [&_a]:text-primary [&_a]:underline [&_h2]:mt-6 [&_h2]:font-display [&_h2]:text-2xl [&_h2]:font-medium [&_h2]:text-foreground [&_li]:pl-1 [&_strong]:text-foreground [&_ul]:flex [&_ul]:list-disc [&_ul]:flex-col [&_ul]:gap-2 [&_ul]:pl-6"
          />
        </div>

        {related.length > 0 && (
          <section aria-labelledby="related" className="mx-auto mt-24 max-w-7xl border-t border-border px-5 pt-16 md:px-10 lg:pl-28">
            <h2 id="related" className="mb-8 font-display text-2xl font-semibold">
              Keep reading
            </h2>
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((a) => (
                <li key={a.slug}>
                  <ArticleCard article={a} />
                </li>
              ))}
            </ul>
          </section>
        )}
      </main>
      <SiteFooter />
    </>
  )
}
