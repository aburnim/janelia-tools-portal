import Link from 'next/link';
import Image from 'next/image';
import { Tool } from '@/lib/types';
import { getCategoryLabel } from '@/lib/tools';

interface ToolCardProps {
  tool: Tool;
}

export default function ToolCard({ tool }: ToolCardProps) {
  return (
    <Link
      href={`/${tool.id}`}
      className="group block bg-white rounded-lg border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow duration-300"
    >
      {/* Image */}
      <div className="relative h-48 bg-gray-900 flex items-center justify-center overflow-hidden">
        {tool.image ? (
          <img
            src={tool.image}
            alt={tool.title}
            className="max-h-full max-w-full object-contain"
          />
        ) : (
          <div className="text-gray-400 text-sm text-center px-4">
            No image available
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-5">
        {/* Category Badge */}
        <div className="mb-3">
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-janelia-teal/10 text-janelia-teal">
            {getCategoryLabel(tool.category)}
          </span>
        </div>

        {/* Title */}
        <h3 className="text-lg font-semibold text-gray-900 mb-2 group-hover:text-janelia-teal transition-colors">
          {tool.title}
        </h3>

        {/* Short Description */}
        <p className="text-sm text-gray-600 mb-3 line-clamp-3">
          {tool.shortDescription}
        </p>

        {/* Authors */}
        <div className="flex items-center text-xs text-gray-500">
          <span className="font-medium">Authors:</span>
          <span className="ml-1 truncate">{tool.authors.join(', ')}</span>
        </div>

        {/* Tags */}
        {tool.tags.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-1">
            {tool.tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-gray-100 text-gray-600"
              >
                {tag}
              </span>
            ))}
            {tool.tags.length > 3 && (
              <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium text-gray-500">
                +{tool.tags.length - 3} more
              </span>
            )}
          </div>
        )}
      </div>
    </Link>
  );
}
