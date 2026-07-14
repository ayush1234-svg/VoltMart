import { verifyToken } from '@/server/utils/auth.js';
import { NextResponse } from 'next/server';

export function getAuthUser(request) {
  const cookie = request.cookies?.get?.('vm_token')?.value;
  const authHeader = request.headers.get('authorization');
  const token = cookie || (authHeader && authHeader.startsWith('Bearer ') ? authHeader.slice(7) : null);
  if (!token) return null;
  return verifyToken(token);
}

export function requireAuth(request) {
  const user = getAuthUser(request);
  if (!user) return { error: NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 }), user: null };
  return { error: null, user };
}

export function requireAdmin(request) {
  const { user, error } = requireAuth(request);
  if (error) return { error, user: null };
  if (user.role !== 'admin') return { error: NextResponse.json({ success: false, message: 'Forbidden' }, { status: 403 }), user: null };
  return { error: null, user };
}

export const ok = (data, init) => NextResponse.json({ success: true, ...data }, init);
export const bad = (message, status = 400) => NextResponse.json({ success: false, message }, { status });
