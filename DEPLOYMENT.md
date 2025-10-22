# Deployment Guide

This guide will help you deploy the REST Countries app to Vercel or Netlify.

## Option 1: Deploy to Vercel (Recommended)

Vercel is the easiest and fastest way to deploy Vite applications.

### Method A: Using Vercel CLI

1. Install Vercel CLI globally:

```bash
npm i -g vercel
```

2. Navigate to your project directory:

```bash
cd countries-app
```

3. Run the deploy command:

```bash
vercel
```

4. Follow the prompts:
   - Set up and deploy? **Y**
   - Which scope? Select your account
   - Link to existing project? **N**
   - What's your project's name? **countries-app** (or your preferred name)
   - In which directory is your code located? **.**
   - Want to override the settings? **N**

5. Your app will be deployed! Vercel will provide you with a URL.

### Method B: Using Vercel Dashboard (GitHub Integration)

1. Push your code to GitHub:

```bash
# Create a new repository on GitHub first
git remote add origin <your-github-repo-url>
git branch -M main
git push -u origin main
```

2. Go to [vercel.com](https://vercel.com) and sign in
3. Click "New Project"
4. Import your GitHub repository
5. Vercel will auto-detect Vite settings:
   - Framework Preset: Vite
   - Build Command: `npm run build`
   - Output Directory: `dist`
6. Click "Deploy"

## Option 2: Deploy to Netlify

### Method A: Using Netlify CLI

1. Install Netlify CLI globally:

```bash
npm i -g netlify-cli
```

2. Build your project:

```bash
npm run build
```

3. Deploy:

```bash
netlify deploy
```

4. For production deployment:

```bash
netlify deploy --prod
```

### Method B: Using Netlify Dashboard (Drag and Drop)

1. Build your project:

```bash
npm run build
```

2. Go to [app.netlify.com](https://app.netlify.com) and sign in
3. Drag and drop the `dist` folder to the deploy area
4. Your site will be deployed!

### Method C: Using Netlify Dashboard (GitHub Integration)

1. Push your code to GitHub:

```bash
git remote add origin <your-github-repo-url>
git branch -M main
git push -u origin main
```

2. Go to [app.netlify.com](https://app.netlify.com) and sign in
3. Click "New site from Git"
4. Choose GitHub and select your repository
5. Configure build settings:
   - Build command: `npm run build`
   - Publish directory: `dist`
6. Click "Deploy site"

## Environment Variables

This project doesn't require any environment variables as it uses the public REST Countries API.

## Custom Domain (Optional)

### Vercel

1. Go to your project settings in Vercel
2. Navigate to "Domains"
3. Add your custom domain
4. Follow the DNS configuration instructions

### Netlify

1. Go to "Domain settings" in your site dashboard
2. Click "Add custom domain"
3. Follow the DNS configuration instructions

## Post-Deployment

After deploying, don't forget to:

1. Update the README.md with your live demo link
2. Test all features on the deployed version
3. Share the link in your assessment response email

## Troubleshooting

### Build Fails

- Make sure all dependencies are installed: `npm install`
- Try building locally first: `npm run build`
- Check for TypeScript errors: `npm run build`

### 404 on Page Refresh

If you get a 404 error when refreshing on a route other than home:

**For Vercel:** Create a `vercel.json` file:

```json
{
  "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
}
```

**For Netlify:** Create a `_redirects` file in the `public` folder:

```
/*    /index.html   200
```

### Slow Initial Load

The REST Countries API might be slow on the first request. This is normal for the free API.

## Monitoring

Both Vercel and Netlify provide:
- Analytics
- Performance monitoring
- Error tracking
- Deployment logs

Access these from your project dashboard.

## Continuous Deployment

When using GitHub integration, both platforms automatically deploy when you push to your main branch.

To disable auto-deployments:
- **Vercel**: Go to Settings → Git → Disable
- **Netlify**: Go to Site settings → Build & deploy → Stop builds

## Support

- Vercel Docs: https://vercel.com/docs
- Netlify Docs: https://docs.netlify.com/
