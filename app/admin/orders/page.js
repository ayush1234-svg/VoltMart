'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import AdminShell from '@/components/admin/AdminShell';
import { Badge, Button, Skeleton } from '@/components/ui/atoms';
import { Eye, X } from 'lucide-react';
import { api, formatINR } from '@/lib/api';
import { useAuth } from '@/lib/auth-context';

const STATUSES = ['Pending','Confirmed','Packed','Out for Delivery','Delivered','Cancelled'];

export default function AdminOrdersPage() {
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('All');
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    if (authLoading) return;
    if (!user || user.role !== 'admin') { router.push('/admin/login'); return; }
    load();
  }, [user, authLoading]);

  const load = () => { setLoading(true); api.adminOrders().then((d) => setOrders(d.orders || [])).catch(()=>{}).finally(()=>setLoading(false)); };

  const changeStatus = async (id, orderStatus) => {
    try { await api.adminUpdateOrder(id, { orderStatus }); load(); } catch (e) { alert(e.message); }
  };

  const filtered = filter === 'All' ? orders : orders.filter((o) => o.delivery_status === filter);

  return (
    <AdminShell title="Orders" subtitle="Manage all customer orders">
      <div className="bg-white rounded-2xl border border-slate-200/70 shadow-sm overflow-x-auto">
        <div className="p-4 flex flex-wrap gap-2">
          {['All', ...STATUSES].map((s) => (
            <button key={s} onClick={() => setFilter(s)} className={`px-3 py-1.5 rounded-full text-xs font-semibold border ${filter === s ? 'bg-slate-900 text-white border-slate-900' : 'bg-white border-slate-200 hover:border-slate-400'}`}>{s}</button>
          ))}
        </div>
        <table className="w-full text-sm">
          <thead className="bg-slate-50 border-y border-slate-200">
            <tr className="text-left text-xs text-slate-500 uppercase tracking-wider">
              <th className="px-4 py-3">Order ID</th><th className="px-4 py-3">Customer</th><th className="px-4 py-3">Date</th><th className="px-4 py-3">Amount</th><th className="px-4 py-3">Payment</th><th className="px-4 py-3">Delivery</th><th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {loading ? Array.from({length:5}).map((_,i)=><tr key={i}><td colSpan="7" className="p-3"><Skeleton className="h-8" /></td></tr>) : filtered.length === 0 ? (
              <tr><td colSpan="7" className="py-8 text-center text-slate-400">No orders yet</td></tr>
            ) : filtered.map((o) => (
              <tr key={o.id} className="hover:bg-slate-50">
                <td className="px-4 py-3 font-mono text-xs font-semibold">{o.code || o.id.slice(0,8)}</td>
                <td className="px-4 py-3 font-medium">{o.customerName}</td>
                <td className="px-4 py-3 text-slate-500">{o.date}</td>
                <td className="px-4 py-3 font-bold">{formatINR(o.amount)}</td>
                <td className="px-4 py-3"><Badge variant={o.payment === 'Paid' ? 'success' : o.payment === 'Pending' ? 'warning' : 'danger'}>{o.payment}</Badge></td>
                <td className="px-4 py-3">
                  <select value={o.delivery_status} onChange={(e) => changeStatus(o.id, e.target.value)} className="px-2 py-1 rounded-md border border-slate-200 text-xs bg-white">
                    {STATUSES.map((s) => <option key={s}>{s}</option>)}
                  </select>
                </td>
                <td className="px-4 py-3"><Button size="sm" variant="outline" onClick={() => setSelected(o)}><Eye className="h-4 w-4" /> View</Button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={() => setSelected(null)} />
          <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-2xl p-6 max-h-[85vh] overflow-y-auto">
            <div className="flex justify-between items-start mb-4"><div><h3 className="text-lg font-bold">Order {selected.code}</h3><p className="text-xs text-slate-500 font-mono">{selected.id}</p></div><button onClick={() => setSelected(null)} className="p-2 hover:bg-slate-100 rounded-lg"><X className="h-5 w-5" /></button></div>
            <div className="grid grid-cols-2 gap-3 text-sm mb-4">
              <div><p className="text-xs text-slate-500">Customer</p><p className="font-semibold">{selected.customerName}</p><p className="text-slate-500 text-xs">{selected.customerEmail}</p></div>
              <div><p className="text-xs text-slate-500">Date</p><p className="font-medium">{selected.date}</p></div>
              <div><p className="text-xs text-slate-500">Payment</p><Badge variant={selected.payment === 'Paid' ? 'success' : 'warning'}>{selected.payment}</Badge></div>
              <div><p className="text-xs text-slate-500">Delivery Status</p><Badge>{selected.delivery_status}</Badge></div>
              <div><p className="text-xs text-slate-500">Method</p><p className="font-medium">{selected.method}</p></div>
              <div><p className="text-xs text-slate-500">Total</p><p className="font-bold text-lg">{formatINR(selected.amount)}</p></div>
            </div>
            {selected.address && <div className="bg-slate-50 rounded-xl p-3 text-sm mb-4"><p className="text-xs text-slate-500 uppercase tracking-wide mb-1">Delivery Address</p><p className="font-medium">{selected.address.name || selected.customerName}</p><p className="text-slate-600">{selected.address.line1}{selected.address.line2 ? ', ' + selected.address.line2 : ''}, {selected.address.city}{selected.address.state ? ', ' + selected.address.state : ''} — {selected.address.pincode}</p>{selected.address.phone && <p className="text-slate-500">{selected.address.phone}</p>}</div>}
            <p className="text-xs text-slate-500 uppercase tracking-wide mb-2">Items ({selected.items})</p>
            <div className="space-y-1 text-sm">{(selected.products || []).map((p, i) => <div key={i} className="px-3 py-2 bg-slate-50 rounded-lg">{p}</div>)}</div>
            <div className="mt-4 grid grid-cols-3 gap-2 text-xs">
              <div className="bg-slate-50 p-2 rounded"><p className="text-slate-500">Subtotal</p><p className="font-semibold">{formatINR(selected.subtotal)}</p></div>
              <div className="bg-emerald-50 p-2 rounded"><p className="text-slate-500">Discount</p><p className="font-semibold">-{formatINR(selected.discount)}</p></div>
              <div className="bg-slate-50 p-2 rounded"><p className="text-slate-500">Delivery</p><p className="font-semibold">{selected.delivery === 0 ? 'FREE' : formatINR(selected.delivery)}</p></div>
            </div>
            {selected.razorpayPaymentId && <p className="mt-4 text-xs text-slate-500">Razorpay Payment ID: <span className="font-mono">{selected.razorpayPaymentId}</span></p>}
          </div>
        </div>
      )}
    </AdminShell>
  );
}
