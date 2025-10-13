# 🚀 GitHub + Netlify Deployment Steps

## Step 1: Create GitHub Repository

1. Go to [github.com](https://github.com) and sign in
2. Click "New repository" (green button)
3. Repository name: `lms-university-demo`
4. Description: `LMS University Demo with Netlify deployment`
5. Make it **Public** (for easier Netlify integration)
6. **Don't initialize** with README (we already have files)
7. Click "Create repository"

## Step 2: Add Remote and Push to GitHub

After creating the repository, run these commands in your terminal:

```bash
# Add the GitHub remote (replace YOUR_USERNAME with your GitHub username)
git remote add origin https://github.com/YOUR_USERNAME/lms-university-demo.git

# Push the netlify-demo branch to GitHub
git push -u origin netlify-demo
```

## Step 3: Set up Netlify Deployment

1. Go to [netlify.com](https://netlify.com) and sign in
2. Click "Add new site" → "Import an existing project"
3. Choose "GitHub" as your Git provider
4. Select your `lms-university-demo` repository
5. Configure build settings:
   - **Branch to deploy:** `netlify-demo`
   - **Build command:** `cd marln-university-site && npm run build`
   - **Publish directory:** `marln-university-site/dist`
6. Click "Deploy site"

## Step 4: Environment Variables (Optional)

If you want to use real APIs instead of demo mode, add these environment variables in Netlify:

- `VITE_OPENAI_API_KEY` - Your OpenAI API key
- `VITE_GEMINI_API_KEY` - Your Gemini API key  
- `VITE_DEEPSEEK_API_KEY` - Your DeepSeek API key

## Step 5: Test Your Deployment

Once deployed, test with these demo credentials:

| Role | Email | Password | Tenant ID |
|------|-------|----------|-----------|
| **Admin** | admin@uni.com | admin123 | marln (pre-filled) |
| **Instructor** | instructor@uni.com | instructor123 | marln (pre-filled) |
| **Student** | student@uni.com | student123 | marln (pre-filled) |

## Benefits of GitHub + Netlify Setup

✅ **Automatic deployments** when you push to netlify-demo branch
✅ **Version control** for your LMS project
✅ **Easy collaboration** with team members
✅ **Rollback capability** if needed
✅ **Custom domain** support
✅ **SSL certificate** automatically provided

Your LMS University demo will be live and automatically update when you push changes! 🎉
