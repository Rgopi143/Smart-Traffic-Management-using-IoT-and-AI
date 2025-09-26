# Smart Traffic Management Dashboard - Deployment Guide

## Deploying to Render

This guide will help you deploy the Smart Traffic Management Dashboard to Render.

### Prerequisites

1. A Render account (sign up at [render.com](https://render.com))
2. Your project code in a Git repository (GitHub, GitLab, or Bitbucket)

### Deployment Steps

#### Option 1: Using render.yaml (Recommended)

1. **Connect your repository to Render:**
   - Log in to your Render dashboard
   - Click "New +" and select "Static Site"
   - Connect your Git repository
   - Render will automatically detect the `render.yaml` file

2. **Configure the service:**
   - **Name**: `smart-traffic-dashboard` (or your preferred name)
   - **Build Command**: `npm install && npm run build`
   - **Publish Directory**: `dist`
   - **Node Version**: 18 or higher

3. **Deploy:**
   - Click "Create Static Site"
   - Render will automatically build and deploy your application

#### Option 2: Manual Configuration

If you prefer manual configuration:

1. **Create a new Static Site:**
   - Name: `smart-traffic-dashboard`
   - Environment: `Static Site`
   - Build Command: `npm install && npm run build`
   - Publish Directory: `dist`

2. **Environment Variables (if needed):**
   - Add any environment variables from `env.example`
   - Use the `VITE_` prefix for client-side variables

### Environment Variables

Copy `env.example` to `.env.local` for local development. For production deployment on Render, add environment variables through the Render dashboard:

- `VITE_APP_TITLE`: Application title
- `VITE_APP_VERSION`: Application version
- `VITE_API_BASE_URL`: Backend API URL (if applicable)
- `VITE_MAP_API_KEY`: Map service API key (if using external maps)

### Build Configuration

The project is configured with:

- **Vite** for fast builds and development
- **TypeScript** for type safety
- **Tailwind CSS** for styling
- **React 18** with modern features
- **Lucide React** for icons

### Performance Optimizations

The build includes several optimizations:

- Code splitting for vendor libraries and icons
- Terser minification for smaller bundle sizes
- Static asset optimization
- Proper caching headers via `render.yaml`

### Custom Domain (Optional)

1. In your Render dashboard, go to your static site
2. Click "Settings" → "Custom Domains"
3. Add your domain and follow the DNS configuration instructions

### Monitoring and Logs

- View build logs in the Render dashboard
- Monitor deployment status and performance
- Set up alerts for failed deployments

### Troubleshooting

**Common Issues:**

1. **Build fails**: Check Node.js version (use 18+)
2. **Assets not loading**: Verify `dist` is set as publish directory
3. **Environment variables not working**: Ensure they start with `VITE_`

**Useful Commands:**

```bash
# Local development
npm run dev

# Build for production
npm run build

# Preview production build locally
npm run preview

# Lint code
npm run lint
```

### Security Considerations

The deployment includes security headers:
- X-Frame-Options: DENY
- X-Content-Type-Options: nosniff
- Referrer-Policy: strict-origin-when-cross-origin

### Support

For issues with:
- **Render deployment**: Check Render documentation or support
- **Application code**: Review the project's component files in `src/components/`
- **Build configuration**: Check `vite.config.ts` and `package.json`

---

**Happy Deploying! 🚀**






