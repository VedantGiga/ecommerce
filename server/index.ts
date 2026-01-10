import express from 'express';
import cors from 'cors';
import bcrypt from 'bcryptjs';
import { PrismaClient } from '@prisma/client';
import Razorpay from 'razorpay';

const app = express();
const prisma = new PrismaClient();

app.use(cors());
app.use(express.json());

// ADMIN CREDENTIALS
const ADMIN_EMAIL = 'admin@atelier.com';
const ADMIN_PASSWORD = 'admin123';

// Razorpay Configuration
const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID || '',
  key_secret: process.env.RAZORPAY_KEY_SECRET || '',
});

app.post('/api/register', async (req, res) => {
  try {
    const { email, password, firstName, lastName } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);
    
    const user = await prisma.user.create({
      data: { email, password: hashedPassword, firstName, lastName },
    });

    res.json({ id: user.id, email: user.email, firstName: user.firstName, lastName: user.lastName, isAdmin: user.isAdmin });
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
});

app.post('/api/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    
    // Check admin credentials
    if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
      return res.json({ id: 'admin', email: ADMIN_EMAIL, firstName: 'Admin', lastName: 'User', isAdmin: true });
    }
    
    const user = await prisma.user.findUnique({ where: { email } });
    
    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    res.json({ id: user.id, email: user.email, firstName: user.firstName, lastName: user.lastName, isAdmin: user.isAdmin });
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
});

// Cart endpoints
app.get('/api/cart/:userId', async (req, res) => {
  try {
    const items = await prisma.cartItem.findMany({
      where: { userId: req.params.userId },
      include: { product: true },
    });
    console.log('Cart items for user:', req.params.userId, items);
    res.json(items);
  } catch (error: any) {
    console.error('Cart fetch error:', error);
    res.status(400).json({ error: error.message });
  }
});

app.post('/api/cart', async (req, res) => {
  try {
    const { userId, productId, quantity } = req.body;
    
    // Check if user exists (skip for admin)
    if (userId !== 'admin') {
      const userExists = await prisma.user.findUnique({ where: { id: userId } });
      if (!userExists) {
        return res.status(400).json({ error: 'User not found' });
      }
    } else {
      return res.status(400).json({ error: 'Admin cannot add to cart' });
    }
    
    const item = await prisma.cartItem.upsert({
      where: { userId_productId: { userId, productId } },
      update: { quantity },
      create: { userId, productId, quantity },
      include: { product: true },
    });
    res.json(item);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
});

app.delete('/api/cart/:id', async (req, res) => {
  try {
    await prisma.cartItem.delete({ where: { id: req.params.id } });
    res.json({ success: true });
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
});

// Wishlist endpoints
app.get('/api/wishlist/:userId', async (req, res) => {
  try {
    const items = await prisma.wishlistItem.findMany({
      where: { userId: req.params.userId },
      include: { product: true },
    });
    res.json(items);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
});

app.post('/api/wishlist', async (req, res) => {
  try {
    const { userId, productId } = req.body;
    const item = await prisma.wishlistItem.create({
      data: { userId, productId },
      include: { product: true },
    });
    res.json(item);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
});

app.delete('/api/wishlist/:id', async (req, res) => {
  try {
    await prisma.wishlistItem.delete({ where: { id: req.params.id } });
    res.json({ success: true });
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
});

// Product endpoints
app.get('/api/products', async (req, res) => {
  try {
    const products = await prisma.product.findMany();
    res.json(products);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
});

app.post('/api/products', async (req, res) => {
  try {
    const product = await prisma.product.create({ data: req.body });
    res.json(product);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
});

app.put('/api/products/:id', async (req, res) => {
  try {
    const product = await prisma.product.update({
      where: { id: req.params.id },
      data: req.body,
    });
    res.json(product);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
});

app.delete('/api/products/:id', async (req, res) => {
  try {
    await prisma.product.delete({ where: { id: req.params.id } });
    res.json({ success: true });
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
});

// Stats endpoint
app.get('/api/stats', async (req, res) => {
  try {
    const totalProducts = await prisma.product.count();
    const totalCustomers = await prisma.user.count({ where: { isAdmin: false } });
    const totalOrders = await prisma.order.count();
    const orders = await prisma.order.findMany();
    const totalRevenue = orders.reduce((sum, order) => sum + order.total, 0);
    
    res.json({ totalProducts, totalCustomers, totalOrders, totalRevenue });
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
});

// Get all customers
app.get('/api/customers', async (req, res) => {
  try {
    const customers = await prisma.user.findMany({
      where: { isAdmin: false },
      select: { id: true, email: true, firstName: true, lastName: true, createdAt: true },
    });
    res.json(customers);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
});

// Order endpoints
app.post('/api/orders', async (req, res) => {
  try {
    const { userId, items, total, paymentMethod, shippingAddress } = req.body;
    const order = await prisma.order.create({
      data: {
        userId,
        total,
        paymentMethod,
        shippingAddress,
        items: {
          create: items.map((item: any) => ({
            productId: item.productId,
            productName: item.productName,
            productPrice: item.productPrice,
            quantity: item.quantity,
          })),
        },
      },
      include: { items: true },
    });
    await prisma.cartItem.deleteMany({ where: { userId } });
    res.json(order);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
});

app.get('/api/orders', async (req, res) => {
  try {
    const orders = await prisma.order.findMany({
      include: { items: true, user: { select: { firstName: true, lastName: true, email: true } } },
      orderBy: { createdAt: 'desc' },
    });
    res.json(orders);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
});

app.get('/api/orders/user/:userId', async (req, res) => {
  try {
    const orders = await prisma.order.findMany({
      where: { userId: req.params.userId },
      include: { items: true },
      orderBy: { createdAt: 'desc' },
    });
    res.json(orders);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
});

app.put('/api/orders/:id/status', async (req, res) => {
  try {
    const { status } = req.body;
    const order = await prisma.order.update({
      where: { id: req.params.id },
      data: { status },
    });
    res.json(order);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
});

// Razorpay Create Order
app.post('/api/razorpay/create-order', async (req, res) => {
  try {
    const { amount, orderId } = req.body;
    const options = {
      amount: Math.round(amount * 100),
      currency: 'INR',
      receipt: orderId,
    };
    const razorpayOrder = await razorpay.orders.create(options);
    res.json(razorpayOrder);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
});

// Razorpay Verify Payment
app.post('/api/razorpay/verify', async (req, res) => {
  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;
    const crypto = require('crypto');
    const hmac = crypto.createHmac('sha256', process.env.RAZORPAY_KEY_SECRET);
    hmac.update(razorpay_order_id + '|' + razorpay_payment_id);
    const generated_signature = hmac.digest('hex');
    
    if (generated_signature === razorpay_signature) {
      res.json({ success: true });
    } else {
      res.status(400).json({ success: false, error: 'Invalid signature' });
    }
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
});

const PORT = 3001;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
