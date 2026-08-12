import { MetadataRoute } from 'next';
import { fetchStrapi } from '@/lib/strapi';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const siteConfig = await fetchStrapi('/siteconfig').catch(() => null);
  const baseUrl = siteConfig?.siteUrl || 'http://localhost:3000';

  // Base routes
  const routes = [
    {
      url: `${baseUrl}`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 1,
    },
    {
      url: `${baseUrl}/blog`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/tours`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.9,
    }
  ] as MetadataRoute.Sitemap;

  // Retrieve dynamic tour routes from Strapi API
  try {
    const tours = await fetchStrapi('/tour-items');
    if (tours && Array.isArray(tours)) {
      const tourRoutes = tours.map((tour: any) => ({
        url: `${baseUrl}/tours/${tour.slug}`,
        lastModified: new Date(tour.updatedAt || new Date()),
        changeFrequency: 'monthly' as const,
        priority: 0.7,
      }));
      routes.push(...tourRoutes);
    }
  } catch (error) {
    console.error("Error fetching tours for sitemap:", error);
  }

  return routes;
}
