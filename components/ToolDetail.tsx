'use client';

import { useState } from 'react';
import { Tool } from '@/lib/types';
import { getCategoryLabel } from '@/lib/tools';
import { trackExternalLink } from '@/lib/analytics';
import { extractHeadings, slugify } from '@/lib/markdown-utils';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import ContactInfo from './ContactInfo';
import InfoCard from './InfoCard';
import MoreDetails from './MoreDetails';
import CitationModal from './CitationModal';
import ImageModal from './ImageModal';
import {
  DocumentTextIcon,
  CodeBracketIcon,
  AcademicCapIcon,
  GlobeAltIcon,
  CalendarIcon,
  ScaleIcon,
  BeakerIcon,
  EnvelopeIcon,
  BuildingLibraryIcon,
  ShoppingCartIcon,
  NewspaperIcon,
} from '@heroicons/react/24/outline';

interface ToolDetailProps {
  tool: Tool;
}

export default function ToolDetail({ tool }: ToolDetailProps) {
  const [isCitationModalOpen, setIsCitationModalOpen] = useState(false);
  const [isImageModalOpen, setIsImageModalOpen] = useState(false);

  const handleLinkClick = (url: string, type: string) => {
    trackExternalLink(url, type);
  };

  // Extract only the overview section from the full description
  const overviewMatch = tool.fullDescription.match(/# Overview\n([\s\S]*?)(?=\n## |$)/);
  const overviewContent = overviewMatch ? overviewMatch[0] : tool.fullDescription.split('\n## ')[0];

  // Get everything after the overview for "More Details"
  const remainingContent = tool.fullDescription.replace(overviewContent, '').trim();

  // Extract citation from markdown - only get the citation line, not everything after
  const citationMatch = tool.fullDescription.match(/## Citation\n\n(?:.*?\n\n)?> (.+?)(?=\n\n|$)/s);
  const citation = citationMatch ? citationMatch[1].trim() : '';

  // Extract DOI from paper link
  const doi = tool.links.paper ? tool.links.paper.replace('https://doi.org/', '') : '';

  return (
    <div className="bg-white">
      {/* Hero Section with Image */}
      <div className="relative h-64 bg-black flex items-center justify-center overflow-hidden">
        {tool.image ? (
          <img
            src={tool.image}
            alt={tool.title}
            className="max-h-full max-w-full object-contain cursor-pointer hover:opacity-90 transition-opacity"
            onClick={() => setIsImageModalOpen(true)}
          />
        ) : (
          <div className="text-gray-400 text-center px-4">
            <p className="text-lg">No image available</p>
          </div>
        )}
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-janelia-teal/10 text-janelia-teal">
              {getCategoryLabel(tool.category)}
            </span>
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">{tool.title}</h1>
          <p className="text-xl text-gray-600">{tool.shortDescription}</p>
        </div>

        {/* Two Column Layout: Sidebar + Content */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Left Sidebar */}
          <aside className="lg:col-span-1 space-y-8">
            {/* Contact Info */}
            <ContactInfo />
          </aside>

          {/* Main Content */}
          <main className="lg:col-span-3 space-y-8">
            {/* Resources Section - Clickable Cards */}
            {(tool.links.paper || citation || tool.commercial) && (
              <div>
                <h2 className="text-xl font-semibold text-gray-900 mb-4">Resources</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {/* References Card */}
                  {tool.links.paper && doi && (
                    <InfoCard
                      icon={<NewspaperIcon className="h-6 w-6" />}
                      title="References"
                      content={`DOI: ${doi}`}
                      href={tool.links.paper}
                    />
                  )}

                  {/* How to Cite Card */}
                  {citation && (
                    <InfoCard
                      icon={<AcademicCapIcon className="h-6 w-6" />}
                      title="How to Cite"
                      content="Click to view and copy citation"
                      onClick={() => setIsCitationModalOpen(true)}
                    />
                  )}

                  {/* Availability Card */}
                  {tool.commercial && (
                    <InfoCard
                      icon={<ShoppingCartIcon className="h-6 w-6" />}
                      title="Availability"
                      content={tool.commercial}
                      href={tool.links.commercial || "https://www.thorlabs.com/newgrouppage9.cfm?objectgroup_id=10646"}
                    />
                  )}
                </div>
              </div>
            )}

            {/* Information Section - Info-Only Cards */}
            {(tool.authors?.length > 0 || tool.license || tool.datePublished) && (
              <div>
                <h2 className="text-xl font-semibold text-gray-900 mb-4">Information</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">

                  {/* Lab Card */}
                  {tool.authors && tool.authors.length > 0 && (
                    <InfoCard
                      icon={<BuildingLibraryIcon className="h-6 w-6" />}
                      title="Lab"
                      content={tool.authors.join(', ')}
                    />
                  )}

                  {/* License Card */}
                  {tool.license && (
                    <InfoCard
                      icon={<ScaleIcon className="h-6 w-6" />}
                      title="License"
                      content={`${tool.license}${tool.patentStatus ? '\n' + tool.patentStatus : ''}`}
                    />
                  )}

                  {/* Date Published Card */}
                  {tool.datePublished && (
                    <InfoCard
                      icon={<CalendarIcon className="h-6 w-6" />}
                      title="Date Published"
                      content={new Date(tool.datePublished).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                      })}
                    />
                  )}
                </div>
              </div>
            )}

            {/* Overview Section */}
            <div>
              <div className="prose prose-lg max-w-none prose-headings:text-gray-900 prose-h1:text-3xl prose-h2:text-2xl prose-h2:mt-8 prose-h2:mb-4 prose-h3:text-xl prose-p:text-gray-600 prose-li:text-gray-600 prose-a:text-janelia-teal hover:prose-a:text-janelia-teal/80 prose-strong:text-gray-900 prose-code:text-janelia-teal prose-code:bg-gray-100 prose-code:px-1 prose-code:py-0.5 prose-code:rounded prose-pre:bg-gray-900 prose-pre:text-gray-100">
                <ReactMarkdown remarkPlugins={[remarkGfm]}>
                  {overviewContent}
                </ReactMarkdown>
              </div>
            </div>

            {/* More Details Collapsible Section */}
            {remainingContent && (
              <MoreDetails>
                <div className="space-y-8">
                  {/* Remaining Markdown Content */}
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
                      {remainingContent}
                    </ReactMarkdown>
                  </div>

                  {/* Specifications */}
                  {tool.specifications && tool.specifications.length > 0 && (
                    <div className="border-t border-gray-200 pt-8">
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
                </div>
              </MoreDetails>
            )}
          </main>
        </div>
      </div>

      {/* Citation Modal */}
      <CitationModal
        isOpen={isCitationModalOpen}
        onClose={() => setIsCitationModalOpen(false)}
        citation={citation}
      />

      {/* Image Modal */}
      {tool.image && (
        <ImageModal
          isOpen={isImageModalOpen}
          onClose={() => setIsImageModalOpen(false)}
          imageSrc={tool.image}
          imageAlt={tool.title}
        />
      )}
    </div>
  );
}
