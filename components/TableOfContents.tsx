'use client';

import { useState, useEffect } from 'react';
import { Heading } from '@/lib/markdown-utils';

interface TableOfContentsProps {
  headings: Heading[];
}

export default function TableOfContents({ headings }: TableOfContentsProps) {
  const [activeId, setActiveId] = useState<string>('');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: '-100px 0px -80% 0px' }
    );

    // Observe all headings
    headings.forEach(({ id }) => {
      const element = document.getElementById(id);
      if (element) {
        observer.observe(element);
      }
    });

    return () => observer.disconnect();
  }, [headings]);

  const handleClick = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  if (headings.length === 0) {
    return null;
  }

  return (
    <nav className="sticky top-20" aria-label="Table of contents">
      <h3 className="text-sm font-semibold text-gray-900 mb-3">
        On This Page
      </h3>
      <ul className="space-y-2 text-sm">
        {headings.map(({ id, text, level }) => (
          <li key={id}>
            <button
              onClick={() => handleClick(id)}
              className={`block text-left hover:text-janelia-teal transition-colors ${
                activeId === id
                  ? 'text-janelia-teal font-medium'
                  : 'text-gray-600'
              } ${level === 2 ? 'pl-0' : level === 3 ? 'pl-4' : 'pl-0'}`}
            >
              {text}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
}
