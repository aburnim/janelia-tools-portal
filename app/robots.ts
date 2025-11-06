import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
    },
    sitemap: 'https://janelia-tools-portal.netlify.app/sitemap.xml', // Update with your actual domain
  };
}
