'use client';
import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Navbar from '@/components/customer/Navbar';
import Footer from '@/components/customer/Footer';
import { Card, Badge, Button, EmptyState, Skeleton } from '@/components/ui/atoms';
import { Package, Truck, CheckCircle2, Clock, XCircle, PackageCheck, ChevronRight, ShoppingBag } from 'lucide-react';
import { api, formatINR } from '@/lib/api';
import { useAuth } from '@/lib/auth-context';
import Link from 'next/link';

const statusMap = {
  'Pending':          { color: 'warning', icon: Clock },
  'Confirmed':        { color: 'info', icon: CheckCircle2 },
  'Packed':           { color: 'info', icon: PackageCheck },
  'Out for Delivery': { color: 'purple', icon: Truck },
  'Delivered':        { color: 'success', icon: CheckCircle2 },
  'Cancelled':        { color: 'danger', icon: XCircle },
};

export default function OrdersPage() {
  const { user, loading: authLoading } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('All');
  const [selected, setSelected] = useState(null);
  const params = useSearchParams();
  const showPaidBanner = params.get('paid') === '1';

  useEffect(() => {
    if (authLoading) return;
    if (!user) { setLoading(false); return; }
    api.myOrders().then((d) => setOrders(d.orders || [])).catch(() => setOrders([])).finally(() => setLoading(false));
  }, [user, authLoading]);

  const filtered = filter === 'All' ? orders : orders.filter((o) => o.delivery_status === filter);

  return (
    <div>
      <Navbar />
      <div className="max-w-5xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold">My Orders</h1>
        <p className="text-slate-500 text-sm mt-1">Track and manage your orders</p>

        {showPaidBanner && (
          <div className="mt-4 bg-emerald-50 border border-emerald-200 text-emerald-700 rounded-xl px-4 py-3 flex items-center gap-3">
            <CheckCircle2 className="h-5 w-5" /> <div><div className="font-semibold">Payment successful!</div><div className="text-xs">Your order has been placed and is being processed.</div></div>
          </div>
        )}

        <div className="mt-6 flex flex-wrap gap-2">
          {['All','Pending','Confirmed','Packed','Out for Delivery','Delivered','Cancelled'].map((f) => (
            <button key={f} onClick={() => setFilter(f)} className={`px-4 py-2 rounded-full text-sm font-medium border ${filter === f ? 'bg-slate-900 text-white border-slate-900' : 'bg-white border-slate-200 hover:border-slate-400'}`}>{f}</button>
          ))}
        </div>

        {!user && !authLoading ? (
          <EmptyState icon={ShoppingBag} title="Sign in to see your orders" description="Log in to track your recent purchases." action={<Link href="/login?redirect=/orders"><Button variant="primary">Sign in</Button></Link>} />
        ) : loading ? (
          <div className="mt-6 space-y-4">{Array.from({ length: 3 }).map((_, i) => <Skeleton key={i} className="h-40 rounded-2xl" />)}</div>
        ) : filtered.length === 0 ? (
          <EmptyState icon={ShoppingBag} title="No orders yet" description="Start shopping to see your orders here." action={<Link href="/products"><Button variant="primary">Browse products</Button></Link>} />
        ) : (
          <div className="mt-6 space-y-4">
            {filtered.map((o) => {
              const info = statusMap[o.delivery_status] || statusMap.Pending;
              const Icon = info.icon;
              return (
                <Card key={o.id} className="p-5" hover>
                  <div className="flex flex-wrap justify-between gap-4 pb-4 border-b border-slate-100">
                    <div><p className="text-xs text-slate-500">ORDER PLACED</p><p className="font-medium text-sm mt-0.5">{o.date}</p></div>
                    <div><p className="text-xs text-slate-500">TOTAL</p><p className="font-bold text-sm mt-0.5">{formatINR(o.amount)}</p></div>
                    <div><p className="text-xs text-slate-500">ORDER ID</p><p className="font-mono text-xs mt-0.5">{o.code || o.id.slice(0, 8)}</p></div>
                    <div><p className="text-xs text-slate-500">STATUS</p><Badge variant={info.color} className="mt-0.5"><Icon className="h-3 w-3" /> {o.delivery_status}</Badge></div>
                  </div>
                  <div className="pt-4 flex flex-wrap justify-between items-center gap-3">
                    <div className="flex items-center gap-3">
                      <div className="h-14 w-14 rounded-xl bg-slate-100 flex items-center justify-center"><Package className="h-6 w-6 text-slate-500" /></div>
                      <div>
                        <p className="font-semibold text-sm">{(o.products || []).join(', ')}</p>
                        <p className="text-xs text-slate-500 mt-0.5">{o.items} item(s) • {o.method} • {o.payment}</p>
                      </div>
                    </div>
                    <Button variant="primary" size="sm" onClick={() => setSelected(o)}>View Details <ChevronRight className="h-4 w-4" /></Button>
                  </div>
                </Card>
              );
            })}
          </div>
        )}
      </div>

      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={() => setSelected(null)} />
          <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-2xl p-6 max-h-[85vh] overflow-y-auto">
            <div className="flex justify-between items-start mb-4"><div><h3 className="text-lg font-bold">Order {selected.code}</h3><p className="text-xs text-slate-500">Placed on {selected.date}</p></div><button onClick={() => setSelected(null)} className="p-2 hover:bg-slate-100 rounded-lg"><XCircle className="h-5 w-5" /></button></div>
            <div className="grid grid-cols-2 gap-3 text-sm mb-4"><div><p className="text-xs text-slate-500">Payment</p><Badge variant={selected.payment === 'Paid' ? 'success' : 'warning'}>{selected.payment}</Badge></div><div><p className="text-xs text-slate-500">Delivery Status</p><Badge variant={statusMap[selected.delivery_status]?.color}>{selected.delivery_status}</Badge></div><div><p className="text-xs text-slate-500">Method</p><p className="font-medium">{selected.method}</p></div><div><p className="text-xs text-slate-500">Total</p><p className="font-bold">{formatINR(selected.amount)}</p></div></div>
            {selected.address && <div className="bg-slate-50 rounded-xl p-3 text-sm mb-4"><p className="text-xs text-slate-500 uppercase tracking-wide mb-1">Delivery Address</p><p className="font-medium">{selected.address.name}</p><p className="text-slate-600">{selected.address.line1}{selected.address.line2 ? ', ' + selected.address.line2 : ''}, {selected.address.city}, {selected.address.state} — {selected.address.pincode}</p><p className="text-slate-500">{selected.address.phone}</p></div>}
            <p className="text-xs text-slate-500 uppercase tracking-wide mb-2">Items ({selected.items})</p>
            <ul className="text-sm space-y-1">{(selected.products || []).map((p, i) => <li key={i} className="flex justify-between"><span>{p}</span></li>)}</ul>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}
