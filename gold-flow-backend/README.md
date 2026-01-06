# Gold Flow Backend API

Backend API server for the Gold Flow ecommerce platform.

## Features

- RESTful API with Express.js
- JWT-based authentication
- Prisma ORM with SQLite database
- Admin and user management
- Product and order management
- CORS enabled for frontend communication

## Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Language**: TypeScript
- **Database**: SQLite (Prisma ORM)
- **Authentication**: JWT (jsonwebtoken)
- **Password Hashing**: bcryptjs

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. **Install dependencies:**
```bash
npm install
```

2. **Set up environment variables:**
Create a `.env` file in the root directory:
```env
DATABASE_URL="file:./prisma/dev.db"
JWT_SECRET="your-secret-key-change-this-in-production"
PORT=3001
CORS_ORIGIN="http://localhost:3000"
```

3. **Set up the database:**
```bash
# Generate Prisma Client
npm run db:generate

# Push schema to database
npm run db:push
```

4. **Create the first admin user:**
```bash
npm run init-admin
# Or with custom credentials:
npm run init-admin admin@example.com password123 "Admin Name"
```

5. **Run the development server:**
```bash
npm run dev
```

The server will start on `http://localhost:3001`

## API Endpoints

### Authentication
- `POST /api/auth/login` - Admin login

### Products
- `GET /api/products` - Get all products (public)
- `GET /api/products/:id` - Get single product (public)
- `POST /api/products` - Create product (admin only)
- `PUT /api/products/:id` - Update product (admin only)
- `DELETE /api/products/:id` - Delete product (admin only)

### Orders
- `POST /api/orders` - Create order (public, no login required)
- `GET /api/orders` - Get orders (admin or user's own)
- `GET /api/orders/:id` - Get single order
- `PUT /api/orders/:id` - Update order status (admin only)

### Users
- `POST /api/users` - Register/update user (public)
- `GET /api/users` - Get all users (admin only)

### Admin
- `POST /api/admin/create-admin` - Create new admin (admin only)
- `GET /api/admin/stats` - Get dashboard statistics (admin only)
- `GET /api/admin/admins` - Get all admins (admin only)
- `GET /api/admin/products` - Get all products including inactive (admin only)

## Authentication

The API uses JWT (JSON Web Tokens) for authentication. Include the token in the Authorization header:

```
Authorization: Bearer <token>
```

## Development

### Database Commands
```bash
# Generate Prisma Client
npm run db:generate

# Push schema changes
npm run db:push

# Open Prisma Studio (database GUI)
npm run db:studio

# Run migrations
npm run db:migrate
```

### Build for Production
```bash
npm run build
npm start
```

## Production Deployment

1. Update `.env` with production values
2. Change `JWT_SECRET` to a secure random string
3. Update `DATABASE_URL` for production database
4. Update `CORS_ORIGIN` to your frontend URL
5. Run database migrations
6. Create admin user
7. Build and deploy

## Security Notes

- Admin routes are protected by JWT authentication middleware
- Passwords are hashed using bcrypt
- API routes validate admin authentication
- Guest orders are allowed (no login required)
- User registration is optional
