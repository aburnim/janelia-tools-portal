'use client';

import { Tool } from '@/lib/types';
import { getCategoryLabel } from '@/lib/tools';
import { trackExternalLink } from '@/lib/analytics';
import { extractHeadings, slugify } from '@/lib/markdown-utils';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import TableOfContents from './TableOfContents';
import TagCloud from './TagCloud';
import {
  DocumentTextIcon,
  CodeBracketIcon,
  AcademicCapIcon,
  GlobeAltIcon,
  CalendarIcon,
  ScaleIcon,
} from '@heroicons/react/24/outline';

interface ToolDetailProps {
  tool: Tool;
}

export default function ToolDetail({ tool }: ToolDetailProps) {
  const handleLinkClick = (url: string, type: string) => {
    trackExternalLink(url, type);
  };

  // Extract headings for table of contents
  const headings = extractHeadings(tool.fullDescription);

  return (
    <div className="bg-white">
      {/* Hero Section with Image */}
      <div className="relative h-64 bg-gray-200 flex items-center justify-center">
        <div className="text-gray-400 text-center px-4">
          <p className="text-lg">Image Placeholder</p>
          <p className="text-sm mt-2">{tool.image}</p>
        </div>
      </div>

      {/* Main Content with Sidebar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-janelia-teal/10 text-janelia-teal">
              {getCategoryLabel(tool.category)}
            </span>
            <span className="inline-flex items-center gap-1 text-sm text-gray-500">
              <ScaleIcon className="h-4 w-4" />
              {tool.license}
            </span>
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">{tool.title}</h1>
          <p className="text-xl text-gray-600">{tool.shortDescription}</p>
        </div>

        {/* Two Column Layout: Sidebar + Content */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Left Sidebar */}
          <aside className="lg:col-span-1 space-y-8">
            {/* Table of Contents */}
            <TableOfContents headings={headings} />

            {/* Tags */}
            <TagCloud tags={tool.tags} />

            {/* Metadata */}
            <div className="sticky top-20">
              <h3 className="text-sm font-semibold text-gray-900 mb-3">Details</h3>
              <dl className="space-y-3 text-sm">
                <div>
                  <dt className="font-medium text-gray-700">Authors</dt>
                  <dd className="text-gray-600 mt-1">
                    {tool.authors.join(', ')}
                  </dd>
                </div>
                <div>
                  <dt className="font-medium text-gray-700 flex items-center gap-1">
                    <CalendarIcon className="h-4 w-4" />
                    Published
                  </dt>
                  <dd className="text-gray-600 mt-1">
                    {new Date(tool.datePublished).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                    })}
                  </dd>
                </div>
                {tool.patentStatus && (
                  <div>
                    <dt className="font-medium text-gray-700">Patent</dt>
                    <dd className="text-gray-600 mt-1">{tool.patentStatus}</dd>
                  </div>
                )}
                {tool.contactReference && (
                  <div>
                    <dt className="font-medium text-gray-700">Reference</dt>
                    <dd className="text-gray-600 mt-1">{tool.contactReference}</dd>
                  </div>
                )}
              </dl>
            </div>
          </aside>

          {/* Main Content */}
          <main className="lg:col-span-3">
            {/* Full Description with Markdown */}
            <div className="mb-8 pb-8 border-b border-gray-200">
              <div className="prose prose-lg max-w-none prose-headings:text-gray-900 prose-h1:text-3xl prose-h2:text-2xl prose-h2:mt-8 prose-h2:mb-4 prose-h3:text-xl prose-p:text-gray-600 prose-li:text-gray-600 prose-a:text-janelia-teal hover:prose-a:text-janelia-teal/80 prose-strong:text-gray-900 prose-code:text-janelia-teal prose-code:bg-gray-100 prose-code:px-1 prose-code:py-0.5 prose-code:rounded prose-pre:bg-gray-900 prose-pre:text-gray-100">
                <ReactMarkdown
                  remarkPlugins={[remarkGfm]}
                  components={{
                    h1: ({ children }) => {
                      const text = String(children);
                      const id = slugify(text);
                      return <h1 id={id}>{children}</h1>;
                    },
                    h2: ({ children }) => {
                      const text = String(children);
                      const id = slugify(text);
                      return <h2 id={id}>{children}</h2>;
                    },
                    h3: ({ children }) => {
                      const text = String(children);
                      const id = slugify(text);
                      return <h3 id={id}>{children}</h3>;
                    },
                  }}
                >
                  {tool.fullDescription}
                </ReactMarkdown>
              </div>
            </div>

            {/* Specifications */}
            {tool.specifications && tool.specifications.length > 0 && (
              <div className="mb-8 pb-8 border-b border-gray-200">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Specifications</h2>
                <ul className="space-y-2">
                  {tool.specifications.map((spec, index) => (
                    <li key={index} className="flex items-start">
                      <span className="inline-block w-2 h-2 rounded-full bg-janelia-teal mt-2 mr-3 flex-shrink-0" />
                      <span className="text-gray-600">{spec}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Commercial Availability */}
            {tool.commercial && (
              <div className="mb-8 pb-8 border-b border-gray-200">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                  Commercial Availability
                </h2>
                <p className="text-gray-600">{tool.commercial}</p>
              </div>
            )}

            {/* Links */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Resources</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {tool.links.homepage && (
                  <a
                    href={tool.links.homepage}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => handleLinkClick(tool.links.homepage!, 'homepage')}
                    className="flex items-center gap-3 p-4 border border-gray-200 rounded-lg hover:border-janelia-teal hover:shadow-md transition-all"
                  >
                    <GlobeAltIcon className="h-6 w-6 text-janelia-teal" />
                    <div>
                      <div className="font-medium text-gray-900">Homepage</div>
                      <div className="text-sm text-gray-500">Visit website</div>
                    </div>
                  </a>
                )}
                {tool.links.github && (
                  <a
                    href={tool.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => handleLinkClick(tool.links.github!, 'github')}
                    className="flex items-center gap-3 p-4 border border-gray-200 rounded-lg hover:border-janelia-teal hover:shadow-md transition-all"
                  >
                    <CodeBracketIcon className="h-6 w-6 text-janelia-teal" />
                    <div>
                      <div className="font-medium text-gray-900">GitHub</div>
                      <div className="text-sm text-gray-500">View source code</div>
                    </div>
                  </a>
                )}
                {tool.links.documentation && (
                  <a
                    href={tool.links.documentation}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => handleLinkClick(tool.links.documentation!, 'documentation')}
                    className="flex items-center gap-3 p-4 border border-gray-200 rounded-lg hover:border-janelia-teal hover:shadow-md transition-all"
                  >
                    <DocumentTextIcon className="h-6 w-6 text-janelia-teal" />
                    <div>
                      <div className="font-medium text-gray-900">Documentation</div>
                      <div className="text-sm text-gray-500">Read the docs</div>
                    </div>
                  </a>
                )}
                {tool.links.paper && (
                  <a
                    href={tool.links.paper}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => handleLinkClick(tool.links.paper!, 'paper')}
                    className="flex items-center gap-3 p-4 border border-gray-200 rounded-lg hover:border-janelia-teal hover:shadow-md transition-all"
                  >
                    <AcademicCapIcon className="h-6 w-6 text-janelia-teal" />
                    <div>
                      <div className="font-medium text-gray-900">Research Paper</div>
                      <div className="text-sm text-gray-500">Read publication</div>
                    </div>
                  </a>
                )}
              </div>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
