// API Configuration
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';

export const API_ENDPOINTS = {
  // Auth endpoints
  REGISTER: `${API_BASE_URL}/api/register`,
  LOGIN: `${API_BASE_URL}/api/login`,
  SEND_OTP: `${API_BASE_URL}/api/send-otp`,
  VERIFY_OTP: `${API_BASE_URL}/api/verify-otp`,
  
  // User endpoints
  USER: (email: string) => `${API_BASE_URL}/api/user/${email}`,
  
  // Product endpoints
  PRODUCTS: `${API_BASE_URL}/api/products`,
  PRODUCT: (id: string) => `${API_BASE_URL}/api/products/${id}`,
  
  // Cart endpoints
  CART: `${API_BASE_URL}/api/cart`,
  CART_USER: (userId: string) => `${API_BASE_URL}/api/cart/${userId}`,
  CART_ITEM: (id: string) => `${API_BASE_URL}/api/cart/${id}`,
  
  // Wishlist endpoints
  WISHLIST: `${API_BASE_URL}/api/wishlist`,
  WISHLIST_USER: (userId: string) => `${API_BASE_URL}/api/wishlist/${userId}`,
  WISHLIST_ITEM: (id: string) => `${API_BASE_URL}/api/wishlist/${id}`,
  
  // Order endpoints
  ORDERS: `${API_BASE_URL}/api/orders`,
  USER_ORDERS: (userId: string) => `${API_BASE_URL}/api/orders/user/${userId}`,
  ORDER_STATUS: (id: string) => `${API_BASE_URL}/api/orders/${id}/status`,
  
  // Admin endpoints
  STATS: `${API_BASE_URL}/api/stats`,
  CUSTOMERS: `${API_BASE_URL}/api/customers`,
  
  // Payment endpoints
  RAZORPAY_CREATE: `${API_BASE_URL}/api/razorpay/create-order`,
  RAZORPAY_VERIFY: `${API_BASE_URL}/api/razorpay/verify`,
};

export default API_BASE_URL;