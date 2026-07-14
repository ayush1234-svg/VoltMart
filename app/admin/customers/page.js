'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import AdminShell from '@/components/admin/AdminShell';
import { Badge, Input, Button, Skeleton } from '@/components/ui/atoms';
import { Search, Mail, Eye } from 'lucide-react';
import { api, formatINR } from '@/lib/api';
import { useAuth } from '@/lib/auth-context';

export default function AdminCustomersPage() {
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [q, setQ] = useState('');

  useEffect(() => {
    if (authLoading) return;
    if (!user || user.role !== 'admin') { router.push('/admin/login'); return; }
    api.adminCustomers().then((d) => setCustomers(d.customers || [])).catch(()=>{}).finally(()=>setLoading(false));
  }, [user, authLoading]);

  const filtered = customers.filter((c) => c.name.toLowerCase().includes(q.toLowerCase()) || c.email.toLowerCase().includes(q.toLowerCase()));

  return (
    <AdminShell title="Customers" subtitle="View and manage your customer base">
      <div className="bg-white rounded-2xl border border-slate-200/70 shadow-sm">
        <div className="p-4 flex flex-col sm:flex-row gap-3 justify-between">
          <div className="sm:w-80"><Input icon={Search} placeholder="Search customers..." value={q} onChange={(e) => setQ(e.target.value)} /></div>
          <Button variant="outline"><Mail className="h-4 w-4" /> Send Newsletter</Button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 border-y border-slate-200">
              <tr className="text-left text-xs text-slate-500 uppercase tracking-wider">
                <th className="px-4 py-3">Customer</th><th className="px-4 py-3">Email</th><th className="px-4 py-3">Phone</th><th className="px-4 py-3">Orders</th><th className="px-4 py-3">Spending</th><th className="px-4 py-3">Status</th><th className="px-4 py-3">Joined</th><th className="px-4 py-3">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {loading ? Array.from({length:5}).map((_,i)=><tr key={i}><td colSpan="8" className="p-3"><Skeleton className="h-8" /></td></tr>) : filtered.map((c) => (
                <tr key={c.id} className="hover:bg-slate-50">
                  <td className="px-4 py-3"><div className="flex items-center gap-2">{c.avatar ? <img src={c.avatar} className="h-9 w-9 rounded-full" alt="" /> : <div className="h-9 w-9 rounded-full bg-orange-100 text-orange-700 flex items-center justify-center text-xs font-bold">{c.name?.[0]}</div>}<span className="font-semibold">{c.name}</span></div></td>
                  <td className="px-4 py-3 text-slate-600">{c.email}</td>
                  <td className="px-4 py-3 text-slate-600">{c.phone}</td>
                  <td className="px-4 py-3 font-semibold">{c.orders}</td>
                  <td className="px-4 py-3 font-bold">{formatINR(c.spending)}</td>
                  <td className="px-4 py-3"><Badge variant={c.status === 'VIP' ? 'accent' : c.status === 'Active' ? 'success' : 'default'}>{c.status}</Badge></td>
                  <td className="px-4 py-3 text-slate-500 text-xs">{c.joined}</td>
                  <td className="px-4 py-3"><button className="h-8 w-8 rounded-lg hover:bg-slate-100 flex items-center justify-center"><Eye className="h-4 w-4" /></button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AdminShell>
  );
}
