import Link from 'next/link';
import Navbar from '@/components/customer/Navbar';
import Footer from '@/components/customer/Footer';
import { Card, Badge, Button } from '@/components/ui/atoms';
import { Package, Truck, CheckCircle2, Clock, XCircle, PackageCheck, ChevronRight } from 'lucide-react';
import { orders, formatINR } from '@/lib/dummy-data';

const statusMap = {
  'Pending':          { color: 'warning', icon: Clock },
  'Confirmed':        { color: 'info', icon: CheckCircle2 },
  'Packed':           { color: 'info', icon: PackageCheck },
  'Out for Delivery': { color: 'purple', icon: Truck },
  'Delivered':        { color: 'success', icon: CheckCircle2 },
  'Cancelled':        { color: 'danger', icon: XCircle },
};

export default function OrdersPage() {
  return (
    <div>
      <Navbar />
      <div className="max-w-5xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold">My Orders</h1>
        <p className="text-slate-500 text-sm mt-1">Track and manage your orders</p>

        <div className="mt-6 flex flex-wrap gap-2">
          {['All','Pending','Confirmed','Packed','Out for Delivery','Delivered','Cancelled'].map((f, i) => (
            <button key={f} className={`px-4 py-2 rounded-full text-sm font-medium border ${i===0 ? 'bg-slate-900 text-white border-slate-900' : 'bg-white border-slate-200 hover:border-slate-400'}`}>{f}</button>
          ))}
        </div>

        <div className="mt-6 space-y-4">
          {orders.map((o) => {
            const info = statusMap[o.delivery] || statusMap.Pending;
            const Icon = info.icon;
            return (
              <Card key={o.id} className="p-5" hover>
                <div className="flex flex-wrap justify-between gap-4 pb-4 border-b border-slate-100">
                  <div>
                    <p className="text-xs text-slate-500">ORDER PLACED</p>
                    <p className="font-medium text-sm mt-0.5">{o.date}</p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-500">TOTAL</p>
                    <p className="font-bold text-sm mt-0.5">{formatINR(o.amount)}</p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-500">ORDER ID</p>
                    <p className="font-mono text-xs mt-0.5">{o.id}</p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-500">STATUS</p>
                    <Badge variant={info.color} className="mt-0.5"><Icon className="h-3 w-3" /> {o.delivery}</Badge>
                  </div>
                </div>
                <div className="pt-4 flex flex-wrap justify-between items-center gap-3">
                  <div className="flex items-center gap-3">
                    <div className="h-14 w-14 rounded-xl bg-slate-100 flex items-center justify-center"><Package className="h-6 w-6 text-slate-500" /></div>
                    <div>
                      <p className="font-semibold text-sm">{o.products.join(', ')}</p>
                      <p className="text-xs text-slate-500 mt-0.5">{o.items} item(s) • {o.method}</p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm">Track</Button>
                    <Button variant="primary" size="sm">View Details <ChevronRight className="h-4 w-4" /></Button>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
      <Footer />
    </div>
  );
}
