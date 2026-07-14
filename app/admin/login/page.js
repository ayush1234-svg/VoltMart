'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Mail, Lock, Zap, Shield, Loader2 } from 'lucide-react';
import { Button, Input } from '@/components/ui/atoms';
import { useAuth } from '@/lib/auth-context';

export default function AdminLoginPage() {
  const [email, setEmail] = useState('admin@voltmart.in');
  const [password, setPassword] = useState('admin123');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { adminLogin } = useAuth();
  const router = useRouter();

  const submit = async (e) => {
    e.preventDefault(); setError(''); setLoading(true);
    try { await adminLogin(email, password); router.push('/admin/dashboard'); }
    catch (err) { setError(err.message); }
    finally { setLoading(false); }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 p-6">
      <div className="absolute inset-0 opacity-30" style={{ backgroundImage: 'radial-gradient(circle at 20% 20%, rgba(249,115,22,0.35), transparent 40%), radial-gradient(circle at 80% 60%, rgba(99,102,241,0.4), transparent 40%)' }} />
      <div className="relative w-full max-w-md bg-white rounded-2xl shadow-2xl p-8">
        <div className="flex flex-col items-center mb-6">
          <div className="h-14 w-14 rounded-2xl bg-gradient-to-br from-orange-500 to-pink-600 flex items-center justify-center shadow-lg"><Zap className="h-7 w-7 text-white" fill="white" /></div>
          <div className="mt-4 flex items-center gap-2"><Shield className="h-4 w-4 text-slate-500" /><p className="text-xs uppercase tracking-widest text-slate-500 font-semibold">Admin Portal</p></div>
          <h2 className="text-2xl font-extrabold mt-2">VoltMart Admin</h2>
          <p className="text-sm text-slate-500">Sign in to manage your store</p>
        </div>
        <form className="space-y-4" onSubmit={submit}>
          <div><label className="text-xs font-medium text-slate-500 uppercase tracking-wide">Admin Email</label><div className="mt-1.5"><Input icon={Mail} type="email" placeholder="admin@voltmart.in" value={email} onChange={(e) => setEmail(e.target.value)} required /></div></div>
          <div><label className="text-xs font-medium text-slate-500 uppercase tracking-wide">Password</label><div className="mt-1.5"><Input icon={Lock} type="password" placeholder="••••••••" value={password} onChange={(e) => setPassword(e.target.value)} required /></div></div>
          {error && <div className="bg-red-50 border border-red-200 text-red-700 text-xs px-3 py-2 rounded-lg">{error}</div>}
          <div className="flex justify-between text-sm">
            <label className="flex items-center gap-2"><input type="checkbox" className="rounded" /> Remember me</label>
            <a href="#" className="text-orange-600 hover:underline">Forgot password?</a>
          </div>
          <Button variant="primary" size="lg" className="w-full" disabled={loading} type="submit">{loading ? <><Loader2 className="h-4 w-4 animate-spin" /> Signing in...</> : 'Sign in to Dashboard'}</Button>
        </form>
        <p className="text-center text-xs text-slate-400 mt-4">Default: admin@voltmart.in / admin123</p>
        <p className="text-center text-xs text-slate-500 mt-2">Back to <Link href="/" className="text-orange-600 hover:underline">Customer Site</Link></p>
      </div>
    </div>
  );
}
