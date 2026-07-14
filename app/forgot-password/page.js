'use client';
import Link from 'next/link';
import { Mail, ArrowLeft, Zap } from 'lucide-react';
import { Button, Input } from '@/components/ui/atoms';

export default function ForgotPasswordPage() {
  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-slate-50">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8">
        <Link href="/" className="flex items-center gap-2 mb-6">
          <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-orange-500 to-pink-600 flex items-center justify-center"><Zap className="h-5 w-5 text-white" fill="white" /></div>
          <span className="font-extrabold text-lg">VoltMart</span>
        </Link>
        <h2 className="text-2xl font-bold">Forgot Password?</h2>
        <p className="text-sm text-slate-500 mt-1">Enter your email and we'll send you a reset link</p>
        <form className="mt-6 space-y-4">
          <div><label className="text-xs font-medium text-slate-500 uppercase tracking-wide">Email</label><div className="mt-1.5"><Input icon={Mail} type="email" placeholder="you@example.com" /></div></div>
          <Button variant="primary" size="lg" className="w-full">Send Reset Link</Button>
        </form>
        <Link href="/login" className="mt-6 flex items-center justify-center gap-2 text-sm text-slate-600 hover:text-slate-900"><ArrowLeft className="h-4 w-4" /> Back to Login</Link>
      </div>
    </div>
  );
}
