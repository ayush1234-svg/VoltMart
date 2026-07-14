'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { Mail, Lock, Zap, Loader2 } from 'lucide-react';
import { Button, Input } from '@/components/ui/atoms';
import { useAuth } from '@/lib/auth-context';
import GoogleSignInButton from '@/components/customer/GoogleSignInButton';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const router = useRouter();
  const params = useSearchParams();
  const redirect = params.get('redirect') || '/';

  const submit = async (e) => {
    e.preventDefault(); setError(''); setLoading(true);
    try { await login(email, password); router.push(redirect); }
    catch (err) { setError(err.message); }
    finally { setLoading(false); }
  };

  return (
    <div className="min-h-screen grid md:grid-cols-2">
      <div className="hidden md:flex items-center justify-center bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 relative overflow-hidden p-12">
        <div className="absolute inset-0 opacity-30" style={{ backgroundImage: 'radial-gradient(circle at 20% 20%, rgba(249,115,22,0.35), transparent 40%), radial-gradient(circle at 80% 60%, rgba(99,102,241,0.4), transparent 40%)' }} />
        <div className="relative text-white max-w-md">
          <Link href="/" className="flex items-center gap-2 mb-8">
            <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-orange-500 to-pink-600 flex items-center justify-center"><Zap className="h-6 w-6" fill="white" /></div>
            <div><div className="font-extrabold text-xl">VoltMart</div><div className="text-xs text-slate-400">Premium Electronics</div></div>
          </Link>
          <h1 className="text-4xl font-extrabold leading-tight">Welcome back to <span className="text-orange-400">VoltMart</span></h1>
          <p className="mt-4 text-slate-300">Sign in to access your orders, wishlist, and exclusive deals from your favorite tech store.</p>
          <div className="mt-8 grid grid-cols-3 gap-4 text-center">
            <div><div className="text-2xl font-bold">50k+</div><div className="text-xs text-slate-400">Customers</div></div>
            <div><div className="text-2xl font-bold">10k+</div><div className="text-xs text-slate-400">Products</div></div>
            <div><div className="text-2xl font-bold">4.8★</div><div className="text-xs text-slate-400">Rating</div></div>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-center p-6">
        <div className="w-full max-w-sm">
          <Link href="/" className="md:hidden flex items-center gap-2 mb-8">
            <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-orange-500 to-pink-600 flex items-center justify-center"><Zap className="h-5 w-5 text-white" fill="white" /></div>
            <span className="font-extrabold text-lg">VoltMart</span>
          </Link>
          <h2 className="text-2xl font-bold">Sign in</h2>
          <p className="text-sm text-slate-500 mt-1">Enter your credentials to continue</p>

          <form className="mt-6 space-y-4" onSubmit={submit}>
            <div>
              <label className="text-xs font-medium text-slate-500 uppercase tracking-wide">Email</label>
              <div className="mt-1.5"><Input icon={Mail} type="email" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} required /></div>
            </div>
            <div>
              <div className="flex justify-between"><label className="text-xs font-medium text-slate-500 uppercase tracking-wide">Password</label><Link href="/forgot-password" className="text-xs text-orange-600 hover:underline">Forgot?</Link></div>
              <div className="mt-1.5"><Input icon={Lock} type="password" placeholder="••••••••" value={password} onChange={(e) => setPassword(e.target.value)} required /></div>
            </div>
            {error && <div className="bg-red-50 border border-red-200 text-red-700 text-xs px-3 py-2 rounded-lg">{error}</div>}
            <label className="flex items-center gap-2 text-sm"><input type="checkbox" className="rounded" /> Remember me</label>
            <Button variant="primary" size="lg" className="w-full" disabled={loading} type="submit">{loading ? <><Loader2 className="h-4 w-4 animate-spin" /> Signing in...</> : 'Sign in'}</Button>
          </form>

          <div className="my-6 flex items-center gap-3"><div className="flex-1 h-px bg-slate-200" /><span className="text-xs text-slate-500">OR</span><div className="flex-1 h-px bg-slate-200" /></div>
          <GoogleSignInButton text="signin_with" />

          <p className="text-center text-sm text-slate-600 mt-6">Don't have an account? <Link href="/register" className="font-semibold text-orange-600 hover:underline">Register</Link></p>
        </div>
      </div>
    </div>
  );
}
