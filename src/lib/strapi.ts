export async function fetchStrapi(path: string, options: RequestInit = {}) {
  const baseUrl = process.env.NEXT_PUBLIC_STRAPI_URL;
  if (!baseUrl) {
    console.warn(`NEXT_PUBLIC_STRAPI_URL is not defined. Skipping fetch for ${path}`);
    return null;
  }

  const url = `${baseUrl}/api${path}`;
  const response = await fetch(url, {
    ...options,
    headers: {
      Authorization: `Bearer ${process.env.STRAPI_API_TOKEN}`,
      'Content-Type': 'application/json',
      ...options.headers,
    },
    // We can use Next.js caching controls here, default to revalidate occasionally
    next: { revalidate: 60, ...options.next },
  });

  if (!response.ok) {
    if (response.status === 404) return null;
    throw new Error(`Failed to fetch from Strapi: ${response.statusText}`);
  }

  const { data } = await response.json();
  return data;
}
