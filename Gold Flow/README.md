# Gold Flow - Hardware & Electrical Ecommerce Store

A modern, full-stack Next.js ecommerce application for hardware and electrical supplies with admin and user modules.

## Features

### User Side
- 🛍️ **Browse Products** - View all products without login
- 🛒 **Shopping Cart** - Add products to cart
- 📦 **Place Orders** - Order without registration (guest checkout)
- 👤 **Optional Registration** - Users can register for order tracking
- 📱 **Responsive Design** - Works on all devices

### Admin Side
- 🔐 **Secure Login** - Admin authentication required
- 👥 **Admin Management** - Create and manage admin users
- 📊 **Dashboard** - View sales statistics and analytics
- 📦 **Product Management** - Add, edit, delete products
- 📈 **Stock Management** - Track and manage inventory
- 🛒 **Order Management** - View and update order status
- 👥 **Customer Management** - View customer information and orders

## Tech Stack

- **Frontend**: Next.js 14, React, TypeScript, Tailwind CSS
- **Backend**: Express.js API (separate project - see `../gold-flow-backend`)
- **Database**: SQLite (Prisma ORM)
- **Authentication**: JWT (JSON Web Tokens)
- **Icons**: Lucide React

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
Create a `.env.local` file in the root directory:
```env
NEXT_PUBLIC_API_URL="http://localhost:3001/api"
```

**Note**: The backend API is now a separate project. Make sure the backend server is running (see `../gold-flow-backend/README.md`).

3. **Set up and run the backend:**
The backend is now a separate project. Navigate to the backend directory and follow its setup instructions:
```bash
cd ../gold-flow-backend
npm install
# Create .env file (see backend README)
npm run db:generate
npm run db:push
npm run init-admin
npm run dev
```

4. **Run the frontend development server:**
```bash
# Back in the frontend directory
npm run dev
```

6. **Open the application:**
- User side: [http://localhost:3000](http://localhost:3000)
- Admin login: [http://localhost:3000/admin/login](http://localhost:3000/admin/login)

## Default Admin Credentials

After running `npm run init-admin`, you can login with:
- Email: `admin@goldflow.com`
- Password: `admin123`

**⚠️ Change these credentials in production!**

## Project Structure

```
├── app/
│   ├── admin/              # Admin portal pages
│   │   ├── login/         # Admin login
│   │   ├── dashboard/     # Admin dashboard
│   │   ├── products/      # Product management
│   │   ├── orders/        # Order management
│   │   ├── customers/     # Customer management
│   │   └── admins/        # Admin management
│   └── ...                # Public pages
├── components/            # React components
├── lib/                  # Utility functions (API client)
└── ...
```

**Note**: API routes have been moved to a separate backend project (`../gold-flow-backend`).

## API Endpoints

All API endpoints are now handled by the separate backend server. See `../gold-flow-backend/README.md` for the complete API documentation.

The frontend communicates with the backend via the API client in `lib/api.ts`, which uses the `NEXT_PUBLIC_API_URL` environment variable.

## Development

The database is managed by the backend project. See `../gold-flow-backend/README.md` for database commands.

## Production Deployment

### Frontend
1. Update `.env.local` with production backend URL:
   ```env
   NEXT_PUBLIC_API_URL="https://your-backend-api.com/api"
   ```
2. Build and deploy the Next.js application

### Backend
See `../gold-flow-backend/README.md` for backend deployment instructions.

## Architecture

This project has been split into two separate projects:
- **Frontend** (this project): Next.js application for the user interface
- **Backend** (`../gold-flow-backend`): Express.js API server

This separation allows for:
- Independent deployment and scaling
- Better separation of concerns
- Easier maintenance and development
- Flexible hosting options

## Security Notes

- Admin routes are protected by JWT authentication
- Passwords are hashed using bcrypt
- API routes validate admin authentication
- Guest orders are allowed (no login required)
- User registration is optional

## License

This template is ready for customization. Add your product data and start selling!
