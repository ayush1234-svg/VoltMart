'use client';
import Link from 'next/link';
import { Mail, Lock, Zap } from 'lucide-react';
import { Button, Input } from '@/components/ui/atoms';

export default function LoginPage() {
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

          <form className="mt-6 space-y-4">
            <div>
              <label className="text-xs font-medium text-slate-500 uppercase tracking-wide">Email</label>
              <div className="mt-1.5"><Input icon={Mail} type="email" placeholder="you@example.com" /></div>
            </div>
            <div>
              <div className="flex justify-between"><label className="text-xs font-medium text-slate-500 uppercase tracking-wide">Password</label><Link href="/forgot-password" className="text-xs text-orange-600 hover:underline">Forgot?</Link></div>
              <div className="mt-1.5"><Input icon={Lock} type="password" placeholder="••••••••" /></div>
            </div>
            <label className="flex items-center gap-2 text-sm"><input type="checkbox" className="rounded" /> Remember me</label>
            <Button variant="primary" size="lg" className="w-full">Sign in</Button>
          </form>

          <div className="my-6 flex items-center gap-3"><div className="flex-1 h-px bg-slate-200" /><span className="text-xs text-slate-500">OR</span><div className="flex-1 h-px bg-slate-200" /></div>
          <button className="w-full flex items-center justify-center gap-3 px-4 py-2.5 border border-slate-200 rounded-lg text-sm font-medium hover:bg-slate-50">
            <svg className="h-5 w-5" viewBox="0 0 24 24"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg>
            Continue with Google
          </button>

          <p className="text-center text-sm text-slate-600 mt-6">Don't have an account? <Link href="/register" className="font-semibold text-orange-600 hover:underline">Register</Link></p>
        </div>
      </div>
    </div>
  );
}
