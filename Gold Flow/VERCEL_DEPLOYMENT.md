# Vercel Deployment Guide

## Required Environment Variables

You **must** set these environment variables in your Vercel project settings:

### 1. Database Configuration

**Important**: SQLite (file-based database) does NOT work on Vercel because Vercel uses a read-only filesystem. You need to use a cloud database.

#### Option A: Turso (Recommended for SQLite compatibility)
1. Sign up at [turso.tech](https://turso.tech)
2. Create a new database
3. Get your database URL
4. Set in Vercel: `DATABASE_URL="libsql://your-database-url"`

#### Option B: PostgreSQL (Supabase, Neon, or Railway)
1. Create a PostgreSQL database
2. Update `prisma/schema.prisma` to use `provider = "postgresql"`
3. Run `npx prisma migrate deploy` to apply migrations
4. Set in Vercel: `DATABASE_URL="postgresql://your-connection-string"`

#### Option C: MySQL (PlanetScale)
1. Create a MySQL database
2. Update `prisma/schema.prisma` to use `provider = "mysql"`
3. Run `npx prisma migrate deploy` to apply migrations
4. Set in Vercel: `DATABASE_URL="mysql://your-connection-string"`

### 2. NextAuth Configuration

Set these in Vercel:

```
NEXTAUTH_URL=https://your-domain.vercel.app
NEXTAUTH_SECRET=your-secret-key-here
```

**Generate a secure secret:**
```bash
openssl rand -base64 32
```

Or use an online generator: https://generate-secret.vercel.app/32

### 3. Setting Environment Variables in Vercel

1. Go to your Vercel project dashboard
2. Click on **Settings** → **Environment Variables**
3. Add each variable:
   - `DATABASE_URL` (your cloud database URL)
   - `NEXTAUTH_URL` (your Vercel deployment URL)
   - `NEXTAUTH_SECRET` (a secure random string)

4. **Important**: After adding variables, you need to **redeploy** your application

### 4. Database Migration

After setting up your database:

1. **For Turso (SQLite-compatible):**
   ```bash
   npx prisma db push
   ```

2. **For PostgreSQL/MySQL:**
   ```bash
   npx prisma migrate deploy
   ```

### 5. Create Admin User

After deployment, you'll need to create an admin user. You can:

1. Use Prisma Studio (if your database allows it)
2. Create an API endpoint to initialize the first admin
3. Use a database client to insert the admin manually

## Troubleshooting

### Error: "Prisma has detected that this project was built on Vercel"
- ✅ Fixed: Added `postinstall` script to `package.json`

### Error: "NEXTAUTH_SECRET is required"
- Make sure `NEXTAUTH_SECRET` is set in Vercel environment variables
- Redeploy after adding the variable

### Error: "DATABASE_URL is required"
- Make sure `DATABASE_URL` is set in Vercel environment variables
- Use a cloud database (not SQLite file)
- Redeploy after adding the variable

### Error: "Server error" on login page
- Check Vercel function logs
- Verify all environment variables are set
- Ensure database is accessible from Vercel
- Check that Prisma Client is generated (should happen automatically via `postinstall`)

## Quick Setup Checklist

- [ ] Set up cloud database (Turso, Supabase, etc.)
- [ ] Add `DATABASE_URL` to Vercel environment variables
- [ ] Add `NEXTAUTH_URL` to Vercel environment variables (your Vercel domain)
- [ ] Add `NEXTAUTH_SECRET` to Vercel environment variables (generate secure secret)
- [ ] Run database migrations
- [ ] Create first admin user
- [ ] Redeploy application

