import Link from 'next/link'
import Image from 'next/image'
import { formatDate } from 'v0-cms/react'

export type ArticleSummary = {
  slug: string
  title: string
  description?: string
  image?: string
  date: string
  category: string
  readingTime: number
}

export function ArticleCard({ article, featured = false }: { article: ArticleSummary; featured?: boolean }) {
  return (
    <Link
      href={`/articles/${article.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-lg border border-border bg-card transition-colors hover:border-primary/60"
    >
      {article.image && (
        <div
          className={`relative overflow-hidden ${featured ? 'aspect-[16/9] lg:aspect-auto lg:min-h-80 lg:flex-1' : 'aspect-[16/10]'}`}
        >
          <Image
            src={article.image}
            alt=""
            fill
            sizes={featured ? '(min-width: 1024px) 60vw, 100vw' : '(min-width: 1024px) 33vw, 100vw'}
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
        </div>
      )}
      <div className={`flex flex-col gap-4 p-6 md:p-8 ${featured ? 'lg:flex-none' : 'flex-1'}`}>
        <div className="flex items-center gap-3 text-xs tracking-widest text-muted-foreground uppercase">
          <span className="text-accent">{article.category}</span>
          <span aria-hidden="true">&middot;</span>
          <span>{article.readingTime} min read</span>
        </div>
        <h3 className={`font-display font-medium text-balance ${featured ? 'text-2xl md:text-3xl' : 'text-xl'}`}>
          {article.title}
        </h3>
        {article.description && (
          <p className="text-lg leading-relaxed text-pretty text-muted-foreground">{article.description}</p>
        )}
        <time dateTime={article.date} className="mt-auto pt-2 text-sm text-muted-foreground">
          {formatDate(article.date)}
        </time>
      </div>
    </Link>
  )
}
