# E-commerce Application

A modern e-commerce application built with React, TypeScript, Express.js, and Prisma.

## Features

- User authentication with email verification
- Product catalog with categories
- Shopping cart and wishlist
- Order management
- Admin panel for product and order management
- Razorpay payment integration
- Responsive design with Tailwind CSS

## Quick Start

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Setup database:**
   ```bash
   npm run prisma:generate
   npm run prisma:push
   ```

3. **Configure environment variables:**
   - Update `.env` file with your database URL and email credentials
   - For Gmail, use an App Password instead of your regular password

4. **Start the application:**
   ```bash
   npm run dev
   ```
   Or simply run: `start.bat`

The application will start:
- Frontend: http://localhost:5173
- Backend: http://localhost:3001

## Admin Access

- Email: admin@mergvel.com
- Password: admin123

## Tech Stack

- **Frontend:** React, TypeScript, Tailwind CSS, Shadcn/ui
- **Backend:** Express.js, Node.js
- **Database:** PostgreSQL with Prisma ORM
- **Payment:** Razorpay
- **Email:** Nodemailer

## Project Structure

```
src/
├── components/     # Reusable UI components
├── pages/         # Application pages
├── lib/           # Utility functions and API calls
└── hooks/         # Custom React hooks
```