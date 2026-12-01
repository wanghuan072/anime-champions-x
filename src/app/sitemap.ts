import type { MetadataRoute } from 'next';
import { base } from '@/config/site';
import { siteRoutes } from '@/seo/routes';
import { pageLastModified } from '@/seo/last-modified';

export default function sitemap(): MetadataRoute.Sitemap {
  return siteRoutes.map(route => ({
    url: new URL('/' + route, base).href,
    lastModified: pageLastModified(route),
  }));
}
