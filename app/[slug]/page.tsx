import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Script from 'next/script';
import { getAllTools, getToolById, getRelatedTools } from '@/lib/tools-server';
import { generateToolStructuredData } from '@/lib/structured-data';
import ToolDetail from '@/components/ToolDetail';
import RelatedTools from '@/components/RelatedTools';

interface PageProps {
  params: {
    slug: string;
  };
}

// Generate static params for all tools
export async function generateStaticParams() {
  const tools = getAllTools();
  return tools.map((tool) => ({
    slug: tool.id,
  }));
}

// Generate metadata for SEO
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const tool = getToolById(params.slug);

  if (!tool) {
    return {
      title: 'Tool Not Found',
    };
  }

  return {
    title: `${tool.title} | Janelia Research Tools`,
    description: tool.shortDescription,
    keywords: tool.tags,
    authors: tool.authors.map((name) => ({ name })),
    openGraph: {
      title: tool.title,
      description: tool.shortDescription,
      type: 'article',
      publishedTime: tool.datePublished,
      modifiedTime: tool.dateUpdated,
      authors: tool.authors,
      tags: tool.tags,
    },
  };
}

export default function ToolPage({ params }: PageProps) {
  const tool = getToolById(params.slug);

  if (!tool) {
    notFound();
  }

  const relatedTools = getRelatedTools(tool);
  const structuredData = generateToolStructuredData(tool);

  return (
    <>
      <Script
        id="tool-structured-data"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData),
        }}
      />
      <ToolDetail tool={tool} />
      <RelatedTools tools={relatedTools} />
    </>
  );
}
