import type { MetadataRoute } from 'next';
import { siteUrl } from '../lib/seo';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  if (!siteUrl) return [];
  return [{ url: new URL('/', siteUrl).href }];
}
