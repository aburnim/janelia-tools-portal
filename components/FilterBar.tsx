'use client';

import { ToolCategory, LicenseType } from '@/lib/types';
import { getCategoryLabel } from '@/lib/tools';

interface FilterBarProps {
  selectedCategory: ToolCategory | 'all';
  selectedLicense: LicenseType | 'all';
  selectedSort: 'newest' | 'oldest' | 'alphabetical';
  onCategoryChange: (category: ToolCategory | 'all') => void;
  onLicenseChange: (license: LicenseType | 'all') => void;
  onSortChange: (sort: 'newest' | 'oldest' | 'alphabetical') => void;
}

const categories: (ToolCategory | 'all')[] = [
  'all',
  'software',
  'data',
  'reagents',
  'lab-tools',
  'organisms',
  'open-source-software',
];

const licenses: (LicenseType | 'all')[] = [
  'all',
  'MIT',
  'GPL',
  'Apache',
  'CC-BY',
  'Commercial',
  'Academic Research License',
];

export default function FilterBar({
  selectedCategory,
  selectedLicense,
  selectedSort,
  onCategoryChange,
  onLicenseChange,
  onSortChange,
}: FilterBarProps) {
  return (
    <div className="space-y-4">
      {/* Category Filter */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Category
        </label>
        <div className="flex flex-wrap gap-2">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => onCategoryChange(category)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                selectedCategory === category
                  ? 'bg-janelia-teal text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
              aria-pressed={selectedCategory === category}
            >
              {getCategoryLabel(category)}
            </button>
          ))}
        </div>
      </div>

      {/* License and Sort Dropdowns */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex-1">
          <label
            htmlFor="license-filter"
            className="block text-sm font-medium text-gray-700 mb-2"
          >
            License Type
          </label>
          <select
            id="license-filter"
            value={selectedLicense}
            onChange={(e) => onLicenseChange(e.target.value as LicenseType | 'all')}
            className="block w-full rounded-md border-gray-300 py-2 pl-3 pr-10 text-base focus:border-janelia-teal focus:outline-none focus:ring-janelia-teal sm:text-sm"
          >
            {licenses.map((license) => (
              <option key={license} value={license}>
                {license === 'all' ? 'All Licenses' : license}
              </option>
            ))}
          </select>
        </div>

        <div className="flex-1">
          <label
            htmlFor="sort-filter"
            className="block text-sm font-medium text-gray-700 mb-2"
          >
            Sort By
          </label>
          <select
            id="sort-filter"
            value={selectedSort}
            onChange={(e) =>
              onSortChange(e.target.value as 'newest' | 'oldest' | 'alphabetical')
            }
            className="block w-full rounded-md border-gray-300 py-2 pl-3 pr-10 text-base focus:border-janelia-teal focus:outline-none focus:ring-janelia-teal sm:text-sm"
          >
            <option value="newest">Newest First</option>
            <option value="oldest">Oldest First</option>
            <option value="alphabetical">Alphabetical</option>
          </select>
        </div>
      </div>
    </div>
  );
}
