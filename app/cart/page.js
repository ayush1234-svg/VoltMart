'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Minus, Plus, Trash2, ShoppingBag, Tag, ArrowRight, Loader2, MapPin, PlusCircle, X } from 'lucide-react';
import Navbar from '@/components/customer/Navbar';
import Footer from '@/components/customer/Footer';
import { Button, Input, Card, EmptyState, Badge } from '@/components/ui/atoms';
import { api, formatINR } from '@/lib/api';
import { useCart } from '@/lib/cart-context';
import { useAuth } from '@/lib/auth-context';

const emptyAddr = { label: 'Home', name: '', phone: '', line1: '', line2: '', city: '', state: '', pincode: '' };

export default function CartPage() {
  const { items, updateQty, remove, clear } = useCart();
  const { user } = useAuth();
  const router = useRouter();
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState('');
  const [addresses, setAddresses] = useState([]);
  const [selectedAddressId, setSelectedAddressId] = useState(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newAddr, setNewAddr] = useState(emptyAddr);

  useEffect(() => {
    if (!user) return;
    api.me().then((d) => {
      const list = d.user?.addresses || [];
      setAddresses(list);
      if (list.length) setSelectedAddressId(list[0]._id);
      else setShowAddForm(true);
    }).catch(() => {});
  }, [user]);

  const subtotal = items.reduce((s, i) => s + i.price * i.qty, 0);
  const discount = Math.round(subtotal * 0.05);
  const delivery = subtotal > 499 ? 0 : 99;
  const total = subtotal - discount + delivery;

  const saveAddress = async () => {
    if (!newAddr.line1 || !newAddr.city || !newAddr.pincode || !newAddr.name) {
      setError('Please fill in name, address, city, and pincode'); return;
    }
    try {
      setError('');
      const d = await api.addAddress(newAddr);
      setAddresses(d.addresses);
      setSelectedAddressId(d.addresses[d.addresses.length - 1]._id);
      setNewAddr(emptyAddr);
      setShowAddForm(false);
    } catch (e) { setError(e.message); }
  };

  const deleteAddress = async (id) => {
    try {
      const d = await api.deleteAddress(id);
      setAddresses(d.addresses);
      if (selectedAddressId === id) setSelectedAddressId(d.addresses[0]?._id || null);
    } catch (e) { setError(e.message); }
  };

  const checkout = async () => {
    if (!user) { router.push('/login?redirect=/cart'); return; }
    if (!items.length) return;
    const selectedAddress = addresses.find((a) => a._id === selectedAddressId);
    if (!selectedAddress) { setError('Please select or add a delivery address'); return; }
    setError(''); setProcessing(true);
    try {
      const orderRes = await api.createOrder({
        items: items.map((i) => ({ productId: i.id, quantity: i.qty })),
        address: selectedAddress,
        method: 'Razorpay',
      });
      const dbOrderId = orderRes.order.id;

      const pay = await api.createPaymentOrder(dbOrderId);

      if (typeof window === 'undefined' || !window.Razorpay) {
        throw new Error('Razorpay not loaded. Please refresh.');
      }
      const options = {
        key: pay.keyId, amount: pay.amount, currency: pay.currency,
        name: 'VoltMart', description: `Order ${pay.orderCode}`,
        order_id: pay.razorpayOrderId,
        prefill: { name: user.name, email: user.email, contact: user.phone || selectedAddress.phone || '' },
        theme: { color: '#0f172a' },
        handler: async (response) => {
          try {
            await api.verifyPayment({
              orderId: dbOrderId,
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
            });
            clear();
            router.push('/orders?paid=1');
          } catch (e) { setError('Payment verification failed: ' + e.message); }
        },
        modal: { ondismiss: () => setProcessing(false) },
      };
      const rzp = new window.Razorpay(options);
      rzp.on('payment.failed', (resp) => { setError('Payment failed: ' + (resp?.error?.description || 'Unknown')); setProcessing(false); });
      rzp.open();
    } catch (e) {
      setError(e.message); setProcessing(false);
    }
  };

  return (
    <div>
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-2">Shopping Cart</h1>
        <p className="text-slate-500 text-sm mb-8">{items.length} items in your cart</p>

        {items.length === 0 ? (
          <EmptyState icon={ShoppingBag} title="Your cart is empty" description="Looks like you haven't added anything yet." action={<Link href="/products"><Button variant="primary">Start Shopping</Button></Link>} />
        ) : (
          <div className="grid lg:grid-cols-[1fr_400px] gap-6">
            <div className="space-y-3">
              {items.map((it) => (
                <Card key={it.id} className="p-4">
                  <div className="flex gap-4">
                    <div className="h-24 w-24 rounded-xl overflow-hidden bg-slate-50 shrink-0">
                      <img src={it.image} alt={it.name} className="h-full w-full object-cover" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs text-slate-500">{it.brand}</p>
                      <Link href={`/products/${it.id}`} className="font-semibold hover:text-orange-600 line-clamp-1">{it.name}</Link>
                      <p className="text-xs text-emerald-600 mt-1">In Stock</p>
                      <div className="flex items-center justify-between mt-3">
                        <div className="flex items-center gap-1 border border-slate-200 rounded-lg">
                          <button onClick={() => updateQty(it.id, -1)} className="h-8 w-8 flex items-center justify-center hover:bg-slate-100"><Minus className="h-3 w-3" /></button>
                          <span className="w-8 text-center text-sm font-semibold">{it.qty}</span>
                          <button onClick={() => updateQty(it.id, 1)} className="h-8 w-8 flex items-center justify-center hover:bg-slate-100"><Plus className="h-3 w-3" /></button>
                        </div>
                        <div className="flex items-center gap-4">
                          <div className="text-right">
                            <div className="font-bold">{formatINR(it.price * it.qty)}</div>
                            {it.oldPrice > it.price && <div className="text-xs text-slate-400 line-through">{formatINR(it.oldPrice * it.qty)}</div>}
                          </div>
                          <button onClick={() => remove(it.id)} className="h-9 w-9 rounded-lg hover:bg-red-50 hover:text-red-600 flex items-center justify-center"><Trash2 className="h-4 w-4" /></button>
                        </div>
                      </div>
                    </div>
                  </div>
                </Card>
              ))}

              {user && (
                <Card className="p-5">
                  <div className="flex justify-between items-center mb-4"><h3 className="font-semibold flex items-center gap-2"><MapPin className="h-4 w-4" /> Delivery Address</h3><button onClick={() => setShowAddForm((v) => !v)} className="text-xs font-semibold text-orange-600 flex items-center gap-1"><PlusCircle className="h-4 w-4" /> {showAddForm ? 'Cancel' : 'Add New'}</button></div>
                  <div className="space-y-2">
                    {addresses.map((a) => (
                      <label key={a._id} className={`flex gap-3 items-start p-3 rounded-xl border cursor-pointer transition ${selectedAddressId === a._id ? 'border-orange-400 bg-orange-50' : 'border-slate-200 hover:border-slate-300'}`}>
                        <input type="radio" name="addr" checked={selectedAddressId === a._id} onChange={() => setSelectedAddressId(a._id)} className="mt-1 accent-orange-500" />
                        <div className="flex-1 text-sm">
                          <div className="flex items-center gap-2"><span className="font-semibold">{a.name}</span><Badge variant="info">{a.label}</Badge></div>
                          <p className="text-slate-600 mt-0.5">{a.line1}{a.line2 ? ', ' + a.line2 : ''}, {a.city}{a.state ? ', ' + a.state : ''} — {a.pincode}</p>
                          {a.phone && <p className="text-slate-500 text-xs mt-0.5">{a.phone}</p>}
                        </div>
                        <button type="button" onClick={(e) => { e.preventDefault(); deleteAddress(a._id); }} className="h-7 w-7 rounded-lg hover:bg-red-50 hover:text-red-600 flex items-center justify-center"><X className="h-3.5 w-3.5" /></button>
                      </label>
                    ))}
                  </div>
                  {showAddForm && (
                    <div className="mt-4 space-y-2 p-3 bg-slate-50 rounded-xl">
                      <div className="grid grid-cols-2 gap-2">
                        <Input placeholder="Full Name" value={newAddr.name} onChange={(e) => setNewAddr({...newAddr, name: e.target.value})} />
                        <Input placeholder="Phone" value={newAddr.phone} onChange={(e) => setNewAddr({...newAddr, phone: e.target.value})} />
                      </div>
                      <Input placeholder="Address Line 1" value={newAddr.line1} onChange={(e) => setNewAddr({...newAddr, line1: e.target.value})} />
                      <Input placeholder="Address Line 2 (optional)" value={newAddr.line2} onChange={(e) => setNewAddr({...newAddr, line2: e.target.value})} />
                      <div className="grid grid-cols-3 gap-2">
                        <Input placeholder="City" value={newAddr.city} onChange={(e) => setNewAddr({...newAddr, city: e.target.value})} />
                        <Input placeholder="State" value={newAddr.state} onChange={(e) => setNewAddr({...newAddr, state: e.target.value})} />
                        <Input placeholder="Pincode" value={newAddr.pincode} onChange={(e) => setNewAddr({...newAddr, pincode: e.target.value})} />
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <select value={newAddr.label} onChange={(e) => setNewAddr({...newAddr, label: e.target.value})} className="w-full px-3 py-2.5 rounded-lg border border-slate-200 text-sm bg-white"><option>Home</option><option>Office</option><option>Other</option></select>
                        <Button variant="primary" onClick={saveAddress}>Save Address</Button>
                      </div>
                    </div>
                  )}
                  {addresses.length === 0 && !showAddForm && <p className="text-sm text-slate-500 mt-2">No saved addresses. Click “Add New” to add one.</p>}
                </Card>
              )}
            </div>

            <div className="space-y-4">
              <Card className="p-5">
                <h3 className="font-semibold mb-3 flex items-center gap-2"><Tag className="h-4 w-4" /> Apply Coupon</h3>
                <div className="flex gap-2">
                  <Input placeholder="Enter coupon code" />
                  <Button variant="primary">Apply</Button>
                </div>
              </Card>

              <Card className="p-5">
                <h3 className="font-semibold mb-4">Order Summary</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between"><span className="text-slate-600">Subtotal ({items.length} items)</span><span className="font-medium">{formatINR(subtotal)}</span></div>
                  <div className="flex justify-between text-emerald-600"><span>Discount</span><span>- {formatINR(discount)}</span></div>
                  <div className="flex justify-between"><span className="text-slate-600">Delivery</span><span className="font-medium">{delivery === 0 ? 'FREE' : formatINR(delivery)}</span></div>
                  <div className="pt-3 border-t flex justify-between text-base"><span className="font-semibold">Total</span><span className="font-extrabold text-lg">{formatINR(total)}</span></div>
                </div>
                {error && <div className="mt-3 bg-red-50 border border-red-200 text-red-700 text-xs px-3 py-2 rounded-lg">{error}</div>}
                <Button variant="accent" size="lg" className="w-full mt-5" onClick={checkout} disabled={processing}>
                  {processing ? <><Loader2 className="h-4 w-4 animate-spin" /> Processing...</> : <>Proceed to Checkout <ArrowRight className="h-4 w-4" /></>}
                </Button>
                {!user && <p className="text-[11px] text-center text-orange-600 mt-2">You'll be asked to sign in</p>}
                <p className="text-[11px] text-center text-slate-500 mt-3">Safe and secure payment via Razorpay.</p>
              </Card>
            </div>
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
}
