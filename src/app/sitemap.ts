import { MetadataRoute } from 'next';

const baseUrl = 'https://videotool.info';

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    '',
    '/compressor',
    '/player',
    '/stream-player',
    '/webcam',
    '/mic-test',
    '/faq',
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date().toISOString().split('T')[0],
    changeFrequency: 'weekly' as const,
    priority: route === '' ? 1 : 0.8,
  }));

  return [...routes];
}
