import { MetadataRoute } from 'next';
import { fetchStrapi } from '@/lib/strapi';

export default async function robots(): Promise<MetadataRoute.Robots> {
  const siteConfig = await fetchStrapi('/siteconfig');
  
  if (!siteConfig) {
    return {
      rules: { userAgent: '*', allow: '/' },
      sitemap: 'http://localhost:3000/sitemap.xml',
    };
  }

  // Very basic parser from Strapi robots txt field for standard NextJS format
  const rawText = siteConfig.robotsTxt || 'User-agent: *\nAllow: /';
  const siteUrl = siteConfig.siteUrl || 'http://localhost:3000';

  return {
    rules: {
      userAgent: '*',
      allow: '/',
    },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
