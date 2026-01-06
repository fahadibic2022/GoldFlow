# Gold Flow Deployment Guide

This guide covers deploying both the frontend (Next.js) and backend (Express.js) to production.

## ⚠️ Important: Database Migration Required

**SQLite (file-based database) does NOT work in production hosting.** You must migrate to a cloud database.

### Recommended Database Options:

1. **PostgreSQL** (Recommended)
   - **Supabase** (Free tier: 500MB, $0/month)
   - **Neon** (Free tier: 3GB, $0/month)
   - **Railway PostgreSQL** (Included with Railway hosting)
   - **Render PostgreSQL** (Included with Render hosting)

2. **Turso** (SQLite-compatible, if you want to keep SQLite syntax)
   - Free tier: 500MB, $0/month

---

## Option 1: Railway (Recommended - Easiest)

Railway can host both frontend and backend, plus provides PostgreSQL database.

### Step 1: Prepare Database Migration

1. **Create a PostgreSQL database:**
   - Sign up at [railway.app](https://railway.app)
   - Create a new project
   - Click "New" → "Database" → "PostgreSQL"
   - Copy the connection string (DATABASE_URL)

2. **Update Prisma Schema:**
   ```prisma
   // gold-flow-backend/prisma/schema.prisma
   datasource db {
     provider = "postgresql"  // Change from "sqlite"
     url      = env("DATABASE_URL")
   }
   ```

3. **Test locally:**
   ```bash
   cd gold-flow-backend
   # Update .env with PostgreSQL connection string
   npm run db:generate
   npm run db:push
   npm run init-admin
   ```

### Step 2: Deploy Backend

1. **Connect GitHub:**
   - Go to Railway dashboard
   - Click "New Project" → "Deploy from GitHub repo"
   - Select `gold-flow-backend` repository

2. **Configure Backend:**
   - Root Directory: `/` (or leave empty)
   - Build Command: `npm install && npm run build`
   - Start Command: `npm start`
   - Port: Railway auto-detects (usually 3001)

3. **Set Environment Variables:**
   ```
   DATABASE_URL=<your-postgresql-connection-string>
   JWT_SECRET=<generate-a-secure-random-string>
   PORT=3001
   CORS_ORIGIN=https://your-frontend-domain.railway.app
   NODE_ENV=production
   ```

4. **Generate JWT Secret:**
   ```bash
   openssl rand -base64 32
   ```

5. **Run Database Migration:**
   - In Railway, go to your backend service
   - Click "Deployments" → "View Logs"
   - Or use Railway CLI: `railway run npm run db:push`

### Step 3: Deploy Frontend

1. **Connect GitHub:**
   - Create a new service in the same Railway project
   - Select `Gold Flow` (frontend) repository

2. **Configure Frontend:**
   - Root Directory: `/` (or leave empty)
   - Build Command: `npm install && npm run build`
   - Start Command: `npm start`
   - Port: Railway auto-detects (usually 3000)

3. **Set Environment Variables:**
   ```
   NEXT_PUBLIC_API_URL=https://your-backend-url.railway.app/api
   NODE_ENV=production
   ```

4. **Get Backend URL:**
   - After backend deploys, Railway provides a URL like: `https://gold-flow-backend-production.up.railway.app`
   - Use this for `NEXT_PUBLIC_API_URL`

### Step 4: Custom Domain (Optional)

1. Go to each service → "Settings" → "Domains"
2. Add your custom domain
3. Update CORS_ORIGIN in backend to match frontend domain

---

## Option 2: Render (Free Tier Available)

### Step 1: Deploy Backend

1. **Sign up at [render.com](https://render.com)**

2. **Create PostgreSQL Database:**
   - New → PostgreSQL
   - Name: `gold-flow-db`
   - Copy the Internal Database URL

3. **Create Web Service:**
   - New → Web Service
   - Connect GitHub repo: `gold-flow-backend`
   - Settings:
     - **Name:** `gold-flow-backend`
     - **Environment:** Node
     - **Build Command:** `npm install && npm run build`
     - **Start Command:** `npm start`
     - **Plan:** Free (or Starter $7/month)

4. **Environment Variables:**
   ```
   DATABASE_URL=<render-postgres-internal-url>
   JWT_SECRET=<generate-secure-random-string>
   PORT=10000
   CORS_ORIGIN=https://your-frontend.onrender.com
   NODE_ENV=production
   ```

5. **Update Prisma Schema** (same as Railway - change to postgresql)

### Step 2: Deploy Frontend

1. **Create Static Site:**
   - New → Static Site
   - Connect GitHub repo: `Gold Flow` (frontend)
   - Settings:
     - **Name:** `gold-flow-frontend`
     - **Build Command:** `npm install && npm run build`
     - **Publish Directory:** `.next`
     - **Plan:** Free

2. **Environment Variables:**
   ```
   NEXT_PUBLIC_API_URL=https://gold-flow-backend.onrender.com/api
   ```

**Note:** Render free tier services spin down after 15 minutes of inactivity. Consider paid tier for production.

---

## Option 3: Vercel (Frontend) + Railway (Backend)

Best performance for Next.js frontend.

### Step 1: Deploy Backend to Railway

Follow Railway backend deployment steps from Option 1.

### Step 2: Deploy Frontend to Vercel

1. **Sign up at [vercel.com](https://vercel.com)**

2. **Import Project:**
   - Click "Add New" → "Project"
   - Import `Gold Flow` repository from GitHub

3. **Configure:**
   - Framework Preset: Next.js (auto-detected)
   - Root Directory: `./` (or leave empty)
   - Build Command: `npm run build` (auto)
   - Output Directory: `.next` (auto)

4. **Environment Variables:**
   ```
   NEXT_PUBLIC_API_URL=https://your-backend.railway.app/api
   ```

5. **Deploy:**
   - Click "Deploy"
   - Vercel provides a URL like: `https://gold-flow.vercel.app`

6. **Update Backend CORS:**
   - In Railway backend, update `CORS_ORIGIN` to your Vercel URL

---

## Database Migration Steps

### For PostgreSQL:

1. **Update schema.prisma:**
   ```prisma
   datasource db {
     provider = "postgresql"
     url      = env("DATABASE_URL")
   }
   ```

2. **Generate Prisma Client:**
   ```bash
   npm run db:generate
   ```

3. **Push schema to database:**
   ```bash
   npm run db:push
   ```

4. **Create admin user:**
   ```bash
   npm run init-admin
   ```

### For Turso (SQLite-compatible):

1. **Sign up at [turso.tech](https://turso.tech)**

2. **Create database and get URL:**
   ```bash
   turso db create gold-flow
   turso db show gold-flow --url
   ```

3. **Update DATABASE_URL:**
   ```
   DATABASE_URL="libsql://your-turso-url"
   ```

4. **No schema changes needed** (Turso is SQLite-compatible)

5. **Push schema:**
   ```bash
   npm run db:push
   ```

---

## Environment Variables Checklist

### Backend (.env):
```env
DATABASE_URL=<postgresql-or-turso-connection-string>
JWT_SECRET=<secure-random-string-32-chars>
PORT=3001
CORS_ORIGIN=https://your-frontend-domain.com
NODE_ENV=production
```

### Frontend (.env.local or Vercel/Railway env vars):
```env
NEXT_PUBLIC_API_URL=https://your-backend-domain.com/api
```

---

## Post-Deployment Checklist

- [ ] Database migrated from SQLite to PostgreSQL/Turso
- [ ] Backend deployed and accessible
- [ ] Frontend deployed and accessible
- [ ] Environment variables set correctly
- [ ] CORS_ORIGIN matches frontend URL
- [ ] Database migrations run successfully
- [ ] Admin user created
- [ ] Test admin login works
- [ ] Test product creation works
- [ ] Test order placement works
- [ ] Custom domain configured (if needed)
- [ ] SSL/HTTPS enabled (automatic on most platforms)

---

## Troubleshooting

### Backend Issues:

1. **Database connection errors:**
   - Verify DATABASE_URL is correct
   - Check database is accessible from hosting platform
   - Ensure migrations have run

2. **CORS errors:**
   - Verify CORS_ORIGIN matches frontend URL exactly
   - Include protocol (https://)
   - No trailing slash

3. **Build errors:**
   - Check Node.js version (should be 18+)
   - Verify all dependencies in package.json
   - Check build logs in hosting platform

### Frontend Issues:

1. **API connection errors:**
   - Verify NEXT_PUBLIC_API_URL is correct
   - Check backend is running and accessible
   - Test backend URL in browser: `https://your-backend.com/api/products`

2. **Build errors:**
   - Check for TypeScript errors
   - Verify all environment variables are set
   - Check Next.js version compatibility

---

## Cost Comparison

| Platform | Frontend | Backend | Database | Monthly Cost |
|----------|----------|---------|----------|--------------|
| Railway | ✅ | ✅ | ✅ PostgreSQL | ~$5-10/month |
| Render | ✅ Free | ✅ Free* | ✅ PostgreSQL | $0-7/month |
| Vercel + Railway | ✅ Free | ✅ | ✅ PostgreSQL | ~$5/month |
| DigitalOcean | ✅ | ✅ | ✅ PostgreSQL | ~$12/month |

*Render free tier spins down after inactivity

---

## Recommended Setup for Production

**Best Choice: Railway (All-in-one)**
- Easiest setup
- Hosts everything in one place
- PostgreSQL included
- Good performance
- Reasonable pricing

**Alternative: Vercel + Railway**
- Best Next.js performance
- Separate scaling
- Slightly more complex setup

Choose based on your needs:
- **Quick deployment:** Railway
- **Maximum performance:** Vercel + Railway
- **Budget-friendly:** Render (free tier)

