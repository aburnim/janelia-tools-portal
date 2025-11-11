'use client';

import { ArrowTopRightOnSquareIcon, CursorArrowRaysIcon } from '@heroicons/react/24/outline';

interface InfoCardProps {
  icon: React.ReactNode;
  title: string;
  content: string | string[];
  href?: string;
  onClick?: () => void;
}

export default function InfoCard({ icon, title, content, href, onClick }: InfoCardProps) {
  const isClickable = !!(href || onClick);

  const cardContent = (
    <div className={`flex flex-col items-start gap-3 p-4 border rounded-lg transition-all h-full ${
      isClickable
        ? 'border-janelia-teal/30 bg-janelia-teal/5 hover:border-janelia-teal hover:shadow-md cursor-pointer'
        : 'border-gray-200 bg-white'
    }`}>
      <div className="flex items-center gap-3 w-full">
        <div className={`flex-shrink-0 ${isClickable ? 'text-janelia-teal' : 'text-gray-500'}`}>
          {icon}
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-gray-900 text-sm">{title}</h3>
        </div>
        {href && (
          <ArrowTopRightOnSquareIcon className="h-4 w-4 text-janelia-teal flex-shrink-0" />
        )}
        {onClick && (
          <CursorArrowRaysIcon className="h-4 w-4 text-janelia-teal flex-shrink-0" />
        )}
      </div>
      <div className="text-sm text-gray-600 w-full">
        {Array.isArray(content) ? (
          <ul className="space-y-1">
            {content.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        ) : (
          <p className="break-words">{content}</p>
        )}
      </div>
    </div>
  );

  if (onClick) {
    return (
      <button
        onClick={onClick}
        className="block h-full w-full text-left"
      >
        {cardContent}
      </button>
    );
  }

  if (href) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="block h-full"
      >
        {cardContent}
      </a>
    );
  }

  return cardContent;
}
