import type { MetadataRoute } from 'next';
import { siteConfig } from '@/config/site';
import { projects } from '@/data';

/**
 * Every case-study route is derived from `projects` (filtered to those with
 * a `caseStudy` path) rather than hand-listed here, so a new project never
 * needs a second place updated to appear in the sitemap.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const projectPages: MetadataRoute.Sitemap = projects
    .filter((project) => project.caseStudy)
    .map((project) => ({
      url: `${siteConfig.url}${project.caseStudy}`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.7,
    }));

  return [
    {
      url: siteConfig.url,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 1,
    },
    ...projectPages,
  ];
}
