import express from 'express';
import cors from 'cors';
import bcrypt from 'bcryptjs';
import { PrismaClient } from '@prisma/client';
import Razorpay from 'razorpay';
import dotenv from 'dotenv';
import nodemailer from 'nodemailer';

dotenv.config();

const app = express();
const prisma = new PrismaClient();

app.use(cors({ origin: true, credentials: true }));
app.use(express.json());

// ADMIN CREDENTIALS
const ADMIN_EMAIL = process.env.ADMIN_EMAIL || 'admin@mergvel.com';
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'admin123';

// Email transporter
let transporter;
try {
  transporter = nodemailer.createTransport({
    host: process.env.EMAIL_HOST,
    port: parseInt(process.env.EMAIL_PORT || '587'),
    secure: false,
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });
} catch (error) {
  console.log('Email configuration not set up properly');
  transporter = null;
}

// Razorpay Configuration
const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID || '',
  key_secret: process.env.RAZORPAY_KEY_SECRET || '',
});

// OTP endpoints
app.post('/api/send-otp', async (req, res) => {
  try {
    const { email } = req.body;
    
    if (!email) {
      return res.status(400).json({ error: 'Email is required' });
    }
    
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const expiresAt = new Date(Date.now() + 10 * 60 * 1000); // 10 minutes

    // Delete any existing OTPs for this email
    await prisma.oTPVerification.deleteMany({ where: { email } });
    
    await prisma.oTPVerification.create({
      data: { email, otp, expiresAt },
    });

    // Skip email sending if no email config
    if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
      console.log(`OTP for ${email}: ${otp}`);
      return res.json({ message: 'OTP sent successfully', otp }); // Remove otp in production
    }

    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: email,
      subject: 'Email Verification OTP',
      html: `<h2>Your OTP is: ${otp}</h2><p>This OTP will expire in 10 minutes.</p>`,
    });

    res.json({ message: 'OTP sent successfully' });
  } catch (error: any) {
    console.error('Send OTP error:', error);
    res.status(400).json({ error: error.message });
  }
});

// OTP verification endpoint
app.post('/api/verify-otp', async (req, res) => {
  try {
    const { email, otp } = req.body;
    
    if (!email || !otp) {
      return res.status(400).json({ error: 'Email and OTP are required' });
    }
    
    const otpRecord = await prisma.oTPVerification.findFirst({
      where: { email, otp, expiresAt: { gt: new Date() } },
    });

    if (!otpRecord) {
      return res.status(400).json({ error: 'Invalid or expired OTP' });
    }

    // Update user verification status
    const user = await prisma.user.update({
      where: { email },
      data: { isVerified: true }
    });

    // Delete used OTP
    await prisma.oTPVerification.deleteMany({ where: { email } });
    
    res.json({ 
      message: 'Email verified successfully',
      user: {
        id: user.id,
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
        isAdmin: user.isAdmin,
        isVerified: user.isVerified
      }
    });
  } catch (error: any) {
    console.error('OTP verification error:', error);
    res.status(400).json({ error: error.message });
  }
});

// Registration endpoint - creates user and sends OTP
app.post('/api/register', async (req, res) => {
  try {
    const { email, password, firstName, lastName } = req.body;
    
    if (!email || !password || !firstName || !lastName) {
      return res.status(400).json({ error: 'All fields are required' });
    }
    
    // Check if user already exists
    const existingUser = await prisma.user.findUnique({ where: { email } });
    if (existingUser) {
      return res.status(400).json({ error: 'User already exists with this email' });
    }
    
    const hashedPassword = await bcrypt.hash(password, 10);
    
    // Create user (unverified)
    const user = await prisma.user.create({
      data: { 
        email, 
        password: hashedPassword, 
        firstName, 
        lastName, 
        isVerified: false 
      },
    });
    
    // Generate and send OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const expiresAt = new Date(Date.now() + 10 * 60 * 1000); // 10 minutes

    // Delete any existing OTPs for this email
    await prisma.oTPVerification.deleteMany({ where: { email } });
    
    await prisma.oTPVerification.create({
      data: { email, otp, expiresAt },
    });

    // Send OTP via email
    if (transporter && process.env.EMAIL_USER && process.env.EMAIL_PASS) {
      try {
        await transporter.sendMail({
          from: process.env.EMAIL_USER,
          to: email,
          subject: 'Email Verification OTP - Ecommerce',
          html: `
            <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
              <h2 style="color: #333;">Email Verification</h2>
              <p>Your OTP for email verification is:</p>
              <div style="background: #f4f4f4; padding: 20px; text-align: center; font-size: 24px; font-weight: bold; letter-spacing: 5px; margin: 20px 0;">
                ${otp}
              </div>
              <p>This OTP will expire in 10 minutes.</p>
              <p>If you didn't request this, please ignore this email.</p>
            </div>
          `,
        });
        console.log(`OTP sent successfully to ${email}`);
      } catch (emailError) {
        console.error('Email sending failed:', emailError.message);
        console.log(`⚠️  Email failed - Use this OTP: ${otp}`);
      }
    } else {
      console.log(`📧 Email not configured - Use this OTP: ${otp}`);
    }

    res.json({ 
      message: 'User registered successfully. OTP sent to email.',
      userId: user.id,
      email: user.email
    });
  } catch (error: any) {
    console.error('Registration error:', error);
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
    
    if (!user.isVerified) {
      return res.status(401).json({ error: 'Please verify your email first' });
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
    res.json(items);
  } catch (error: any) {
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

// Get user by email
app.get('/api/user/:email', async (req, res) => {
  try {
    const user = await prisma.user.findUnique({ 
      where: { email: req.params.email },
      select: { id: true, email: true, firstName: true, lastName: true, isAdmin: true, isVerified: true }
    });
    
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    
    res.json(user);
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

const PORT = process.env.PORT || 3001;
if (process.env.NODE_ENV !== 'production') {
  app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
}

export default app;
