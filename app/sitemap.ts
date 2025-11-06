import { MetadataRoute } from 'next';
import { getAllTools } from '@/lib/tools-server';

export default function sitemap(): MetadataRoute.Sitemap {
  const tools = getAllTools();
  const baseUrl = 'https://janelia-tools-portal.netlify.app'; // Update this with your actual domain

  // Static pages
  const staticPages = [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'daily' as const,
      priority: 1,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    },
  ];

  // Dynamic tool pages
  const toolPages = tools.map((tool) => ({
    url: `${baseUrl}/${tool.id}`,
    lastModified: new Date(tool.dateUpdated),
    changeFrequency: 'monthly' as const,
    priority: 0.9,
  }));

  return [...staticPages, ...toolPages];
}
