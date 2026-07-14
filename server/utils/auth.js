import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import crypto from 'crypto';

const SECRET = process.env.JWT_SECRET || 'change_me';

export const signToken = (payload) => jwt.sign(payload, SECRET, { expiresIn: '30d' });
export const verifyToken = (token) => { try { return jwt.verify(token, SECRET); } catch { return null; } };
export const hashPassword = (pw) => bcrypt.hash(pw, 10);
export const comparePassword = (pw, hash) => bcrypt.compare(pw, hash);
export const uuid = () => crypto.randomUUID();
export const shortId = (prefix = '') => prefix + Math.random().toString(36).slice(2, 10).toUpperCase();
