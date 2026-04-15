# User Management System

A full-stack MERN-style web application for secure user management with authentication, authorization, and role-based access control.

This project was built to demonstrate:

- JWT-based authentication
- Role-based authorization (RBAC)
- Admin, manager, and user flows
- User lifecycle management
- Protected REST APIs
- Frontend and backend integration

## Repository Details

- GitHub Repository: `https://github.com/sagar-sharma98/user-management-system.git`
- Frontend Demo URL: `https://user-management-system-dun-five.vercel.app`
- Backend API URL: `https://user-management-system-m98f.onrender.com`
- Demo Video Link: `Add Google Drive or YouTube unlisted link here`

## Features

### Authentication

- Admin signup flow
- Login with email or username
- Password hashing using `bcryptjs`
- JWT access token
- Refresh token support
- Protected routes on both frontend and backend

### Authorization

- `admin`
  - create admin account using signup page
  - create manager and user accounts from dashboard
  - view all users
  - update any user
  - change roles
  - deactivate users
- `manager`
  - view user list
  - view non-admin user details
  - update non-admin users
- `user`
  - view own profile only
  - update own profile only
  - cannot change own role

### User Management

- Paginated user list
- Search by name, email, or username
- Filter by role and status
- View single user details
- Edit user details
- Soft delete by marking user inactive and deleted

### Audit Support

- `createdAt`
- `updatedAt`
- `createdBy`
- `updatedBy`

## Tech Stack

### Frontend

- React
- React Router
- Axios
- Vite

### Backend

- Node.js
- Express
- MongoDB
- Mongoose
- JWT
- bcryptjs
- express-validator

## Project Structure

```text
user-management-system/
  backend/
    src/
      config/
      controllers/
      middlewares/
      models/
      routes/
      seed/
      services/
      utils/
      validations/
    .env.example
    package.json
    server.js
  frontend/
    src/
      components/
      context/
      pages/
      services/
    .env.example
    package.json
  README.md
```

## Database Schema Files

This project uses MongoDB with Mongoose models instead of SQL migration files.

Main schema files:

- `backend/src/models/User.js`
- `backend/src/models/RefreshToken.js`

### User Model

Main fields:

- `fullName`
- `email`
- `userName`
- `password`
- `role`
- `status`
- `isDeleted`
- `createdBy`
- `updatedBy`
- `createdAt`
- `updatedAt`

### RefreshToken Model

Main fields:

- `userId`
- `token`
- `expiresAt`

## API Endpoints

### Auth Routes

- `POST /api/auth/signup-admin`
- `POST /api/auth/login`
- `POST /api/auth/refresh`
- `POST /api/auth/logout`
- `GET /api/auth/me`

### User Routes

- `GET /api/users`
- `POST /api/users`
- `GET /api/users/:id`
- `PUT /api/users/:id`
- `DELETE /api/users/:id`

## Environment Setup

There is no `docker-compose.yml` in this project. Setup is done through local environment variables and npm scripts.

### Backend Environment

Create `backend/.env` from `backend/.env.example`

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_access_token_secret
JWT_REFRESH_SECRET=your_refresh_token_secret
ACCESS_TOKEN_EXPIRES_IN=15m
REFRESH_TOKEN_EXPIRES_IN=7d
CLIENT_URL=http://localhost:5173
```

### Frontend Environment

Create `frontend/.env` from `frontend/.env.example`

```env
VITE_API_URL=http://localhost:5000/api
```

## Installation

### Install all dependencies from root

```bash
npm run install-all
```

### Or install separately

Backend:

```bash
cd backend
npm install
```

Frontend:

```bash
cd frontend
npm install
```

## Running the Project

### Start backend

```bash
cd backend
npm run dev
```

### Start frontend

```bash
cd frontend
npm run dev
```

## Optional Seed Data

If you want sample accounts for testing, run:

```bash
cd backend
npm run seed
```

Sample accounts:

- `admin@example.com` / `Admin@123`
- `manager@example.com` / `Manager@123`
- `user@example.com` / `User@123`

## Main User Flows

### Admin Flow

1. Open login page
2. Click `Signup`
3. Create admin account
4. Login as admin
5. Create manager and user accounts from dashboard
6. View, edit, filter, and deactivate users

### Manager Flow

1. Login with manager account
2. Open users page
3. View non-admin users
4. Update allowed users

### User Flow

1. Login with user account
2. Open profile page
3. Update own profile information

## Security Notes

- Passwords are hashed before saving
- Password hashes are never returned in API responses
- Protected routes require JWT tokens
- Inactive users cannot log in
- Deleted users are soft deleted, not permanently removed
- Input is validated on the backend using `express-validator`

## Deployment Notes

You can deploy:

- Frontend on Vercel or Netlify
- Backend on Render, Railway, or similar Node hosting

After deployment, update these variables:

### Backend

- `MONGO_URI`
- `JWT_SECRET`
- `JWT_REFRESH_SECRET`
- `CLIENT_URL`

### Frontend

- `VITE_API_URL`

Example:

```env
CLIENT_URL=https://user-management-system-dun-five.vercel.app
VITE_API_URL=https://user-management-system-m98f.onrender.com/api
```

## Submission Checklist

Before submitting, make sure you have:

- a public GitHub repository link
- a complete `README.md`
- source code for both frontend and backend
- Mongoose schema files included
- `.env.example` files included
- deployed frontend URL
- deployed backend URL
- demo video link

## Notes

- This project does not use Docker.
- MongoDB schema is handled through Mongoose models.
- Environment setup instructions are included instead of `docker-compose.yml`.
