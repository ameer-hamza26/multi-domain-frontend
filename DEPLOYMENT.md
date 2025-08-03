# Multi-Domain Frontend Deployment Guide

This guide explains how to deploy the multi-domain frontend solution to multiple domains while maintaining different designs.

## 🚀 Quick Start

### 1. Build the Application

```bash
npm run build
```

This creates a `dist` folder with the production build.

### 2. Deploy to Multiple Domains

The same build can be deployed to multiple domains. The application will automatically detect the domain and apply the appropriate theme.

## 🌐 Deployment Options

### Option 1: Static Hosting (Recommended)

#### Netlify
1. Connect your repository to Netlify
2. Set build command: `npm run build`
3. Set publish directory: `dist`
4. Deploy to multiple domains:
   - Add custom domains in Netlify dashboard
   - Point your domains to the same Netlify site

#### Vercel
1. Connect your repository to Vercel
2. Vercel automatically detects the build settings
3. Add custom domains in Vercel dashboard
4. All domains will serve the same build with different themes

#### AWS S3 + CloudFront
1. Upload the `dist` folder to S3
2. Create a CloudFront distribution
3. Add multiple domain aliases to the distribution
4. Configure DNS to point domains to CloudFront

### Option 2: CDN Deployment

#### CloudFlare
1. Upload the `dist` folder to CloudFlare Pages
2. Add custom domains
3. All domains serve the same content with different themes

## 🔧 Domain Configuration

### Update Domain Names

Edit `src/utils/domainDetector.js` to match your actual domains:

```javascript
export const DOMAINS = {
  DOMAIN_1: 'your-actual-domain1.com',
  DOMAIN_2: 'your-actual-domain2.com',
  DOMAIN_3: 'your-actual-domain3.com',
  LOCALHOST: 'localhost'
};
```

### Environment Variables (Optional)

Create `.env` files for domain-specific configurations:

```bash
# .env.production
VITE_API_URL=https://your-backend.com
VITE_ANALYTICS_ID=your-analytics-id
```

## 📋 Deployment Checklist

### Before Deployment
- [ ] Update domain names in `domainDetector.js`
- [ ] Remove `ThemeSwitcher` component from production
- [ ] Test all themes locally
- [ ] Build the application: `npm run build`

### After Deployment
- [ ] Test each domain to ensure correct theme is applied
- [ ] Verify all functionality works across domains
- [ ] Check responsive design on mobile devices
- [ ] Test performance and loading times

## 🎯 How It Works in Production

1. **Single Build**: One React application is built
2. **Multiple Domains**: Same build deployed to different domains
3. **Domain Detection**: JavaScript detects `window.location.hostname`
4. **Theme Application**: Appropriate theme is applied based on domain
5. **Consistent Content**: Same functionality across all domains

## 🔍 Testing Different Themes

### Development
- Use the theme switcher in the top-right corner
- Switch between Modern, Classic, and Minimal themes

### Production
- Visit different domains to see different themes
- Each domain will automatically show its assigned theme

## 🚨 Important Notes

### Remove Development Tools
Before production deployment, remove or conditionally render the `ThemeSwitcher`:

```javascript
// In App.jsx
{process.env.NODE_ENV === 'development' && <ThemeSwitcher />}
```

### SEO Considerations
- Each domain can have its own SEO optimization
- Meta tags and titles can be domain-specific
- Consider using different robots.txt files per domain

### Performance Optimization
- Enable gzip compression
- Set proper cache headers
- Use CDN for global distribution
- Optimize images and assets

## 🛠️ Troubleshooting

### Theme Not Loading
- Check domain names in `domainDetector.js`
- Verify DNS is pointing to the correct server
- Check browser console for errors

### Build Errors
- Ensure all dependencies are installed
- Check for syntax errors in components
- Verify all import paths are correct

### Performance Issues
- Enable code splitting if needed
- Optimize bundle size
- Use lazy loading for components

## 📞 Support

If you encounter issues during deployment:
1. Check the browser console for errors
2. Verify domain configuration
3. Test locally with different domains
4. Review the README.md for detailed documentation

---

**Remember**: This solution uses client-side rendering, so the initial page load will be the same for all domains, but the theme will be applied immediately after the JavaScript loads. 