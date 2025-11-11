export type ToolCategory =
  | 'software'
  | 'data'
  | 'reagents'
  | 'lab-tools'
  | 'organisms'
  | 'open-source-software';

export type LicenseType =
  | 'MIT'
  | 'GPL'
  | 'Apache'
  | 'CC-BY'
  | 'Commercial'
  | 'Academic Research License';

export interface Tool {
  id: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  category: ToolCategory;
  image: string;
  authors: string[];
  license: LicenseType;
  datePublished: string;
  dateUpdated: string;
  links: {
    homepage?: string;
    github?: string;
    documentation?: string;
    paper?: string;
    commercial?: string;
  };
  tags: string[];
  specifications?: string[];
  patentStatus?: string;
  contactReference?: string;
  commercial?: string;
}

export interface FilterState {
  category: ToolCategory | 'all';
  license: LicenseType | 'all';
  sortBy: 'newest' | 'oldest' | 'alphabetical';
  searchQuery: string;
}
