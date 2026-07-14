import AdminShell from '@/components/admin/AdminShell';
import { Card, Badge } from '@/components/ui/atoms';
import { IndianRupee, ShoppingBag, Users, AlertTriangle, TrendingUp, TrendingDown, ArrowUpRight, Package } from 'lucide-react';
import { dashboardStats, orders, customers, inventoryData, revenueChart, formatINR } from '@/lib/dummy-data';

export default function DashboardPage() {
  const cards = [
    { title: 'Total Revenue', value: formatINR(dashboardStats.revenue), change: dashboardStats.revenueChange, icon: IndianRupee, color: 'bg-emerald-500' },
    { title: 'Orders', value: dashboardStats.orders.toLocaleString(), change: dashboardStats.ordersChange, icon: ShoppingBag, color: 'bg-blue-500' },
    { title: 'Customers', value: dashboardStats.customers.toLocaleString(), change: dashboardStats.customersChange, icon: Users, color: 'bg-purple-500' },
    { title: 'Low Stock', value: dashboardStats.lowStock, change: dashboardStats.lowStockChange, icon: AlertTriangle, color: 'bg-orange-500' },
  ];
  const max = Math.max(...revenueChart.map((r) => r.value));

  return (
    <AdminShell title="Dashboard" subtitle="Welcome back, here's your store today">
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {cards.map((c) => {
          const up = c.change >= 0;
          const Icon = c.icon;
          return (
            <Card key={c.title} className="p-5">
              <div className="flex items-start justify-between">
                <div className={`h-11 w-11 rounded-xl ${c.color} text-white flex items-center justify-center`}><Icon className="h-5 w-5" /></div>
                <span className={`flex items-center gap-0.5 text-xs font-semibold ${up ? 'text-emerald-600' : 'text-red-600'}`}>
                  {up ? <TrendingUp className="h-3.5 w-3.5" /> : <TrendingDown className="h-3.5 w-3.5" />} {Math.abs(c.change)}%
                </span>
              </div>
              <p className="text-sm text-slate-500 mt-4">{c.title}</p>
              <p className="text-2xl font-extrabold mt-1">{c.value}</p>
            </Card>
          );
        })}
      </div>

      <div className="mt-6 grid lg:grid-cols-3 gap-4">
        <Card className="lg:col-span-2 p-6">
          <div className="flex justify-between items-center mb-6">
            <div><h3 className="font-bold">Revenue Overview</h3><p className="text-xs text-slate-500">Last 6 months</p></div>
            <Badge variant="success">+12.5% growth</Badge>
          </div>
          <div className="flex items-end justify-between gap-3 h-56">
            {revenueChart.map((r) => (
              <div key={r.month} className="flex-1 flex flex-col items-center gap-2">
                <div className="text-xs font-semibold">{formatINR(r.value).replace('₹','₹')}</div>
                <div className="w-full rounded-t-lg bg-gradient-to-t from-orange-500 to-pink-500 relative group" style={{ height: `${(r.value / max) * 180}px` }}>
                  <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition rounded-t-lg" />
                </div>
                <div className="text-xs text-slate-500 font-medium">{r.month}</div>
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-bold">Recent Customers</h3>
            <a href="/admin/customers" className="text-xs font-semibold text-orange-600">View all</a>
          </div>
          <div className="space-y-3">
            {customers.slice(0, 5).map((c) => (
              <div key={c.id} className="flex items-center gap-3">
                <img src={c.avatar} alt={c.name} className="h-9 w-9 rounded-full" />
                <div className="flex-1 min-w-0"><p className="font-semibold text-sm truncate">{c.name}</p><p className="text-xs text-slate-500 truncate">{c.email}</p></div>
                <div className="text-right"><p className="text-sm font-bold">{formatINR(c.spending)}</p><p className="text-xs text-slate-500">{c.orders} orders</p></div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <div className="mt-6 grid lg:grid-cols-3 gap-4">
        <Card className="lg:col-span-2 p-6 overflow-x-auto">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-bold">Recent Orders</h3>
            <a href="/admin/orders" className="text-xs font-semibold text-orange-600">View all <ArrowUpRight className="h-3 w-3 inline" /></a>
          </div>
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-xs text-slate-500 uppercase tracking-wider">
                <th className="pb-3">Order</th><th className="pb-3">Customer</th><th className="pb-3">Amount</th><th className="pb-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {orders.slice(0, 6).map((o) => (
                <tr key={o.id}>
                  <td className="py-3 font-mono text-xs">{o.id}</td>
                  <td className="py-3 font-medium">{o.customerName}</td>
                  <td className="py-3 font-semibold">{formatINR(o.amount)}</td>
                  <td className="py-3"><Badge variant={o.delivery === 'Delivered' ? 'success' : o.delivery === 'Cancelled' ? 'danger' : 'info'}>{o.delivery}</Badge></td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>

        <Card className="p-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-bold">Low Stock Alert</h3>
            <Badge variant="warning">{inventoryData.filter((i) => i.status !== 'In Stock').length}</Badge>
          </div>
          <div className="space-y-3">
            {inventoryData.filter((i) => i.status !== 'In Stock').slice(0, 5).map((i) => (
              <div key={i.id} className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-lg bg-orange-50 flex items-center justify-center"><Package className="h-5 w-5 text-orange-600" /></div>
                <div className="flex-1 min-w-0"><p className="font-semibold text-sm truncate">{i.product}</p><p className="text-xs text-slate-500 capitalize">{i.category}</p></div>
                <div className="text-right"><p className="text-sm font-bold text-orange-600">{i.quantity}</p><p className="text-xs text-slate-500">left</p></div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </AdminShell>
  );
}
