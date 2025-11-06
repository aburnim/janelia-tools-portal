# Content Management Guide

This guide explains how to add and edit tools on the Janelia Research Tools Portal. The system uses Markdown files, making it easy for anyone to contribute without coding knowledge.

## Quick Start

1. Choose the right template from `content/templates/`
2. Copy it to `content/tools/` with a unique filename
3. Fill in the information
4. Save and test locally
5. Push to GitHub (auto-deploys to website)

## How It Works

Each tool is a **single Markdown file** stored in the `content/tools/` directory. The filename becomes the URL:
- `content/tools/2p-ram.md` → `yoursite.com/2p-ram`
- `content/tools/my-software.md` → `yoursite.com/my-software`

## File Structure

Each file has two parts:

### 1. Frontmatter (Top Section)
Between the `---` markers, this contains structured data like title, authors, dates, etc.

### 2. Content (Bottom Section)
Below the second `---`, write the full description using Markdown formatting.

## Adding a New Tool

### Step 1: Choose Your Template

We have templates for different types of tools:

| Template | Use For |
|----------|---------|
| `lab-tool-template.md` | Microscopes, instruments, hardware |
| `software-template.md` | Software applications, analysis tools |
| `dataset-template.md` | Research datasets, databases |
| `reagent-template.md` | Chemical/biological materials, indicators |
| `organism-template.md` | Fly lines, mouse strains, other organisms |

### Step 2: Copy Template

```bash
# Example: Adding a new software tool
cp content/templates/software-template.md content/tools/my-tool-name.md
```

**Naming rules:**
- Use lowercase
- Replace spaces with hyphens
- Use descriptive names (e.g., `calcium-imaging-software.md`)
- Must end with `.md`

### Step 3: Edit the Frontmatter

Open your file and update the section between `---` markers:

```yaml
---
title: "Your Tool Name"  # Required: Display name
category: "software"     # Required: See categories below
shortDescription: "Brief 1-2 sentence description"  # Required: For card view
```

#### Required Fields

- **title**: The display name (e.g., "2 Photon Random Access Mesoscope")
- **category**: Must be one of:
  - `software` - Software applications
  - `open-source-software` - Open source software projects
  - `data` - Datasets and databases
  - `reagents` - Chemical/biological materials
  - `lab-tools` - Laboratory instruments
  - `organisms` - Model organisms (flies, mice, etc.)
- **shortDescription**: 1-2 sentences for the tool card
- **authors**: List of names/labs
- **license**: Type of license (MIT, GPL, CC-BY, Academic Research License, Commercial, etc.)
- **datePublished**: Format as YYYY-MM-DD
- **dateUpdated**: Format as YYYY-MM-DD
- **tags**: Keywords for search

#### Optional Fields

- **links**: Homepage, GitHub, documentation, paper (DOI)
- **specifications**: Technical specs as bullet points
- **patentStatus**: Patent numbers if applicable
- **contactReference**: Internal reference number
- **commercial**: Commercial availability info
- **image**: Path to image (place in `public/images/`)

### Step 4: Write the Content

Below the second `---`, write your full description using Markdown:

```markdown
---
# ... frontmatter above ...
---

# Overview

Write your main description here. You can use **bold**, *italic*, and [links](https://example.com).

## Features

- Feature 1
- Feature 2
- Feature 3

## Installation

```bash
pip install your-package
```\`\`\`

## Citation

> Author et al. (2024). Title. *Journal*, Volume, pages.
```

### Step 5: Add Image (Optional)

1. Place image in `public/images/`
2. Name it the same as your file: `my-tool-name.jpg` or `.png`
3. Update frontmatter: `image: "/images/my-tool-name.jpg"`

### Step 6: Test Locally

```bash
# Start development server
npm run dev

# Visit http://localhost:3000 and check your tool
```

### Step 7: Build and Deploy

```bash
# Test build
npm run build

# If successful, commit and push
git add content/tools/my-tool-name.md
git add public/images/my-tool-name.jpg  # if you added an image
git commit -m "Add [Tool Name]"
git push

# Auto-deploys to website!
```

## Markdown Formatting Guide

### Headers
```markdown
# Main Header (H1)
## Section Header (H2)
### Subsection (H3)
```

### Text Formatting
```markdown
**Bold text**
*Italic text*
[Link text](https://example.com)
`inline code`
```

### Lists
```markdown
- Bullet point 1
- Bullet point 2

1. Numbered item
2. Numbered item
```

