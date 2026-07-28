import { siteConfig } from '@/config/site';
import { personalInfo, socialLinks } from '@/data';

/**
 * JSON-LD structured data for the site — a `Person` (so search engines can
 * attribute the site to a real person and surface knowledge-panel-style
 * results) and a `WebSite` entry. Rendered as a single inline
 * `application/ld+json` script from `app/layout.tsx`.
 */
export function getJsonLd() {
  const sameAs = socialLinks
    .filter((link) => link.url.startsWith('http'))
    .map((link) => link.url);

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person',
        name: personalInfo.name,
        jobTitle: personalInfo.title,
        description: personalInfo.summary,
        url: siteConfig.url,
        email: `mailto:${personalInfo.email}`,
        sameAs,
      },
      {
        '@type': 'WebSite',
        name: siteConfig.name,
        description: siteConfig.description,
        url: siteConfig.url,
      },
    ],
  };
}
