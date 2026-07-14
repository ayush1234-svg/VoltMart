import { NextResponse } from 'next/server';
import { ok, bad, requireAuth, requireAdmin } from '@/server/middleware/auth.js';
import { register, login, adminLogin, logout, googleAuth, me, addAddress, deleteAddress, publicStats } from '@/server/controllers/authController.js';
import { listProducts, getProduct, listCategories, adminCreateProduct, adminUpdateProduct, adminDeleteProduct, adminListInventory, adminUpdateInventory } from '@/server/controllers/productController.js';
import { createOrder, listMyOrders, adminListOrders, adminUpdateOrderStatus, dashboardStats, adminListCustomers, adminListPayments } from '@/server/controllers/orderController.js';
import { createPaymentOrder, verifyPayment } from '@/server/controllers/paymentController.js';

export const dynamic = 'force-dynamic';

async function router(request, method) {
  const url = new URL(request.url);
  const parts = url.pathname.replace(/^\/api\/?/, '').replace(/\/$/, '').split('/');
  const [p1, p2, p3, p4] = parts;

  try {
    // Health
    if (p1 === 'health' && method === 'GET') return ok({ status: 'ok', timestamp: new Date().toISOString() });

    // Auth
    if (p1 === 'auth' || p1 === 'admin' && p2 === 'auth') {
      if (p1 === 'auth' && p2 === 'register' && method === 'POST') return register(request);
      if (p1 === 'auth' && p2 === 'login' && method === 'POST') return login(request);
      if (p1 === 'auth' && p2 === 'google' && method === 'POST') return googleAuth(request);
      if (p1 === 'auth' && p2 === 'logout' && method === 'POST') return logout(request);
      if (p1 === 'auth' && p2 === 'me' && method === 'GET') return me(request);
      if (p1 === 'auth' && p2 === 'addresses' && !p3 && method === 'POST') return addAddress(request);
      if (p1 === 'auth' && p2 === 'addresses' && p3 && method === 'DELETE') return deleteAddress(request, { id: p3 });
    }
    if (p1 === 'admin' && p2 === 'login' && method === 'POST') return adminLogin(request);
    if (p1 === 'stats' && method === 'GET') return publicStats(request);

    // Products
    if (p1 === 'products' && !p2 && method === 'GET') return listProducts(request);
    if (p1 === 'products' && p2 && method === 'GET') return getProduct(request, { id: p2 });
    if (p1 === 'categories' && method === 'GET') return listCategories(request);

    // Orders (customer)
    if (p1 === 'orders' && !p2 && method === 'POST') {
      const { user, error } = requireAuth(request); if (error) return error;
      return createOrder(request, { user });
    }
    if (p1 === 'orders' && !p2 && method === 'GET') {
      const { user, error } = requireAuth(request); if (error) return error;
      return listMyOrders(request, { user });
    }

    // Payments
    if (p1 === 'payments' && p2 === 'create-order' && method === 'POST') {
      const { user, error } = requireAuth(request); if (error) return error;
      return createPaymentOrder(request, { user });
    }
    if (p1 === 'payments' && p2 === 'verify' && method === 'POST') {
      const { user, error } = requireAuth(request); if (error) return error;
      return verifyPayment(request, { user });
    }

    // Admin routes
    if (p1 === 'admin') {
      const { user, error } = requireAdmin(request); if (error) return error;
      if (p2 === 'dashboard' && method === 'GET') return dashboardStats(request);
      if (p2 === 'orders' && !p3 && method === 'GET') return adminListOrders(request);
      if (p2 === 'orders' && p3 && method === 'PATCH') return adminUpdateOrderStatus(request, { id: p3 });
      if (p2 === 'customers' && method === 'GET') return adminListCustomers(request);
      if (p2 === 'payments' && method === 'GET') return adminListPayments(request);
      if (p2 === 'inventory' && !p3 && method === 'GET') return adminListInventory(request);
      if (p2 === 'inventory' && p3 && method === 'PATCH') return adminUpdateInventory(request, { id: p3 });
      if (p2 === 'products' && !p3 && method === 'POST') return adminCreateProduct(request);
      if (p2 === 'products' && p3 && method === 'PATCH') return adminUpdateProduct(request, { id: p3 });
      if (p2 === 'products' && p3 && method === 'DELETE') return adminDeleteProduct(request, { id: p3 });
    }

    return NextResponse.json({ success: false, message: `Route not found: ${method} /api/${parts.join('/')}` }, { status: 404 });
  } catch (e) {
    console.error('API error:', e);
    return NextResponse.json({ success: false, message: e.message || 'Server error' }, { status: 500 });
  }
}

export const GET = (req) => router(req, 'GET');
export const POST = (req) => router(req, 'POST');
export const PATCH = (req) => router(req, 'PATCH');
export const PUT = (req) => router(req, 'PUT');
export const DELETE = (req) => router(req, 'DELETE');
