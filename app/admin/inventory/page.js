'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import AdminShell from '@/components/admin/AdminShell';
import { Button, Badge, Skeleton } from '@/components/ui/atoms';
import { RefreshCcw, PackagePlus } from 'lucide-react';
import { api } from '@/lib/api';
import { useAuth } from '@/lib/auth-context';

export default function AdminInventoryPage() {
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (authLoading) return;
    if (!user || user.role !== 'admin') { router.push('/admin/login'); return; }
    load();
  }, [user, authLoading]);

  const load = () => { setLoading(true); api.adminInventory().then((d) => setItems(d.inventory || [])).catch(()=>{}).finally(()=>setLoading(false)); };

  const restock = async (id) => {
    const amt = parseInt(prompt('How many units to add?', '20') || '0');
    if (!amt) return;
    try { await api.adminUpdateInventory(id, { restock: amt }); load(); } catch (e) { alert(e.message); }
  };
  const update = async (id) => {
    const amt = parseInt(prompt('New stock quantity?', '20') || '');
    if (isNaN(amt)) return;
    try { await api.adminUpdateInventory(id, { quantity: amt }); load(); } catch (e) { alert(e.message); }
  };

  return (
    <AdminShell title="Inventory" subtitle="Track and manage stock levels">
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="bg-white rounded-2xl border border-slate-200/70 p-5"><p className="text-sm text-slate-500">Total Products</p><p className="text-2xl font-extrabold mt-1">{items.length}</p></div>
        <div className="bg-white rounded-2xl border border-slate-200/70 p-5"><p className="text-sm text-slate-500">Low Stock</p><p className="text-2xl font-extrabold mt-1 text-orange-600">{items.filter((i) => i.status === 'Low Stock').length}</p></div>
        <div className="bg-white rounded-2xl border border-slate-200/70 p-5"><p className="text-sm text-slate-500">Out of Stock</p><p className="text-2xl font-extrabold mt-1 text-red-600">{items.filter((i) => i.status === 'Out of Stock').length}</p></div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200/70 shadow-sm overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 border-b border-slate-200">
            <tr className="text-left text-xs text-slate-500 uppercase tracking-wider">
              <th className="px-4 py-3">Product</th><th className="px-4 py-3">Category</th><th className="px-4 py-3">Quantity</th><th className="px-4 py-3">Status</th><th className="px-4 py-3">Last Updated</th><th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {loading ? Array.from({length:5}).map((_,i)=><tr key={i}><td colSpan="6" className="p-3"><Skeleton className="h-8" /></td></tr>) : items.map((i) => (
              <tr key={i.id} className="hover:bg-slate-50">
                <td className="px-4 py-3 font-semibold">{i.product}</td>
                <td className="px-4 py-3 capitalize">{i.category}</td>
                <td className="px-4 py-3"><span className={`font-bold ${i.quantity < 15 ? 'text-orange-600' : ''}`}>{i.quantity}</span></td>
                <td className="px-4 py-3"><Badge variant={i.status === 'In Stock' ? 'success' : i.status === 'Low Stock' ? 'warning' : 'danger'}>{i.status}</Badge></td>
                <td className="px-4 py-3 text-slate-500">{i.updated}</td>
                <td className="px-4 py-3"><div className="flex gap-2"><Button size="sm" variant="outline" onClick={() => update(i.id)}><RefreshCcw className="h-3.5 w-3.5" /> Update</Button><Button size="sm" variant="primary" onClick={() => restock(i.id)}><PackagePlus className="h-3.5 w-3.5" /> Restock</Button></div></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </AdminShell>
  );
}
