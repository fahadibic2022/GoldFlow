# Migration Guide: Backend Separation

This guide explains the changes made when separating the backend from the frontend.

## What Changed

### Backend
- **Location**: Moved to `../gold-flow-backend` (separate Node.js project)
- **Framework**: Converted from Next.js API Routes to Express.js
- **Authentication**: Replaced NextAuth.js with JWT (jsonwebtoken)
- **Database**: Prisma schema and database moved to backend project

### Frontend
- **API Calls**: All API calls now go through `lib/api.ts` client
- **Authentication**: Uses JWT tokens stored in localStorage (via `lib/auth-context.tsx`)
- **Environment**: Requires `NEXT_PUBLIC_API_URL` to point to backend server
- **Removed**: Next.js API routes (`app/api/` directory can be removed)

## Migration Steps

### 1. Set Up Backend

```bash
cd ../gold-flow-backend
npm install
```

Create `.env` file:
```env
DATABASE_URL="file:./prisma/dev.db"
JWT_SECRET="your-secret-key-change-this-in-production"
PORT=3001
CORS_ORIGIN="http://localhost:3000"
```

Initialize database:
```bash
npm run db:generate
npm run db:push
npm run init-admin
```

Start backend:
```bash
npm run dev
```

### 2. Update Frontend Environment

Create `.env.local` in the frontend root:
```env
NEXT_PUBLIC_API_URL="http://localhost:3001/api"
```

### 3. Remove Old API Routes (Optional)

You can now delete the `app/api/` directory from the frontend project as all API functionality has been moved to the backend.

### 4. Update Dependencies (Optional)

You can remove NextAuth.js from the frontend if not used elsewhere:
```bash
npm uninstall next-auth
```

## API Changes

### Authentication

**Before (NextAuth):**
```typescript
import { getServerSession } from 'next-auth'
const session = await getServerSession(authOptions)
```

**After (JWT):**
```typescript
// Frontend uses authApi.login() which stores JWT in localStorage
// Backend validates JWT token from Authorization header
```

### API Endpoints

All endpoints remain the same, but now they're served by Express.js instead of Next.js API routes:

- `/api/auth/login` - Admin login (returns JWT token)
- `/api/products` - Product CRUD operations
- `/api/orders` - Order management
- `/api/users` - User management
- `/api/admin/*` - Admin-only endpoints

## Testing the Migration

1. Start the backend server (`npm run dev` in backend directory)
2. Start the frontend server (`npm run dev` in frontend directory)
3. Test admin login at `http://localhost:3000/admin/login`
4. Verify products load on the home page
5. Test creating an order

## Troubleshooting

### CORS Errors
- Ensure `CORS_ORIGIN` in backend `.env` matches your frontend URL
- Check that backend is running on the correct port

### Authentication Issues
- Verify JWT token is being stored in localStorage
- Check that `Authorization: Bearer <token>` header is being sent
- Ensure `JWT_SECRET` is set in backend `.env`

### API Connection Errors
- Verify `NEXT_PUBLIC_API_URL` is set correctly in frontend `.env.local`
- Check that backend server is running
- Verify backend is accessible at the configured URL

## Benefits of This Architecture

1. **Independent Deployment**: Frontend and backend can be deployed separately
2. **Scalability**: Backend can be scaled independently
3. **Technology Flexibility**: Can use different technologies for frontend/backend
4. **Better Organization**: Clear separation of concerns
5. **Easier Testing**: Can test API independently

## Next Steps

- Consider using environment-specific API URLs (dev, staging, production)
- Set up proper CORS configuration for production
- Implement rate limiting on the backend
- Add API documentation (Swagger/OpenAPI)
- Set up monitoring and logging

