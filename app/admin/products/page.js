'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import AdminShell from '@/components/admin/AdminShell';
import { Button, Input, Badge, Pagination, Modal, Skeleton } from '@/components/ui/atoms';
import { Search, Plus, Edit2, Trash2, Package } from 'lucide-react';
import { api, formatINR } from '@/lib/api';
import { useAuth } from '@/lib/auth-context';

export default function AdminProductsPage() {
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [q, setQ] = useState('');
  const [page, setPage] = useState(1);
  const [showModal, setShowModal] = useState(false);
  const [newProduct, setNewProduct] = useState({ name: '', brand: '', category: 'smartphones', price: '', stock: '', image: '', description: '' });
  const PS = 8;

  useEffect(() => {
    if (authLoading) return;
    if (!user || user.role !== 'admin') { router.push('/admin/login'); return; }
    load();
  }, [user, authLoading]);

  const load = () => {
    setLoading(true);
    api.listProducts().then((d) => setProducts(d.products || [])).catch(() => {}).finally(() => setLoading(false));
  };

  const filtered = products.filter((p) => p.name.toLowerCase().includes(q.toLowerCase()));
  const paged = filtered.slice((page-1)*PS, page*PS);
  const totalPages = Math.max(1, Math.ceil(filtered.length / PS));

  const addProduct = async () => {
    try {
      await api.adminCreateProduct({
        ...newProduct,
        price: parseInt(newProduct.price) || 0,
        oldPrice: parseInt(newProduct.price) || 0,
        stock: parseInt(newProduct.stock) || 0,
        image: newProduct.image || 'https://images.unsplash.com/photo-1592286927505-1def25115558?w=800',
        gallery: [newProduct.image || 'https://images.unsplash.com/photo-1592286927505-1def25115558?w=800'],
        rating: 4.5, reviews: 0, specs: {}, tags: ['new'],
      });
      setShowModal(false);
      setNewProduct({ name: '', brand: '', category: 'smartphones', price: '', stock: '', image: '', description: '' });
      load();
    } catch (e) { alert(e.message); }
  };

  const deleteProduct = async (id) => {
    if (!confirm('Archive this product?')) return;
    try { await api.adminDeleteProduct(id); load(); } catch (e) { alert(e.message); }
  };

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
              {loading ? Array.from({length:5}).map((_,i) => <tr key={i}><td colSpan="7" className="p-3"><Skeleton className="h-10" /></td></tr>) : paged.map((p) => (
                <tr key={p.id} className="hover:bg-slate-50">
                  <td className="px-4 py-3"><div className="flex items-center gap-3"><img src={p.image} className="h-11 w-11 rounded-lg object-cover" alt="" /><div><p className="font-semibold">{p.name}</p><p className="text-xs font-mono text-slate-500">{p.id.toUpperCase()}</p></div></div></td>
                  <td className="px-4 py-3 capitalize">{p.category}</td>
                  <td className="px-4 py-3">{p.brand}</td>
                  <td className="px-4 py-3 font-semibold">{formatINR(p.price)}</td>
                  <td className="px-4 py-3"><Badge variant={p.stock === 0 ? 'danger' : p.stock < 15 ? 'warning' : 'success'}>{p.stock}</Badge></td>
                  <td className="px-4 py-3">{p.rating}★</td>
                  <td className="px-4 py-3"><div className="flex gap-1"><button className="h-8 w-8 rounded-lg hover:bg-blue-50 hover:text-blue-600 flex items-center justify-center"><Edit2 className="h-4 w-4" /></button><button onClick={() => deleteProduct(p.id)} className="h-8 w-8 rounded-lg hover:bg-red-50 hover:text-red-600 flex items-center justify-center"><Trash2 className="h-4 w-4" /></button></div></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="p-4"><Pagination page={page} total={totalPages} onChange={setPage} /></div>
      </div>

      <Modal open={showModal} onClose={() => setShowModal(false)} title="Add New Product">
        <div className="space-y-3">
          <Input placeholder="Product Name" value={newProduct.name} onChange={(e) => setNewProduct({...newProduct, name: e.target.value})} />
          <div className="grid grid-cols-2 gap-3"><Input placeholder="Brand" value={newProduct.brand} onChange={(e) => setNewProduct({...newProduct, brand: e.target.value})} /><Input placeholder="Category (smartphones, laptops...)" value={newProduct.category} onChange={(e) => setNewProduct({...newProduct, category: e.target.value})} /></div>
          <div className="grid grid-cols-2 gap-3"><Input placeholder="Price" type="number" value={newProduct.price} onChange={(e) => setNewProduct({...newProduct, price: e.target.value})} /><Input placeholder="Stock" type="number" value={newProduct.stock} onChange={(e) => setNewProduct({...newProduct, stock: e.target.value})} /></div>
          <Input placeholder="Image URL" value={newProduct.image} onChange={(e) => setNewProduct({...newProduct, image: e.target.value})} />
          <textarea placeholder="Description" rows={3} className="w-full px-4 py-2 rounded-lg border border-slate-200 text-sm" value={newProduct.description} onChange={(e) => setNewProduct({...newProduct, description: e.target.value})} />
          <div className="flex gap-2 justify-end"><Button variant="outline" onClick={() => setShowModal(false)}>Cancel</Button><Button variant="primary" onClick={addProduct}><Package className="h-4 w-4" /> Add Product</Button></div>
        </div>
      </Modal>
    </AdminShell>
  );
}
