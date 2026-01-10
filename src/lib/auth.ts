// Authentication functions
export async function registerUser(data: {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
}) {
  const response = await fetch('http://localhost:3001/api/register', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || 'Registration failed');
  }

  return response.json();
}

export async function loginUser(email: string, password: string) {
  const response = await fetch('http://localhost:3001/api/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || 'Login failed');
  }

  return response.json();
}

// OTP functions
export async function sendOTP(email: string) {
  const response = await fetch('http://localhost:3001/api/send-otp', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email }),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || 'Failed to send OTP');
  }

  return response.json();
}

export async function verifyOTP(email: string, otp: string) {
  const response = await fetch('http://localhost:3001/api/verify-otp', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, otp }),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || 'OTP verification failed');
  }

  return response.json();
}

// Cart functions
export async function getCart(userId: string) {
  const response = await fetch(`http://localhost:3001/api/cart/${userId}`);
  return response.json();
}

export async function addToCart(userId: string, productId: string, quantity: number) {
  const response = await fetch('http://localhost:3001/api/cart', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ userId, productId, quantity }),
  });
  return response.json();
}

export async function removeFromCart(id: string) {
  const response = await fetch(`http://localhost:3001/api/cart/${id}`, { method: 'DELETE' });
  return response.json();
}

// Wishlist functions
export async function getWishlist(userId: string) {
  const response = await fetch(`http://localhost:3001/api/wishlist/${userId}`);
  return response.json();
}

export async function addToWishlist(userId: string, productId: string) {
  const response = await fetch('http://localhost:3001/api/wishlist', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ userId, productId }),
  });
  return response.json();
}

export async function removeFromWishlist(id: string) {
  const response = await fetch(`http://localhost:3001/api/wishlist/${id}`, { method: 'DELETE' });
  return response.json();
}

// Product functions
export async function getProducts() {
  const response = await fetch('http://localhost:3001/api/products');
  return response.json();
}

export async function createProduct(data: any) {
  const response = await fetch('http://localhost:3001/api/products', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  return response.json();
}

export async function updateProduct(id: string, data: any) {
  const response = await fetch(`http://localhost:3001/api/products/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  return response.json();
}

export async function deleteProduct(id: string) {
  const response = await fetch(`http://localhost:3001/api/products/${id}`, { method: 'DELETE' });
  return response.json();
}

// Admin functions
export async function getStats() {
  const response = await fetch('http://localhost:3001/api/stats');
  return response.json();
}

export async function getCustomers() {
  const response = await fetch('http://localhost:3001/api/customers');
  return response.json();
}

// Order functions
export async function createOrder(data: any) {
  const response = await fetch('http://localhost:3001/api/orders', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  return response.json();
}

export async function getOrders() {
  const response = await fetch('http://localhost:3001/api/orders');
  return response.json();
}

export async function getUserOrders(userId: string) {
  const response = await fetch(`http://localhost:3001/api/orders/user/${userId}`);
  return response.json();
}

export async function updateOrderStatus(orderId: string, status: string) {
  const response = await fetch(`http://localhost:3001/api/orders/${orderId}/status`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ status }),
  });
  return response.json();
}

// Payment functions
export async function createRazorpayOrder(orderId: string, amount: number) {
  const response = await fetch('http://localhost:3001/api/razorpay/create-order', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ orderId, amount }),
  });
  return response.json();
}

export async function verifyRazorpayPayment(paymentData: any) {
  const response = await fetch('http://localhost:3001/api/razorpay/verify', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(paymentData),
  });
  return response.json();
}
