# Backend

Express API with MongoDB, JWT authentication, and role-based access control.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Create `.env` file from `.env.example`:
```bash
cp .env.example .env
```

3. Update `.env` with your MongoDB connection string and JWT secret:
```
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_strong_secret_key
PORT=4000
```

## Run

Development mode with auto-reload:
```bash
npm run dev
```

Production mode:
```bash
npm start
```

## Test

Make sure MONGO_URI is set in `.env`, then:
```bash
npm test
```

## Endpoints

### Auth
- `POST /auth/signup` - Register new user with role selection
- `POST /auth/login` - Login and receive JWT
- `GET /auth/me` - Get current user info (requires auth)
- `POST /auth/logout` - Logout and blacklist token (requires auth)

### Items
All item endpoints require authentication.

- `POST /items` - Create item
- `GET /items?q=search&page=1&limit=10` - List items with search and pagination
- `GET /items/:id` - Get single item
- `PUT /items/:id` - Update item
- `DELETE /items/:id` - Delete item

Admin users can see all items. Regular users can only see their own items.

## Tech Stack

- Express.js
- MongoDB with Mongoose
- JWT for authentication
- bcrypt for password hashing
- zod for validation
- Jest and Supertest for testing