### Code Blocks
````markdown
```python
def example():
    print("Hello")
```\`\`\`
````

### Blockquotes
```markdown
> Citation or important note
```

### Tables
```markdown
| Header 1 | Header 2 |
|----------|----------|
| Cell 1   | Cell 2   |
```

## Editing Existing Tools

1. Find the file in `content/tools/`
2. Make your changes
3. Update `dateUpdated` in frontmatter
4. Test, build, commit, push

## Common Tasks

### Updating a Tool Description
```bash
# Edit the file
nano content/tools/2p-ram.md

# Update the dateUpdated field
dateUpdated: "2024-12-01"

# Test and deploy
npm run build && git add . && git commit -m "Update 2P-RAM description" && git push
```

### Changing Categories
Edit the `category` field in frontmatter to one of the valid options.

### Adding Tags
```yaml
tags:
  - "microscopy"
  - "imaging"
  - "neuroscience"
  - "two-photon"
```

### Adding Links
```yaml
links:
  homepage: "https://www.janelia.org/..."
  github: "https://github.com/janelia/repo"
  documentation: "https://docs.example.com"
  paper: "https://doi.org/10.1234/example"
```

## Tips for Non-Technical Users

### Using GitHub Web Interface

You can edit files directly on GitHub without command line:

1. Go to your repository on GitHub
2. Navigate to `content/tools/`
3. Click the file you want to edit
4. Click the pencil icon (Edit)
5. Make changes
6. Scroll down and click "Commit changes"
7. Website auto-updates in ~2 minutes!

### Adding Images via GitHub

1. Go to `public/images/` folder on GitHub
2. Click "Add file" → "Upload files"
3. Drag and drop your image
4. Commit the upload

### Getting Help

If you're stuck:
- Check `content/tools/2p-ram.md` for a working example
- Look at the template files for guidance
- Contact: innovation@janelia.hhmi.org

## Validation Checklist

Before publishing, verify:

- [ ] Filename is lowercase with hyphens
- [ ] All required frontmatter fields filled in
- [ ] Dates in YYYY-MM-DD format
- [ ] Category is valid (software, data, reagents, lab-tools, organisms, open-source-software)
- [ ] Image file exists in `public/images/` (if specified)
- [ ] Links work (click to test)
- [ ] `npm run build` completes without errors
- [ ] Tool appears correctly on local preview

## File Organization

```
janelia-tools-portal/
├── content/
│   ├── templates/          # Templates (don't edit these directly)
│   │   ├── lab-tool-template.md
│   │   ├── software-template.md
│   │   ├── dataset-template.md
│   │   ├── reagent-template.md
│   │   └── organism-template.md
│   └── tools/             # Your actual tool files
│       ├── 2p-ram.md
│       └── your-new-tool.md
└── public/
    └── images/            # Tool images
        ├── 2p-ram.jpg
        └── your-new-tool.jpg
```

## Troubleshooting

### "Build Failed" Error
- Check your frontmatter syntax (proper indentation, quotes)
- Ensure dates are in YYYY-MM-DD format
- Verify category is one of the valid options

### Tool Not Appearing
- Check filename ends with `.md`
- Verify file is in `content/tools/` (not `templates/`)
- Run `npm run build` locally to check for errors

### Image Not Showing
- Verify image is in `public/images/`
- Check image path in frontmatter starts with `/images/`
- Ensure filename matches exactly (case-sensitive)

### Search Not Finding Tool
- Add more relevant tags to frontmatter
- Include keywords in shortDescription and main content
- Check spelling of search terms

## Best Practices

1. **Be Descriptive**: Write clear, detailed descriptions
2. **Use Keywords**: Add relevant tags for better search
3. **Update Regularly**: Keep dateUpdated current when you make changes
4. **Test Links**: Ensure all links work before publishing
5. **Cite Properly**: Include DOIs for papers, proper attribution
6. **Write for Your Audience**: Assume readers are scientists but may not be experts in your specific area

## Example Workflow

Here's a complete example of adding a new tool:

```bash
# 1. Copy template
cp content/templates/software-template.md content/tools/neuron-tracker.md

# 2. Edit the file (use your favorite editor)
nano content/tools/neuron-tracker.md

# 3. Add image
cp ~/Downloads/neuron-tracker-screenshot.png public/images/neuron-tracker.png

# 4. Test locally
npm run dev
# Visit http://localhost:3000/neuron-tracker

# 5. Build to catch errors
npm run build

# 6. Commit and push
git add content/tools/neuron-tracker.md public/images/neuron-tracker.png
git commit -m "Add Neuron Tracker software tool"
git push

# Done! Website updates automatically.
```

## Questions?

Contact the Janelia Innovations Team:
- Email: innovation@janelia.hhmi.org
- Phone: 571-209-4362
