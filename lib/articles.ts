import type { ArticleSummary } from '@/components/article-card'
import { getPublishedArticles } from './cms'

export async function getArticleSummaries(): Promise<ArticleSummary[]> {
  const entries = await getPublishedArticles()
  return entries.map((e) => ({
    slug: e.slug,
    title: e.data.title,
    description: e.data.description,
    image: e.data.image,
    date: String(e.data.date),
    category: e.data.category,
    readingTime: e.data.readingTime,
  }))
}
