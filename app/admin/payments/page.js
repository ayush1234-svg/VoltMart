'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import AdminShell from '@/components/admin/AdminShell';
import { Badge, Card, Skeleton } from '@/components/ui/atoms';
import { IndianRupee, TrendingUp, CreditCard, Wallet } from 'lucide-react';
import { api, formatINR } from '@/lib/api';
import { useAuth } from '@/lib/auth-context';

export default function AdminPaymentsPage() {
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (authLoading) return;
    if (!user || user.role !== 'admin') { router.push('/admin/login'); return; }
    api.adminPayments().then((d) => setPayments(d.payments || [])).catch(()=>{}).finally(()=>setLoading(false));
  }, [user, authLoading]);

  const paid = payments.filter((p) => p.status === 'Paid').reduce((s, p) => s + p.amount, 0);
  const pending = payments.filter((p) => p.status === 'Pending').reduce((s, p) => s + p.amount, 0);
  const refunded = payments.filter((p) => p.status === 'Refunded').reduce((s, p) => s + p.amount, 0);

  return (
    <AdminShell title="Payments" subtitle="Track all transactions">
      <div className="grid sm:grid-cols-3 gap-4 mb-6">
        {[{ t: 'Total Received', v: paid, icon: IndianRupee, color: 'bg-emerald-500' },{ t: 'Pending', v: pending, icon: TrendingUp, color: 'bg-orange-500' },{ t: 'Refunded', v: refunded, icon: Wallet, color: 'bg-red-500' }].map((c) => (
          <Card key={c.t} className="p-5">
            <div className="flex items-center justify-between">
              <div><p className="text-sm text-slate-500">{c.t}</p><p className="text-2xl font-extrabold mt-1">{formatINR(c.v)}</p></div>
              <div className={`h-11 w-11 rounded-xl ${c.color} text-white flex items-center justify-center`}><c.icon className="h-5 w-5" /></div>
            </div>
          </Card>
        ))}
      </div>

      <div className="bg-white rounded-2xl border border-slate-200/70 shadow-sm overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 border-b border-slate-200">
            <tr className="text-left text-xs text-slate-500 uppercase tracking-wider">
              <th className="px-4 py-3">Transaction ID</th><th className="px-4 py-3">Order</th><th className="px-4 py-3">Customer</th><th className="px-4 py-3">Amount</th><th className="px-4 py-3">Method</th><th className="px-4 py-3">Status</th><th className="px-4 py-3">Date</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {loading ? Array.from({length:4}).map((_,i)=><tr key={i}><td colSpan="7" className="p-3"><Skeleton className="h-8" /></td></tr>) : payments.length === 0 ? (
              <tr><td colSpan="7" className="py-8 text-center text-slate-400">No payments yet</td></tr>
            ) : payments.map((p) => (
              <tr key={p.id} className="hover:bg-slate-50">
                <td className="px-4 py-3 font-mono text-xs">{p.id}</td>
                <td className="px-4 py-3 font-semibold">{(p.orderId || '').slice(0, 8)}</td>
                <td className="px-4 py-3">{p.customer}</td>
                <td className="px-4 py-3 font-bold">{formatINR(p.amount)}</td>
                <td className="px-4 py-3"><span className="inline-flex items-center gap-1 text-slate-700"><CreditCard className="h-3.5 w-3.5" /> {p.method}</span></td>
                <td className="px-4 py-3"><Badge variant={p.status === 'Paid' ? 'success' : p.status === 'Pending' ? 'warning' : 'danger'}>{p.status}</Badge></td>
                <td className="px-4 py-3 text-slate-500">{p.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </AdminShell>
  );
}
