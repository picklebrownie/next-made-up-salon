import type { MetadataRoute } from 'next'
import { siteUrl } from './utils/site'

export default function sitemap(): MetadataRoute.Sitemap {
  return ['/', '/about', '/services', '/contact'].map((path) => ({
    url: `${siteUrl}${path === '/' ? '' : path}`,
    lastModified: new Date(),
  }))
}
