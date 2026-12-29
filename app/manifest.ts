import type { MetadataRoute } from 'next'
import { SITE_DESCRIPTION, SITE_NAME, THEME_COLOR } from '@/lib/site'

export const dynamic = 'force-static'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE_NAME,
    short_name: SITE_NAME,
    description: SITE_DESCRIPTION,
    start_url: '/',
    scope: '/',
    display: 'standalone',
    background_color: THEME_COLOR,
    theme_color: THEME_COLOR,
    icons: [
      { src: '/icon.svg', type: 'image/svg+xml', sizes: 'any' },
      { src: '/pwa-icon/192', type: 'image/png', sizes: '192x192' },
      { src: '/pwa-icon/512', type: 'image/png', sizes: '512x512' },
      { src: '/pwa-icon/maskable-512', type: 'image/png', sizes: '512x512', purpose: 'maskable' },
    ],
  }
}
