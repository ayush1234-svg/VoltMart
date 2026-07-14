import AdminShell from '@/components/admin/AdminShell';
import { Badge, Button } from '@/components/ui/atoms';
import { Eye } from 'lucide-react';
import { orders, formatINR } from '@/lib/dummy-data';

export default function AdminOrdersPage() {
  return (
    <AdminShell title="Orders" subtitle="Manage all customer orders">
      <div className="bg-white rounded-2xl border border-slate-200/70 shadow-sm overflow-x-auto">
        <div className="p-4 flex flex-wrap gap-2">
          {['All','Pending','Confirmed','Packed','Out for Delivery','Delivered','Cancelled'].map((s, i) => (
            <button key={s} className={`px-3 py-1.5 rounded-full text-xs font-semibold border ${i===0 ? 'bg-slate-900 text-white border-slate-900' : 'bg-white border-slate-200 hover:border-slate-400'}`}>{s}</button>
          ))}
        </div>
        <table className="w-full text-sm">
          <thead className="bg-slate-50 border-y border-slate-200">
            <tr className="text-left text-xs text-slate-500 uppercase tracking-wider">
              <th className="px-4 py-3">Order ID</th><th className="px-4 py-3">Customer</th><th className="px-4 py-3">Date</th><th className="px-4 py-3">Amount</th><th className="px-4 py-3">Payment</th><th className="px-4 py-3">Delivery</th><th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {orders.map((o) => (
              <tr key={o.id} className="hover:bg-slate-50">
                <td className="px-4 py-3 font-mono text-xs font-semibold">{o.id}</td>
                <td className="px-4 py-3 font-medium">{o.customerName}</td>
                <td className="px-4 py-3 text-slate-500">{o.date}</td>
                <td className="px-4 py-3 font-bold">{formatINR(o.amount)}</td>
                <td className="px-4 py-3"><Badge variant={o.payment === 'Paid' ? 'success' : o.payment === 'Pending' ? 'warning' : 'danger'}>{o.payment}</Badge></td>
                <td className="px-4 py-3">
                  <select defaultValue={o.delivery} className="px-2 py-1 rounded-md border border-slate-200 text-xs bg-white">
                    {['Pending','Confirmed','Packed','Out for Delivery','Delivered','Cancelled'].map((s) => <option key={s}>{s}</option>)}
                  </select>
                </td>
                <td className="px-4 py-3"><Button size="sm" variant="outline"><Eye className="h-4 w-4" /> View</Button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </AdminShell>
  );
}
