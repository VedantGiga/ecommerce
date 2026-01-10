# Vercel Deployment Guide

## 🚀 Frontend Deployment (Vercel)

### Step 1: Prepare Repository
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/yourusername/ecommerce.git
git push -u origin main
```

### Step 2: Deploy to Vercel
1. Go to [vercel.com](https://vercel.com)
2. Sign up/Login with GitHub
3. Click **"New Project"**
4. Import your GitHub repository
5. Configure:
   - **Framework Preset**: Vite
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
   - **Install Command**: `npm install`

### Step 3: Environment Variables
In Vercel Dashboard → Project Settings → Environment Variables, add:
```
VITE_API_URL=https://your-backend-url.com
```

## 🖥️ Backend Deployment Options

### Option 1: Railway (Recommended)
1. Go to [railway.app](https://railway.app)
2. Connect GitHub repository
3. Deploy from `/server` folder
4. Add environment variables from `.env.example`

### Option 2: Render
1. Go to [render.com](https://render.com)
2. Create new Web Service
3. Connect repository
4. Build Command: `npm install`
5. Start Command: `npm run server`

### Option 3: Heroku
1. Install Heroku CLI
2. Create Heroku app
3. Add environment variables
4. Deploy with Git

## 📝 Environment Variables Setup

### Frontend (.env)
```env
VITE_API_URL=https://your-backend-url.com
```

### Backend (All from .env.example)
- DATABASE_URL
- ADMIN_EMAIL
- ADMIN_PASSWORD
- RAZORPAY_KEY_ID
- RAZORPAY_KEY_SECRET
- EMAIL_HOST
- EMAIL_PORT
- EMAIL_USER
- EMAIL_PASS

## 🔧 Update API URLs
After backend deployment, update all API calls in frontend:
- Replace `http://localhost:3001` with your backend URL
- Use environment variable: `process.env.VITE_API_URL`

## ✅ Deployment Checklist
- [ ] Repository pushed to GitHub
- [ ] Frontend deployed to Vercel
- [ ] Backend deployed (Railway/Render/Heroku)
- [ ] Environment variables configured
- [ ] API URLs updated
- [ ] Database connected
- [ ] Email configuration tested
- [ ] Payment gateway tested

## 🌐 Final URLs
- **Frontend**: https://your-app.vercel.app
- **Backend**: https://your-backend-url.com
- **Admin Panel**: https://your-app.vercel.app/admin