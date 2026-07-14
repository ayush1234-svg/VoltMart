'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { User, Mail, Lock, Zap, Loader2 } from 'lucide-react';
import { Button, Input } from '@/components/ui/atoms';
import { useAuth } from '@/lib/auth-context';
import GoogleSignInButton from '@/components/customer/GoogleSignInButton';

export default function RegisterPage() {
  const [form, setForm] = useState({ name: '', email: '', password: '', confirmPassword: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const router = useRouter();
  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const submit = async (e) => {
    e.preventDefault(); setError('');
    if (form.password !== form.confirmPassword) { setError('Passwords do not match'); return; }
    if (form.password.length < 6) { setError('Password must be at least 6 characters'); return; }
    setLoading(true);
    try { await register({ name: form.name, email: form.email, password: form.password }); router.push('/'); }
    catch (err) { setError(err.message); }
    finally { setLoading(false); }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-slate-50">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8">
        <Link href="/" className="flex items-center gap-2 mb-6">
          <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-orange-500 to-pink-600 flex items-center justify-center"><Zap className="h-5 w-5 text-white" fill="white" /></div>
          <span className="font-extrabold text-lg">VoltMart</span>
        </Link>
        <h2 className="text-2xl font-bold">Create your account</h2>
        <p className="text-sm text-slate-500 mt-1">Join VoltMart and shop the best electronics</p>
        <form className="mt-6 space-y-4" onSubmit={submit}>
          <div><label className="text-xs font-medium text-slate-500 uppercase tracking-wide">Full Name</label><div className="mt-1.5"><Input icon={User} placeholder="Rohit Sharma" value={form.name} onChange={(e) => set('name', e.target.value)} required /></div></div>
          <div><label className="text-xs font-medium text-slate-500 uppercase tracking-wide">Email</label><div className="mt-1.5"><Input icon={Mail} type="email" placeholder="you@example.com" value={form.email} onChange={(e) => set('email', e.target.value)} required /></div></div>
          <div><label className="text-xs font-medium text-slate-500 uppercase tracking-wide">Password</label><div className="mt-1.5"><Input icon={Lock} type="password" placeholder="At least 6 characters" value={form.password} onChange={(e) => set('password', e.target.value)} required /></div></div>
          <div><label className="text-xs font-medium text-slate-500 uppercase tracking-wide">Confirm Password</label><div className="mt-1.5"><Input icon={Lock} type="password" placeholder="Re-enter password" value={form.confirmPassword} onChange={(e) => set('confirmPassword', e.target.value)} required /></div></div>
          {error && <div className="bg-red-50 border border-red-200 text-red-700 text-xs px-3 py-2 rounded-lg">{error}</div>}
          <label className="flex items-start gap-2 text-xs text-slate-600"><input type="checkbox" className="rounded mt-0.5" required /> I agree to the <a href="#" className="text-orange-600 underline">Terms</a> and <a href="#" className="text-orange-600 underline">Privacy Policy</a></label>
          <Button variant="primary" size="lg" className="w-full" disabled={loading} type="submit">{loading ? <><Loader2 className="h-4 w-4 animate-spin" /> Creating...</> : 'Create Account'}</Button>
        </form>
        <div className="my-5 flex items-center gap-3"><div className="flex-1 h-px bg-slate-200" /><span className="text-xs text-slate-500">OR</span><div className="flex-1 h-px bg-slate-200" /></div>
        <GoogleSignInButton text="signup_with" />
        <p className="text-center text-sm text-slate-600 mt-6">Already have an account? <Link href="/login" className="font-semibold text-orange-600 hover:underline">Sign in</Link></p>
      </div>
    </div>
  );
}
