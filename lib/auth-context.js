'use client';
import { createContext, useContext, useEffect, useState } from 'react';
import { api } from '@/lib/api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.me().then((d) => setUser(d.user)).catch(() => setUser(null)).finally(() => setLoading(false));
  }, []);

  const login = async (email, password) => { const d = await api.login({ email, password }); setUser(d.user); return d.user; };
  const register = async (payload) => { const d = await api.register(payload); setUser(d.user); return d.user; };
  const google = async (credential) => { const d = await api.google(credential); setUser(d.user); return d.user; };
  const adminLogin = async (email, password) => { const d = await api.adminLogin({ email, password }); setUser(d.user); return d.user; };
  const logout = async () => { try { await api.logout(); } catch {} setUser(null); };

  return <AuthContext.Provider value={{ user, loading, login, register, google, adminLogin, logout }}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);
