# Janelia Research Tools & Datasets Portal

A modern, filterable, and searchable showcase website for Janelia Research Campus tools and datasets. Built with Next.js 14, TypeScript, and Tailwind CSS, featuring fuzzy search, comprehensive filtering, and SEO optimization.

## Features

- **Fuzzy Search**: Real-time search across titles, descriptions, authors, and tags using Fuse.js
- **Advanced Filtering**: Filter by category, license type, and sort options
- **Responsive Design**: Mobile-first design that works on all devices (320px - 1920px+)
- **SEO Optimized**: Meta tags, Open Graph tags, sitemap.xml, robots.txt, and Schema.org structured data
- **Google Analytics 4**: Track page views and external link clicks
- **Static Export**: Fully static site for fast loading and easy deployment
- **Accessibility**: WCAG AA compliant with ARIA labels and keyboard navigation
- **Print-Friendly**: Optimized print styles for tool detail pages

## Tech Stack

- **Framework**: Next.js 14+ (App Router, Static Export)
- **Language**: TypeScript
- **Styling**: Tailwind CSS with Janelia branding
- **Search**: Fuse.js for client-side fuzzy search
- **Icons**: Heroicons
- **Analytics**: Google Analytics 4
- **Deployment**: Netlify (static hosting)

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- Git

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd janelia-tools-portal
```

2. Install dependencies:
```bash
npm install
```

3. Create environment variables (optional):
```bash
cp .env.example .env
```

Edit `.env` and add your Google Analytics 4 Measurement ID:
```
NEXT_PUBLIC_GA_MEASUREMENT_ID=G-XXXXXXXXXX
```

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
janelia-tools-portal/
├── app/                    # Next.js app directory
│   ├── [slug]/            # Dynamic tool detail pages
│   ├── about/             # About page
│   ├── layout.tsx         # Root layout with GA4
│   ├── page.tsx           # Home page with search/filter
│   ├── globals.css        # Global styles
│   ├── sitemap.ts         # Auto-generated sitemap
│   └── robots.ts          # Robots.txt configuration
├── components/            # React components
│   ├── SearchBar.tsx      # Search input with Fuse.js
│   ├── FilterBar.tsx      # Category/license/sort filters
│   ├── ToolCard.tsx       # Tool card for grid
│   ├── ToolDetail.tsx     # Full tool details
│   ├── RelatedTools.tsx   # Related tools section
│   ├── Header.tsx         # Site header
│   └── Footer.tsx         # Site footer
├── data/                  # Content data
│   └── tools.json         # Tools database
├── lib/                   # Utility functions
│   ├── types.ts           # TypeScript types
│   ├── tools.ts           # Tool data utilities
│   ├── analytics.ts       # GA4 helpers
│   └── structured-data.ts # Schema.org helpers
├── public/                # Static assets
│   └── images/            # Tool images
├── next.config.js         # Next.js configuration
├── tailwind.config.ts     # Tailwind configuration
├── netlify.toml           # Netlify deployment config
└── package.json           # Dependencies
```

## Content Management

### Adding a New Tool

1. Add tool images to `public/images/`
2. Edit `data/tools.json` and add your tool object:

```json
{
  "id": "unique-slug",
  "title": "Tool Name",
  "shortDescription": "Brief description for card",
  "fullDescription": "Detailed description with markdown support",
  "category": "software|data|reagents|lab-tools|organisms|open-source-software",
  "image": "/images/tool-slug.jpg",
  "authors": ["Author Name"],
  "license": "MIT|GPL|Apache|CC-BY|Commercial|Academic Research License",
  "datePublished": "2024-01-15",
  "dateUpdated": "2024-03-20",
  "links": {
    "homepage": "https://...",
    "github": "https://github.com/...",
    "documentation": "https://...",
    "paper": "https://doi.org/..."
  },
  "tags": ["tag1", "tag2"],
  "specifications": ["Spec 1", "Spec 2"],
  "patentStatus": "US 10,295,811",
  "contactReference": "Janelia 2024-XXX",
  "commercial": "Available from Company Name"
}
```

3. Test locally:
```bash
npm run dev
```

4. Build and validate:
```bash
npm run build
```

### Tool Categories

- `software` - Software applications
- `data` - Datasets and databases
- `reagents` - Chemical and biological materials
- `lab-tools` - Laboratory instruments
- `organisms` - Model organisms
- `open-source-software` - Open source software

## Building & Deployment

### Local Build

```bash
# Build static export
npm run build

# Test the production build locally
npm run start
```

The static site will be exported to the `out/` directory.

### Deploying to Netlify

#### Option 1: Netlify UI (Recommended)

1. Push your code to GitHub
2. Go to [Netlify](https://netlify.com)
3. Click "Add new site" → "Import an existing project"
4. Connect to your GitHub repository
5. Configure build settings:
   - Build command: `npm run build`
   - Publish directory: `out`
6. Add environment variables (optional):
   - `NEXT_PUBLIC_GA_MEASUREMENT_ID`: Your GA4 Measurement ID
7. Click "Deploy site"

#### Option 2: Netlify CLI

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Login to Netlify
netlify login

# Initialize Netlify site
netlify init

# Deploy
netlify deploy --prod
```

### Continuous Deployment

Once connected to GitHub, Netlify will automatically deploy when you push to the main branch.

## Configuration

### Google Analytics 4

1. Create a GA4 property at [analytics.google.com](https://analytics.google.com)
2. Get your Measurement ID (format: G-XXXXXXXXXX)
3. Add to `.env` or Netlify environment variables:
```
NEXT_PUBLIC_GA_MEASUREMENT_ID=G-XXXXXXXXXX
```

### Custom Domain

1. In Netlify dashboard, go to "Domain settings"
2. Click "Add custom domain"
3. Follow instructions to configure DNS

### Updating Site URL

Update the base URL in these files:
- `app/sitemap.ts` - Line 7
- `app/robots.ts` - Line 8

## Development

### Commands

```bash
npm run dev      # Start development server
npm run build    # Build static export
npm run start    # Preview production build
npm run lint     # Run ESLint
```

### Adding Components

Components are located in `/components`. Use TypeScript and follow existing patterns.

### Modifying Styles

Janelia brand colors are defined in `tailwind.config.ts`:
- Teal: #058D96
- Green: #00A450
- Light Green: #52B448
- Lime: #8AC341

## Accessibility

This site follows WCAG AA guidelines:
- Semantic HTML
- ARIA labels on interactive elements
- Keyboard navigation support
- Color contrast ratios meet standards
- Screen reader friendly

## Performance

- Static export for fast loading
- Optimized images (use WebP format when possible)
- Client-side search and filtering
- Lazy loading where appropriate
- Target: <2s load time on 3G

## Browser Support

- Chrome (last 2 versions)
- Firefox (last 2 versions)
- Safari (last 2 versions)
- Edge (last 2 versions)

## License

© 2024 Howard Hughes Medical Institute. All rights reserved.

## Contact

For questions about the portal or Janelia tools:

**Michael Perham**
Director, Innovations & External Relations
Email: innovation@janelia.hhmi.org
Phone: 571-209-4362

## Contributing

To suggest changes or report issues with the portal, please contact the Janelia Innovations team.
