# Frontend

Next.js application with TypeScript, Tailwind CSS, and Zustand for state management.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Create `.env.local` file:
```bash
NEXT_PUBLIC_API_URL=http://localhost:4000
```

## Run

Development mode:
```bash
npm run dev
```

Build for production:
```bash
npm run build
npm start
```

## Features

- Role-based authentication (User/Admin)
- Protected dashboard route
- Item CRUD operations with search and pagination
- Form validation with zod and react-hook-form
- Token-based auth with localStorage
- Zustand for global state management
- Clean black & white design with Tailwind CSS

## Pages

- `/` - Home page with login/signup links
- `/signup` - User registration with role selection
- `/login` - User login
- `/dashboard` - Protected dashboard with item management

## Tech Stack

- Next.js 13
- TypeScript
- Tailwind CSS
- Zustand
- React Hook Form
- Zod validation
- Axios
