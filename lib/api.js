'use client';

const BASE = '/api';

async function request(path, options = {}) {
  const opts = {
    method: options.method || 'GET',
    credentials: 'include',
    headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
  };
  if (options.body) opts.body = JSON.stringify(options.body);
  const res = await fetch(BASE + path, opts);
  const data = await res.json().catch(() => ({ success: false, message: 'Invalid response' }));
  if (!res.ok || !data.success) {
    throw new Error(data.message || `Request failed: ${res.status}`);
  }
  return data;
}

export const api = {
  // auth
  register: (body) => request('/auth/register', { method: 'POST', body }),
  login: (body) => request('/auth/login', { method: 'POST', body }),
  google: (credential) => request('/auth/google', { method: 'POST', body: { credential } }),
  logout: () => request('/auth/logout', { method: 'POST' }),
  me: () => request('/auth/me'),
  adminLogin: (body) => request('/admin/login', { method: 'POST', body }),
  addAddress: (body) => request('/auth/addresses', { method: 'POST', body }),
  deleteAddress: (id) => request('/auth/addresses/' + id, { method: 'DELETE' }),
  publicStats: () => request('/stats'),

  // products
  listProducts: (params = {}) => {
    const qs = new URLSearchParams();
    Object.entries(params).forEach(([k, v]) => { if (v) qs.set(k, v); });
    return request('/products?' + qs.toString());
  },
  getProduct: (id) => request('/products/' + id),
  categories: () => request('/categories'),

  // orders
  createOrder: (body) => request('/orders', { method: 'POST', body }),
  myOrders: () => request('/orders'),

  // payments
  createPaymentOrder: (orderId) => request('/payments/create-order', { method: 'POST', body: { orderId } }),
  verifyPayment: (body) => request('/payments/verify', { method: 'POST', body }),

  // admin
  adminDashboard: () => request('/admin/dashboard'),
  adminOrders: () => request('/admin/orders'),
  adminUpdateOrder: (id, body) => request('/admin/orders/' + id, { method: 'PATCH', body }),
  adminCustomers: () => request('/admin/customers'),
  adminPayments: () => request('/admin/payments'),
  adminInventory: () => request('/admin/inventory'),
  adminUpdateInventory: (id, body) => request('/admin/inventory/' + id, { method: 'PATCH', body }),
  adminCreateProduct: (body) => request('/admin/products', { method: 'POST', body }),
  adminUpdateProduct: (id, body) => request('/admin/products/' + id, { method: 'PATCH', body }),
  adminDeleteProduct: (id) => request('/admin/products/' + id, { method: 'DELETE' }),
};

export const formatINR = (n) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(n || 0);
