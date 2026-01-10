# E-Commerce Full Setup Guide

## Admin Credentials
**Email:** admin@mergvel.com  
**Password:** admin123

> **Note:** Change these credentials in `server/index.ts` (lines 11-12) before deploying to production.

## Database Schema
- **User**: email, password, firstName, lastName, isAdmin
- **Product**: name, description, price, image, category, stock
- **CartItem**: userId, productId, quantity
- **WishlistItem**: userId, productId

## Running the Application

### 1. Start the Backend Server
```bash
npm run server
```
Server runs on http://localhost:3001

### 2. Start the Frontend
```bash
npm run dev
```
Frontend runs on http://localhost:5173

### 3. Push Database Schema (if needed)
```bash
npm run prisma:push
```

## Features Implemented

### Authentication
- ✅ User registration with password hashing
- ✅ User login with validation
- ✅ Admin login with special credentials
- ✅ Session management with localStorage
- ✅ Protected routes (cart, wishlist, account, admin)
- ✅ Auto-redirect to admin panel for admin users

### Cart Functionality
- ✅ Add items to cart
- ✅ Update quantity (increase/decrease)
- ✅ Remove items from cart
- ✅ Cart count badge in header
- ✅ Order summary with total calculation
- ✅ Persistent cart (stored in database)

### Wishlist Functionality
- ✅ Add items to wishlist
- ✅ Remove items from wishlist
- ✅ Move items from wishlist to cart
- ✅ Display wishlist items with product details
- ✅ Persistent wishlist (stored in database)

### Admin Panel
- ✅ Admin authentication check
- ✅ Dashboard with stats
- ✅ Product management (CRUD operations ready)
- ✅ Order management view
- ✅ Customer management view
- ✅ Collections management
- ✅ Marketing tools
- ✅ Settings configuration
- ✅ Responsive design with mobile navigation

## API Endpoints

### Authentication
- POST `/api/register` - Register new user
- POST `/api/login` - Login user or admin

### Cart
- GET `/api/cart/:userId` - Get user's cart
- POST `/api/cart` - Add/update cart item
- DELETE `/api/cart/:id` - Remove cart item

### Wishlist
- GET `/api/wishlist/:userId` - Get user's wishlist
- POST `/api/wishlist` - Add wishlist item
- DELETE `/api/wishlist/:id` - Remove wishlist item

### Products
- GET `/api/products` - Get all products
- POST `/api/products` - Create product (admin)
- PUT `/api/products/:id` - Update product (admin)
- DELETE `/api/products/:id` - Delete product (admin)

## User Flow

### Regular User
1. Register/Login → Home
2. Browse products → Add to cart/wishlist
3. View cart → Update quantities → Checkout
4. View wishlist → Move to cart or remove

### Admin User
1. Login with admin credentials → Admin Panel
2. Manage products, orders, customers
3. View analytics and stats
4. Configure store settings

## Security Notes
- Passwords are hashed with bcryptjs (10 salt rounds)
- Admin credentials are hardcoded (change before production)
- All cart/wishlist operations require user authentication
- Admin panel requires isAdmin flag

## Next Steps for Production
1. Replace admin credentials with environment variables
2. Add JWT tokens for better session management
3. Implement payment gateway integration
4. Add email notifications
5. Set up proper error logging
6. Add rate limiting to API endpoints
7. Implement proper image upload for products
8. Add order processing workflow
