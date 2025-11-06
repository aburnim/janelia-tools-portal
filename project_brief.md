Project: Janelia Research Tools & Datasets Portal
Build a filterable, searchable showcase site for Janelia research tools and datasets, inspired by the Allen Institute tools page design but using Janelia branding.
Tech Stack

Framework: Next.js 14+ (App Router, static export)
Styling: Tailwind CSS
Search/Filter: Client-side with Fuse.js for fuzzy search
Analytics: Google Analytics 4
Deployment: GitHub Pages or Netlify (static export)

Design Requirements
Branding (from uploaded style guide):

Primary colors: Teal (#058D96), Green (#00A450), Light Green (#52B448), Lime (#8AC341)
Gradient: Teal to Lime (left to right)
Typography: Clean, straightforward, legible sans-serif
Style: Modern, scientific, accessible

Layout (inspired by Allen Institute):

Hero section with title, tagline, search bar
Filter buttons/dropdowns for categories
Grid layout for tool cards (responsive: 1 col mobile, 2-3 cols desktop)
Each card: thumbnail image, title, short description, category badge, author(s)
Click card → detail page with full information

Data Structure
Content stored in: /data/tools.json (array of tool objects)
Tool schema:
json{
  "id": "unique-slug",
  "title": "Tool Name",
  "shortDescription": "1-2 sentence summary for card",
  "fullDescription": "Detailed markdown-supported description",
  "category": "software|data|reagents|lab-tools|organisms|open-source-software",
  "image": "/images/tool-slug.jpg",
  "authors": ["Name 1", "Name 2"],
  "license": "MIT|GPL|Apache|CC-BY|Commercial|Academic Research License",
  "datePublished": "2024-01-15",
  "dateUpdated": "2024-03-20",
  "links": {
    "homepage": "https://...",
    "github": "https://github.com/...",
    "documentation": "https://...",
    "paper": "https://doi.org/..."
  },
  "tags": ["microscopy", "imaging", "neuroscience"],
  "specifications": ["Field of view: 5mm", "..."],
  "patentStatus": "US 10,295,811",
  "contactReference": "Janelia 2024-XXX",
  "commercial": "Available from Company Name"
}
```

### Key Features

1. **Search**: Real-time fuzzy search across title, description, authors, tags
2. **Filters**: 
   - Category buttons (all, software, data, reagents, lab-tools, organisms, OSS)
   - License type dropdown
   - Sort by: newest, oldest, alphabetical
3. **Analytics**: Track page views, clicks on external links (GitHub, docs, papers)
4. **SEO**: 
   - Meta tags for each tool page
   - Sitemap.xml generation
   - Schema.org structured data for research tools
   - Open Graph tags for social sharing

### Pages Structure
```
/
├── page.tsx              # Home with search/filter/grid
├── [slug]/
│   └── page.tsx          # Individual tool detail page
├── about/
│   └── page.tsx          # About the portal
└── layout.tsx            # Root layout with GA
Implementation Steps

Initialize Next.js project with Tailwind, TypeScript
Create /data/tools.json with 3-5 example tools from different categories
Build components:

SearchBar with Fuse.js integration
FilterBar with category buttons and dropdowns
ToolCard component for grid
ToolDetail component for individual pages


Implement filtering logic: Combine search + category + license filters
Add Google Analytics 4 via environment variable
Configure static export in next.config.js
Create GitHub Actions workflow for automatic deployment to Netlify on push
Add SEO: Generate sitemap, meta tags, structured data
Accessibility: ARIA labels, keyboard navigation, WCAG AA compliance

Deployment

Repository name: janelia-tools-portal (public on my GitHub)
Netlify: Auto-deploy from main branch
Custom domain (optional): Configure later

Content Management

Add/edit tools by editing /data/tools.json
Images in /public/images/
Run npm run build locally to validate before pushing

Additional Requirements

Mobile-responsive (test on 320px-1920px widths)
Fast loading (<2s on 3G)
Click tracking on: GitHub links, documentation links, paper DOIs
"Related tools" section on detail pages (based on shared tags)
Print-friendly detail pages

Build this as a production-ready site. Use functional components, include error handling, add loading states, and write clean, commented code. Create a comprehensive README with setup instructions and deployment steps.