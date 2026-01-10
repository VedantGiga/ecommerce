# Vercel Deployment Guide

## Prerequisites
1. Create a Vercel account at https://vercel.com
2. Install Vercel CLI: `npm i -g vercel`

## Deployment Steps

### 1. Push to GitHub
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin YOUR_GITHUB_REPO_URL
git push -u origin main
```

### 2. Deploy via Vercel Dashboard
1. Go to https://vercel.com/new
2. Import your GitHub repository
3. Configure project:
   - Framework Preset: Vite
   - Build Command: `npm run vercel-build`
   - Output Directory: `dist`
   - Install Command: `npm install`

### 3. Add Environment Variables
In Vercel Dashboard → Settings → Environment Variables, add:

```
DATABASE_URL=your_postgres_url
ADMIN_EMAIL=admin@mergvel.com
ADMIN_PASSWORD=admin123
RAZORPAY_KEY_ID=your_razorpay_key
RAZORPAY_KEY_SECRET=your_razorpay_secret
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password
NODE_ENV=production
```

### 4. Deploy
Click "Deploy" and wait for deployment to complete.

### 5. Update Frontend API URLs
After deployment, update API URLs in your frontend code to use your Vercel domain:
- Replace `http://localhost:3001` with `https://your-app.vercel.app`

## Alternative: Deploy via CLI
```bash
vercel
# Follow prompts
vercel --prod
```

## Important Notes
- Database must be accessible from Vercel (use hosted PostgreSQL like Supabase, Neon, or Railway)
- All environment variables must be set in Vercel dashboard
- API routes will be available at: `https://your-app.vercel.app/api/*`
- Frontend will be at: `https://your-app.vercel.app`
