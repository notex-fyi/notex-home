import { ImageResponse } from 'next/og'
import { BrandMark } from '@/lib/brand-mark'

export const dynamic = 'force-static'

const variants = {
  '32': { size: 32, padded: false },
  '48': { size: 48, padded: false },
  '192': { size: 192, padded: false },
  '512': { size: 512, padded: false },
  'maskable-512': { size: 512, padded: true },
} as const

type Variant = keyof typeof variants

export function generateStaticParams() {
  return Object.keys(variants).map((variant) => ({ variant }))
}

export async function GET(_req: Request, { params }: { params: Promise<{ variant: string }> }) {
  const { variant } = await params
  const config = variants[variant as Variant]
  if (!config) return new Response('Not found', { status: 404 })

  return new ImageResponse(<BrandMark size={config.size} padded={config.padded} />, {
    width: config.size,
    height: config.size,
    headers: { 'Cache-Control': 'public, max-age=31536000, immutable' },
  })
}
