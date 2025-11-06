import { Tool } from './types';

export function generateToolStructuredData(tool: Tool) {
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: tool.title,
    description: tool.shortDescription,
    applicationCategory: tool.category,
    author: tool.authors.map((author) => ({
      '@type': 'Person',
      name: author,
    })),
    datePublished: tool.datePublished,
    dateModified: tool.dateUpdated,
    license: tool.license,
    keywords: tool.tags.join(', '),
    ...(tool.links.homepage && { url: tool.links.homepage }),
    ...(tool.links.github && { codeRepository: tool.links.github }),
    ...(tool.links.documentation && { softwareHelp: tool.links.documentation }),
    offers: tool.commercial
      ? {
          '@type': 'Offer',
          description: tool.commercial,
        }
      : undefined,
  };
}
