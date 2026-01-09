# Authentication Setup

## Database
- Using Prisma with PostgreSQL
- Database URL configured in `.env` file

## Features
- User registration with email and password
- User login with email and password
- Password hashing with bcryptjs
- User session stored in localStorage
- Protected routes showing user info when logged in

## Usage

### Register
1. Navigate to `/register`
2. Fill in first name, last name, email, and password
3. Click "Create Account"
4. You'll be automatically logged in and redirected to home

### Login
1. Navigate to `/login`
2. Enter your email and password
3. Click "Sign In"
4. You'll be logged in and redirected to home

### Logout
- Click the "Logout" button in the header (visible when logged in)

## Database Commands
- `npm run prisma:generate` - Generate Prisma client
- `npm run prisma:push` - Push schema changes to database
