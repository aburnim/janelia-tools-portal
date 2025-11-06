'use client';

import { useState, useMemo } from 'react';
import Fuse from 'fuse.js';
import { Tool, ToolCategory, LicenseType } from '@/lib/types';
import { getAllTools } from '@/lib/tools';
import SearchBar from '@/components/SearchBar';
import FilterBar from '@/components/FilterBar';
import ToolCard from '@/components/ToolCard';

export default function Home() {
  const allTools = getAllTools();

  // Filter state
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<ToolCategory | 'all'>('all');
  const [selectedLicense, setSelectedLicense] = useState<LicenseType | 'all'>('all');
  const [selectedSort, setSelectedSort] = useState<'newest' | 'oldest' | 'alphabetical'>(
    'newest'
  );

  // Configure Fuse.js for fuzzy search
  const fuse = useMemo(() => {
    return new Fuse(allTools, {
      keys: ['title', 'shortDescription', 'authors', 'tags'],
      threshold: 0.3,
      includeScore: true,
    });
  }, [allTools]);

  // Filter and sort tools
  const filteredTools = useMemo(() => {
    let results: Tool[] = allTools;

    // Apply search
    if (searchQuery.trim()) {
      const fuseResults = fuse.search(searchQuery);
      results = fuseResults.map((result) => result.item);
    }

    // Apply category filter
    if (selectedCategory !== 'all') {
      results = results.filter((tool) => tool.category === selectedCategory);
    }

    // Apply license filter
    if (selectedLicense !== 'all') {
      results = results.filter((tool) => tool.license === selectedLicense);
    }

    // Apply sorting
    results = [...results].sort((a, b) => {
      switch (selectedSort) {
        case 'newest':
          return new Date(b.datePublished).getTime() - new Date(a.datePublished).getTime();
        case 'oldest':
          return new Date(a.datePublished).getTime() - new Date(b.datePublished).getTime();
        case 'alphabetical':
          return a.title.localeCompare(b.title);
        default:
          return 0;
      }
    });

    return results;
  }, [allTools, fuse, searchQuery, selectedCategory, selectedLicense, selectedSort]);

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-janelia-gradient text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h1 className="text-4xl sm:text-5xl font-bold mb-4">
              Janelia Research Tools & Datasets
            </h1>
            <p className="text-xl text-white/90 max-w-3xl mx-auto">
              Discover cutting-edge research tools, datasets, and innovations from the
              Janelia Research Campus. Browse our collection of software, laboratory
              tools, reagents, and more.
            </p>
          </div>
          <SearchBar value={searchQuery} onChange={setSearchQuery} />
        </div>
      </section>

      {/* Filters and Results */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <FilterBar
          selectedCategory={selectedCategory}
          selectedLicense={selectedLicense}
          selectedSort={selectedSort}
          onCategoryChange={setSelectedCategory}
          onLicenseChange={setSelectedLicense}
          onSortChange={setSelectedSort}
        />

        {/* Results Count */}
        <div className="mt-8 mb-4">
          <p className="text-gray-600">
            {filteredTools.length} {filteredTools.length === 1 ? 'tool' : 'tools'} found
          </p>
        </div>

        {/* Tools Grid */}
        {filteredTools.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredTools.map((tool) => (
              <ToolCard key={tool.id} tool={tool} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">
              No tools found matching your criteria.
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('all');
                setSelectedLicense('all');
              }}
              className="mt-4 px-6 py-2 bg-janelia-teal text-white rounded-md hover:bg-janelia-teal/90 transition-colors"
            >
              Clear Filters
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
