import { NextResponse } from 'next/server';
import { connectDB } from '@/server/config/db.js';
import { User } from '@/server/models/User.js';
import { hashPassword, comparePassword, signToken, uuid } from '@/server/utils/auth.js';
import { verifyGoogleIdToken } from '@/server/services/google.js';
import { ok, bad, getAuthUser } from '@/server/middleware/auth.js';

const COOKIE_OPTS = { httpOnly: true, sameSite: 'lax', secure: true, path: '/', maxAge: 60 * 60 * 24 * 30 };

export async function register(request) {
  await connectDB();
  const body = await request.json();
  const { name, email, password } = body;
  if (!name || !email || !password) return bad('Missing fields');
  const exists = await User.findOne({ email: email.toLowerCase() });
  if (exists) return bad('Email already registered', 409);
  const hashed = await hashPassword(password);
  const user = await User.create({ _id: uuid(), name, email, password: hashed, role: 'customer' });
  const token = signToken({ id: user._id, email: user.email, role: user.role, name: user.name });
  const res = ok({ user: { id: user._id, name: user.name, email: user.email, role: user.role, avatar: user.avatar || null }, token });
  res.cookies.set('vm_token', token, COOKIE_OPTS);
  return res;
}

export async function login(request) {
  await connectDB();
  const { email, password } = await request.json();
  if (!email || !password) return bad('Email and password required');
  const user = await User.findOne({ email: email.toLowerCase() });
  if (!user || !user.password) return bad('Invalid credentials', 401);
  const match = await comparePassword(password, user.password);
  if (!match) return bad('Invalid credentials', 401);
  const token = signToken({ id: user._id, email: user.email, role: user.role, name: user.name });
  const res = ok({ user: { id: user._id, name: user.name, email: user.email, role: user.role, avatar: user.avatar || null }, token });
  res.cookies.set('vm_token', token, COOKIE_OPTS);
  return res;
}

export async function adminLogin(request) {
  await connectDB();
  const { email, password } = await request.json();
  const user = await User.findOne({ email: email.toLowerCase(), role: 'admin' });
  if (!user || !user.password) return bad('Invalid admin credentials', 401);
  const match = await comparePassword(password, user.password);
  if (!match) return bad('Invalid admin credentials', 401);
  const token = signToken({ id: user._id, email: user.email, role: user.role, name: user.name });
  const res = ok({ user: { id: user._id, name: user.name, email: user.email, role: user.role }, token });
  res.cookies.set('vm_token', token, COOKIE_OPTS);
  return res;
}

export async function logout() {
  const res = ok({ message: 'Logged out' });
  res.cookies.set('vm_token', '', { ...COOKIE_OPTS, maxAge: 0 });
  return res;
}

export async function googleAuth(request) {
  await connectDB();
  const { credential } = await request.json();
  if (!credential) return bad('Missing google credential');
  let payload;
  try { payload = await verifyGoogleIdToken(credential); } catch (e) { return bad('Google verification failed: ' + e.message, 401); }
  const emailLower = payload.email.toLowerCase();
  let user = await User.findOne({ email: emailLower });
  if (!user) {
    user = await User.create({ _id: uuid(), name: payload.name, email: emailLower, googleId: payload.googleId, avatar: payload.picture, role: 'customer' });
  } else if (!user.googleId) {
    user.googleId = payload.googleId;
    if (!user.avatar && payload.picture) user.avatar = payload.picture;
    await user.save();
  }
  const token = signToken({ id: user._id, email: user.email, role: user.role, name: user.name });
  const res = ok({ user: { id: user._id, name: user.name, email: user.email, role: user.role, avatar: user.avatar || null }, token });
  res.cookies.set('vm_token', token, COOKIE_OPTS);
  return res;
}

export async function me(request) {
  const auth = getAuthUser(request);
  if (!auth) return bad('Unauthorized', 401);
  await connectDB();
  const user = await User.findById(auth.id).lean();
  if (!user) return bad('User not found', 404);
  return ok({ user: { id: user._id, name: user.name, email: user.email, role: user.role, phone: user.phone || null, avatar: user.avatar || null, address: user.address || null, addresses: user.addresses || [] } });
}

export async function addAddress(request) {
  const auth = getAuthUser(request);
  if (!auth) return bad('Unauthorized', 401);
  await connectDB();
  const body = await request.json();
  const user = await User.findById(auth.id);
  if (!user) return bad('User not found', 404);
  const newAddr = {
    _id: (await import('crypto')).randomUUID(),
    label: body.label || 'Home',
    name: body.name || user.name,
    phone: body.phone || user.phone,
    line1: body.line1, line2: body.line2 || '', city: body.city, state: body.state || '', pincode: body.pincode, country: body.country || 'India',
    isDefault: !user.addresses?.length,
  };
  user.addresses = [...(user.addresses || []), newAddr];
  await user.save();
  return ok({ addresses: user.addresses });
}

export async function deleteAddress(request, { id }) {
  const auth = getAuthUser(request);
  if (!auth) return bad('Unauthorized', 401);
  await connectDB();
  const user = await User.findById(auth.id);
  if (!user) return bad('User not found', 404);
  user.addresses = (user.addresses || []).filter((a) => a._id !== id);
  await user.save();
  return ok({ addresses: user.addresses });
}

export async function publicStats() {
  await connectDB();
  const [productsCount, customersCount, ordersCount] = await Promise.all([
    (await import('@/server/models/Product.js')).Product.countDocuments({ status: 'active' }),
    User.countDocuments({ role: 'customer' }),
    (await import('@/server/models/Order.js')).Order.countDocuments(),
  ]);
  return ok({ stats: { products: productsCount, customers: customersCount, orders: ordersCount } });
}
