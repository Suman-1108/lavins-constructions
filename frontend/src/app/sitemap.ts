import type { MetadataRoute } from 'next';
import { FALLBACK_PROJECTS, FALLBACK_SERVICES } from '@/lib/fallbackData';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl =
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : process.env.VERCEL_URL
        ? `https://${process.env.VERCEL_URL}`
        : 'http://localhost:3000');
  const staticRoutes = [
    '',
    '/about',
    '/services',
    '/projects',
    '/interiors',
    '/experience-3d',
    '/gallery',
    '/contact',
    '/get-a-quote',
    '/privacy-policy',
  ];

  const entries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === '' ? 'weekly' : 'monthly',
    priority: route === '' ? 1 : 0.8,
  }));

  FALLBACK_SERVICES.forEach((svc) => {
    entries.push({
      url: `${baseUrl}/services/${svc.slug}`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.75,
    });
  });

  FALLBACK_PROJECTS.forEach((proj) => {
    entries.push({
      url: `${baseUrl}/projects/${proj.slug}`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.75,
    });
  });

  return entries;
}
