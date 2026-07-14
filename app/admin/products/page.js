'use client';
import { useState } from 'react';
import AdminShell from '@/components/admin/AdminShell';
import { Button, Input, Badge, Pagination, Modal } from '@/components/ui/atoms';
import { Search, Plus, Edit2, Trash2, Package } from 'lucide-react';
import { products, formatINR } from '@/lib/dummy-data';

export default function AdminProductsPage() {
  const [q, setQ] = useState('');
  const [page, setPage] = useState(1);
  const [showModal, setShowModal] = useState(false);
  const PS = 8;
  const filtered = products.filter((p) => p.name.toLowerCase().includes(q.toLowerCase()));
  const paged = filtered.slice((page-1)*PS, page*PS);
  const totalPages = Math.max(1, Math.ceil(filtered.length / PS));

  return (
    <AdminShell title="Products" subtitle="Manage your product catalog">
      <div className="bg-white rounded-2xl border border-slate-200/70 shadow-sm">
        <div className="p-4 flex flex-col sm:flex-row gap-3 justify-between">
          <div className="sm:w-80"><Input icon={Search} placeholder="Search products..." value={q} onChange={(e) => setQ(e.target.value)} /></div>
          <Button variant="primary" onClick={() => setShowModal(true)}><Plus className="h-4 w-4" /> Add Product</Button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 border-y border-slate-200">
              <tr className="text-left text-xs text-slate-500 uppercase tracking-wider">
                <th className="px-4 py-3">Product</th><th className="px-4 py-3">Category</th><th className="px-4 py-3">Brand</th><th className="px-4 py-3">Price</th><th className="px-4 py-3">Stock</th><th className="px-4 py-3">Rating</th><th className="px-4 py-3">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {paged.map((p) => (
                <tr key={p.id} className="hover:bg-slate-50">
                  <td className="px-4 py-3"><div className="flex items-center gap-3"><img src={p.image} className="h-11 w-11 rounded-lg object-cover" alt="" /><div><p className="font-semibold">{p.name}</p><p className="text-xs font-mono text-slate-500">{p.id.toUpperCase()}</p></div></div></td>
                  <td className="px-4 py-3 capitalize">{p.category}</td>
                  <td className="px-4 py-3">{p.brand}</td>
                  <td className="px-4 py-3 font-semibold">{formatINR(p.price)}</td>
                  <td className="px-4 py-3"><Badge variant={p.stock < 15 ? 'warning' : 'success'}>{p.stock}</Badge></td>
                  <td className="px-4 py-3">{p.rating}★</td>
                  <td className="px-4 py-3"><div className="flex gap-1"><button className="h-8 w-8 rounded-lg hover:bg-blue-50 hover:text-blue-600 flex items-center justify-center"><Edit2 className="h-4 w-4" /></button><button className="h-8 w-8 rounded-lg hover:bg-red-50 hover:text-red-600 flex items-center justify-center"><Trash2 className="h-4 w-4" /></button></div></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="p-4"><Pagination page={page} total={totalPages} onChange={setPage} /></div>
      </div>

      <Modal open={showModal} onClose={() => setShowModal(false)} title="Add New Product">
        <div className="space-y-3">
          <Input placeholder="Product Name" />
          <div className="grid grid-cols-2 gap-3"><Input placeholder="Brand" /><Input placeholder="Category" /></div>
          <div className="grid grid-cols-2 gap-3"><Input placeholder="Price" type="number" /><Input placeholder="Stock" type="number" /></div>
          <textarea placeholder="Description" rows={3} className="w-full px-4 py-2 rounded-lg border border-slate-200 text-sm" />
          <div className="flex gap-2 justify-end"><Button variant="outline" onClick={() => setShowModal(false)}>Cancel</Button><Button variant="primary"><Package className="h-4 w-4" /> Add Product</Button></div>
        </div>
      </Modal>
    </AdminShell>
  );
}
