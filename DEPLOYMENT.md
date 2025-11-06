# Deployment Guide

## Quick Start - Deploying to Netlify

### Step 1: Push to GitHub

If you haven't already, create a GitHub repository and push your code:

```bash
# Create a new repository on GitHub first, then:
git remote add origin https://github.com/YOUR_USERNAME/janelia-tools-portal.git
git branch -M main
git push -u origin main
```

### Step 2: Connect to Netlify

1. Go to [app.netlify.com](https://app.netlify.com)
2. Click "Add new site" → "Import an existing project"
3. Choose "GitHub" and authorize Netlify
4. Select your `janelia-tools-portal` repository

### Step 3: Configure Build Settings

Netlify should auto-detect the settings from `netlify.toml`, but verify:

- **Build command**: `npm run build`
- **Publish directory**: `out`
- **Branch to deploy**: `main`

### Step 4: Add Environment Variables (Optional)

If you want to enable Google Analytics:

1. In Netlify site settings, go to "Environment variables"
2. Click "Add a variable"
3. Add:
   - **Key**: `NEXT_PUBLIC_GA_MEASUREMENT_ID`
   - **Value**: Your GA4 Measurement ID (e.g., `G-XXXXXXXXXX`)

### Step 5: Deploy

Click "Deploy site" and wait for the build to complete (usually 1-2 minutes).

Your site will be live at a random Netlify URL like: `https://random-name-123456.netlify.app`

### Step 6: Custom Domain (Optional)

1. In Netlify dashboard, go to "Domain management"
2. Click "Add custom domain"
3. Enter your domain (e.g., `tools.janelia.org`)
4. Follow DNS configuration instructions
5. Netlify will automatically provision SSL certificate

### Step 7: Update URLs

After deployment, update the base URL in these files:

1. **app/sitemap.ts** (line 7):
```typescript
const baseUrl = 'https://your-actual-domain.com';
```

2. **app/robots.ts** (line 8):
```typescript
sitemap: 'https://your-actual-domain.com/sitemap.xml',
```

Commit and push these changes - Netlify will auto-deploy.

## Continuous Deployment

Once connected, every push to the `main` branch will automatically trigger a new deployment.

To disable auto-deploy:
1. Go to Site settings → Build & deploy
2. Under "Continuous Deployment", click "Stop auto publishing"

## Deploy Previews

Netlify automatically creates deploy previews for pull requests, allowing you to test changes before merging to main.

## Rollback

If something goes wrong:
1. Go to "Deploys" in your Netlify dashboard
2. Find a previous successful deploy
3. Click the "Publish deploy" button

## Build Logs

If deployment fails:
1. Check the build logs in Netlify dashboard
2. Common issues:
   - Missing dependencies: Run `npm install` locally first
   - Type errors: Run `npm run build` locally to catch errors
   - Environment variables: Verify they're set correctly in Netlify

## Performance Tips

- Enable Netlify CDN (enabled by default)
- Use Netlify Image CDN for images (upgrade plan)
- Enable asset optimization in deploy settings
- Monitor Core Web Vitals in Netlify Analytics

## Support

For Netlify support: [docs.netlify.com](https://docs.netlify.com)

For project issues: Contact Janelia Innovations team
