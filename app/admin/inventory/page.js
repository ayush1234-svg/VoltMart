'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import AdminShell from '@/components/admin/AdminShell';
import { Button, Badge, Skeleton, Modal, Input } from '@/components/ui/atoms';
import { RefreshCcw, PackagePlus, Plus, Edit2, Trash2, Package } from 'lucide-react';
import { api, formatINR } from '@/lib/api';
import { useAuth } from '@/lib/auth-context';

const emptyProduct = { name: '', brand: '', category: 'smartphones', price: '', stock: '', image: '', description: '' };

export default function AdminInventoryPage() {
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();
  const [items, setItems] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyProduct);

  useEffect(() => {
    if (authLoading) return;
    if (!user || user.role !== 'admin') { router.push('/admin/login'); return; }
    load();
  }, [user, authLoading]);

  const load = async () => {
    setLoading(true);
    try {
      const [inv, prods] = await Promise.all([api.adminInventory(), api.listProducts()]);
      setItems(inv.inventory || []);
      setProducts(prods.products || []);
    } catch {} finally { setLoading(false); }
  };

  const productMap = Object.fromEntries(products.map((p) => [p.id, p]));

  const openAdd = () => { setEditingId(null); setForm(emptyProduct); setShowModal(true); };
  const openEdit = (id) => {
    const p = productMap[id]; if (!p) return;
    setEditingId(id);
    setForm({ name: p.name || '', brand: p.brand || '', category: p.category || 'smartphones', price: p.price || '', stock: p.stock || '', image: p.image || '', description: p.description || '' });
    setShowModal(true);
  };
  const saveProduct = async () => {
    try {
      const payload = {
        name: form.name, brand: form.brand, category: form.category, description: form.description,
        price: parseInt(form.price) || 0,
        stock: parseInt(form.stock) || 0,
        image: form.image || 'https://images.unsplash.com/photo-1592286927505-1def25115558?w=800',
      };
      if (editingId) {
        await api.adminUpdateProduct(editingId, payload);
      } else {
        await api.adminCreateProduct({ ...payload, oldPrice: payload.price, gallery: [payload.image], rating: 4.5, reviews: 0, specs: {}, tags: ['new'] });
      }
      setShowModal(false); setForm(emptyProduct); setEditingId(null);
      load();
    } catch (e) { alert(e.message); }
  };
  const deleteProduct = async (id) => {
    if (!confirm('Delete/archive this product?')) return;
    try { await api.adminDeleteProduct(id); load(); } catch (e) { alert(e.message); }
  };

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
    <AdminShell title="Inventory" subtitle="Track stock and manage the product catalog">
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="bg-white rounded-2xl border border-slate-200/70 p-5"><p className="text-sm text-slate-500">Total Products</p><p className="text-2xl font-extrabold mt-1">{items.length}</p></div>
        <div className="bg-white rounded-2xl border border-slate-200/70 p-5"><p className="text-sm text-slate-500">Low Stock</p><p className="text-2xl font-extrabold mt-1 text-orange-600">{items.filter((i) => i.status === 'Low Stock').length}</p></div>
        <div className="bg-white rounded-2xl border border-slate-200/70 p-5"><p className="text-sm text-slate-500">Out of Stock</p><p className="text-2xl font-extrabold mt-1 text-red-600">{items.filter((i) => i.status === 'Out of Stock').length}</p></div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200/70 shadow-sm">
        <div className="p-4 flex flex-col sm:flex-row gap-3 justify-between items-center">
          <h3 className="font-semibold">Products & Stock</h3>
          <Button variant="primary" onClick={openAdd}><Plus className="h-4 w-4" /> Add Product</Button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 border-y border-slate-200">
              <tr className="text-left text-xs text-slate-500 uppercase tracking-wider">
                <th className="px-4 py-3">Product</th><th className="px-4 py-3">Category</th><th className="px-4 py-3">Price</th><th className="px-4 py-3">Quantity</th><th className="px-4 py-3">Status</th><th className="px-4 py-3">Last Updated</th><th className="px-4 py-3">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {loading ? Array.from({length:5}).map((_,i)=><tr key={i}><td colSpan="7" className="p-3"><Skeleton className="h-8" /></td></tr>) : items.map((i) => {
                const p = productMap[i.id];
                return (
                  <tr key={i.id} className="hover:bg-slate-50">
                    <td className="px-4 py-3"><div className="flex items-center gap-3">{p?.image && <img src={p.image} className="h-10 w-10 rounded-lg object-cover" alt="" />}<div><p className="font-semibold">{i.product}</p><p className="text-xs font-mono text-slate-500">{i.id.toUpperCase()}</p></div></div></td>
                    <td className="px-4 py-3 capitalize">{i.category}</td>
                    <td className="px-4 py-3 font-semibold">{p ? formatINR(p.price) : '-'}</td>
                    <td className="px-4 py-3"><span className={`font-bold ${i.quantity < 15 ? 'text-orange-600' : ''}`}>{i.quantity}</span></td>
                    <td className="px-4 py-3"><Badge variant={i.status === 'In Stock' ? 'success' : i.status === 'Low Stock' ? 'warning' : 'danger'}>{i.status}</Badge></td>
                    <td className="px-4 py-3 text-slate-500">{i.updated}</td>
                    <td className="px-4 py-3">
                      <div className="flex gap-1 flex-wrap">
                        <button onClick={() => update(i.id)} title="Update stock" className="h-8 w-8 rounded-lg hover:bg-slate-100 flex items-center justify-center"><RefreshCcw className="h-4 w-4" /></button>
                        <button onClick={() => restock(i.id)} title="Restock" className="h-8 w-8 rounded-lg hover:bg-emerald-50 hover:text-emerald-600 flex items-center justify-center"><PackagePlus className="h-4 w-4" /></button>
                        <button onClick={() => openEdit(i.id)} title="Edit product" className="h-8 w-8 rounded-lg hover:bg-blue-50 hover:text-blue-600 flex items-center justify-center"><Edit2 className="h-4 w-4" /></button>
                        <button onClick={() => deleteProduct(i.id)} title="Delete product" className="h-8 w-8 rounded-lg hover:bg-red-50 hover:text-red-600 flex items-center justify-center"><Trash2 className="h-4 w-4" /></button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      <Modal open={showModal} onClose={() => setShowModal(false)} title={editingId ? 'Edit Product' : 'Add New Product'}>
        <div className="space-y-3">
          <Input placeholder="Product Name" value={form.name} onChange={(e) => setForm({...form, name: e.target.value})} />
          <div className="grid grid-cols-2 gap-3"><Input placeholder="Brand" value={form.brand} onChange={(e) => setForm({...form, brand: e.target.value})} /><Input placeholder="Category (smartphones, laptops...)" value={form.category} onChange={(e) => setForm({...form, category: e.target.value})} /></div>
          <div className="grid grid-cols-2 gap-3"><Input placeholder="Price" type="number" value={form.price} onChange={(e) => setForm({...form, price: e.target.value})} /><Input placeholder="Stock" type="number" value={form.stock} onChange={(e) => setForm({...form, stock: e.target.value})} /></div>
          <Input placeholder="Image URL" value={form.image} onChange={(e) => setForm({...form, image: e.target.value})} />
          <textarea placeholder="Description" rows={3} className="w-full px-4 py-2 rounded-lg border border-slate-200 text-sm" value={form.description} onChange={(e) => setForm({...form, description: e.target.value})} />
          <div className="flex gap-2 justify-end"><Button variant="outline" onClick={() => setShowModal(false)}>Cancel</Button><Button variant="primary" onClick={saveProduct}><Package className="h-4 w-4" /> {editingId ? 'Save Changes' : 'Add Product'}</Button></div>
        </div>
      </Modal>
    </AdminShell>
  );
}
