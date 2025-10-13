# 🚀 GitHub Pages Deployment Guide

This guide will help you deploy the MarLn University LMS to GitHub Pages.

## 📋 Prerequisites

1. **GitHub Account**: You need a GitHub account
2. **Git Repository**: The project should be in a GitHub repository
3. **Node.js**: Version 18 or higher installed locally
4. **Git**: Installed and configured

## 🔧 Setup Instructions

### 1. Repository Setup

1. **Create a GitHub repository** (if not already created):
   ```bash
   # Initialize git if not already done
   git init
   
   # Add remote origin (replace with your repository URL)
   git remote add origin https://github.com/YOUR_USERNAME/LMS-UNI-2-api-inti.git
   ```

2. **Push your code to GitHub**:
   ```bash
   git add .
   git commit -m "Initial commit"
   git push -u origin main
   ```

### 2. Enable GitHub Pages

1. Go to your repository on GitHub
2. Click on **Settings** tab
3. Scroll down to **Pages** section
4. Under **Source**, select **GitHub Actions**
5. Save the settings

### 3. Manual Deployment (Option 1)

If you want to deploy manually:

```bash
# Navigate to the project directory
cd marln-university-site

# Install dependencies
npm install

# Build for production
npm run build:github

# Deploy to GitHub Pages
npm run deploy:github
```

### 4. Automatic Deployment (Option 2) - Recommended

The GitHub Actions workflow will automatically deploy when you push to the main branch:

1. **Push your changes**:
   ```bash
   git add .
   git commit -m "Deploy to GitHub Pages"
   git push origin main
   ```

2. **Check the Actions tab** in your GitHub repository to see the deployment progress

## 🌐 Access Your Deployed Application

Once deployed, your application will be available at:
```
https://YOUR_USERNAME.github.io/LMS-UNI-2-api-inti/
```

## 🔧 Configuration

### Environment Variables

The application uses the following environment variables for production:

- **VITE_API_BASE_URL**: API base URL (default: https://api.marln.com)
- **VITE_ENABLE_API_MODE**: Enable API mode (default: true)
- **VITE_ENABLE_OFFLINE_MODE**: Enable offline mode (default: true)
- **VITE_ENABLE_ARABIC_SUPPORT**: Enable Arabic support (default: true)

### Custom Domain (Optional)

To use a custom domain:

1. Add a `CNAME` file to the `public` folder with your domain
2. Update the GitHub Actions workflow to include your domain
3. Configure DNS settings for your domain

## 🐛 Troubleshooting

### Common Issues

1. **404 Error on Refresh**:
   - This is normal for Single Page Applications
   - The application handles routing client-side
   - Users should use the navigation within the app

2. **Assets Not Loading**:
   - Check that the `base` path in `vite.config.js` matches your repository name
   - Ensure all assets are in the `dist` folder after build

3. **API Calls Failing**:
   - The application is configured to work in demo mode
   - API calls will fallback to static data
   - This is expected behavior for the demo

### Build Issues

If the build fails:

```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install

# Try building again
npm run build:github
```

### Deployment Issues

If deployment fails:

1. **Check GitHub Actions logs** in the Actions tab
2. **Verify repository permissions** for GitHub Pages
3. **Ensure the workflow file** is in `.github/workflows/`

## 📊 Monitoring

### GitHub Pages Analytics

1. Go to repository **Settings** → **Pages**
2. Enable **GitHub Pages analytics** if available
3. Monitor deployment status in the **Actions** tab

### Application Monitoring

The application includes:
- **Console logging** for debugging
- **Error reporting** (configurable)
- **Performance monitoring** built-in

## 🔄 Updating the Deployment

To update your deployed application:

1. **Make your changes** to the code
2. **Commit and push** to the main branch:
   ```bash
   git add .
   git commit -m "Update application"
   git push origin main
   ```
3. **GitHub Actions will automatically** rebuild and redeploy

## 🚀 Advanced Configuration

### Custom Build Process

If you need custom build steps, modify the GitHub Actions workflow:

```yaml
- name: Custom Build Step
  run: |
    cd marln-university-site
    # Add your custom build commands here
    npm run build:github
```

### Environment-Specific Configuration

Create different configurations for different environments:

1. **Development**: Uses local API endpoints
2. **Production**: Uses production API endpoints
3. **Demo**: Uses static data fallback

## 📱 Mobile Optimization

The application is optimized for mobile devices:
- **Responsive design** with Tailwind CSS
- **Touch-friendly** interface
- **Progressive Web App** features
- **Offline support** for core functionality

## 🔒 Security Considerations

For production deployment:
- **HTTPS is enforced** by GitHub Pages
- **Environment variables** are not exposed to the client
- **API keys** should be configured server-side
- **CORS** is handled by the backend APIs

## 📞 Support

If you encounter issues:

1. **Check the GitHub Actions logs**
2. **Verify your repository settings**
3. **Ensure all dependencies are installed**
4. **Check the browser console** for client-side errors

## 🎯 Next Steps

After successful deployment:

1. **Test all functionality** in the deployed environment
2. **Configure custom domain** if needed
3. **Set up monitoring** and analytics
4. **Plan for scaling** if needed

---

**Happy Deploying! 🚀**

Your MarLn University LMS should now be live on GitHub Pages!
