# Full-Stack Dashboard Application

A complete role-based authentication system with user management and CRUD operations.

## Project Structure

```
DashBoard/
├── backend/          Express.js with MongoDB
│   ├── src/
│   │   ├── models/       User, Item, TokenBlacklist models
│   │   ├── controllers/  Auth and Item controllers
│   │   ├── routes/       API routes
│   │   ├── middleware/   JWT authentication
│   │   └── validation/   Zod schemas
│   └── test/         Jest tests
│
└── frontend/        Next.js TypeScript
    ├── pages/           App pages (signup, login, dashboard)
    ├── components/      Reusable components
    ├── store/          Zustand state management
    └── lib/            API client and schemas
```

## Features

### Authentication
- User signup with role selection (User/Admin)
- Login with JWT token
- Protected routes
- Logout with token blacklist
- Password hashing with bcrypt

### Authorization
- Role-based access control
- Users can only see their own items
- Admins can see all items

### CRUD Operations
- Create, read, update, delete items
- Search functionality
- Pagination
- Form validation with Zod

### Tech Stack

**Backend:**
- Node.js + Express
- MongoDB + Mongoose
- JWT authentication
- bcrypt for password hashing
- Zod for validation
- Jest + Supertest for testing

**Frontend:**
- Next.js 13 with TypeScript
- Tailwind CSS
- Zustand for state management
- React Hook Form
- Zod validation
- Axios

## Quick Start

### 1. Backend Setup

```bash
cd backend
npm install
cp .env.example .env
```

Edit `.env` and add your MongoDB URI:
```
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_strong_secret_key
PORT=4000
```

Start the backend:
```bash
npm run dev
```

The API will run on `http://localhost:4000`

### 2. Frontend Setup

```bash
cd frontend
npm install
cp .env.local.example .env.local
```

Edit `.env.local` if needed:
```
NEXT_PUBLIC_API_URL=http://localhost:4000
```

Start the frontend:
```bash
npm run dev
```

The app will run on `http://localhost:3000`

## API Endpoints

### Auth
- `POST /auth/signup` - Register new user
- `POST /auth/login` - Login user
- `GET /auth/me` - Get current user (protected)
- `POST /auth/logout` - Logout user (protected)

### Items
- `POST /items` - Create item (protected)
- `GET /items?q=search&page=1&limit=10` - List items (protected)
- `GET /items/:id` - Get single item (protected)
- `PUT /items/:id` - Update item (protected)
- `DELETE /items/:id` - Delete item (protected)

## Testing

Backend tests:
```bash
cd backend
npm test
```

## Deployment

### Backend
Deploy to Render, Railway, or Vercel:
- Set environment variables (MONGO_URI, JWT_SECRET)
- Deploy from GitHub repository
- Use the `/backend` directory as the root

### Frontend
Deploy to Vercel or Netlify:
- Set NEXT_PUBLIC_API_URL to your backend URL
- Deploy from GitHub repository
- Use the `/frontend` directory as the root


## Security Features

- Password hashing with bcrypt
- JWT token authentication
- Token blacklist for logout
- Protected routes
- Input validation with Zod
- Role-based access control

## Development Notes

- localStorage for token storage
- Zustand for simple state management
- Simple and clean architecture
- Form validation on both frontend and backend
