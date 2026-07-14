'use client';
import { useState } from 'react';
import Link from 'next/link';
import { Minus, Plus, Trash2, ShoppingBag, Tag, ArrowRight } from 'lucide-react';
import Navbar from '@/components/customer/Navbar';
import Footer from '@/components/customer/Footer';
import { Button, Input, Card, EmptyState } from '@/components/ui/atoms';
import { products, formatINR } from '@/lib/dummy-data';

export default function CartPage() {
  const [items, setItems] = useState([
    { ...products[0], qty: 1 },
    { ...products[4], qty: 2 },
    { ...products[6], qty: 1 },
  ]);

  const subtotal = items.reduce((s, i) => s + i.price * i.qty, 0);
  const discount = Math.round(subtotal * 0.05);
  const delivery = subtotal > 499 ? 0 : 99;
  const total = subtotal - discount + delivery;

  const updateQty = (id, delta) => setItems((prev) => prev.map((i) => i.id === id ? { ...i, qty: Math.max(1, i.qty + delta) } : i));
  const remove = (id) => setItems((prev) => prev.filter((i) => i.id !== id));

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
                            <div className="text-xs text-slate-400 line-through">{formatINR(it.oldPrice * it.qty)}</div>
                          </div>
                          <button onClick={() => remove(it.id)} className="h-9 w-9 rounded-lg hover:bg-red-50 hover:text-red-600 flex items-center justify-center"><Trash2 className="h-4 w-4" /></button>
                        </div>
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>

            <div className="space-y-4">
              <Card className="p-5">
                <h3 className="font-semibold mb-3 flex items-center gap-2"><Tag className="h-4 w-4" /> Apply Coupon</h3>
                <div className="flex gap-2">
                  <Input placeholder="Enter coupon code" />
                  <Button variant="primary">Apply</Button>
                </div>
                <div className="mt-3 grid gap-2">
                  {[{ c: 'MEGA60', t: '60% off up to ₹5000' },{ c: 'HDFC20', t: 'Extra 20% on HDFC cards' }].map((cp) => (
                    <div key={cp.c} className="flex items-center justify-between text-xs bg-orange-50 border border-orange-100 rounded-lg px-3 py-2">
                      <div><span className="font-bold text-orange-700">{cp.c}</span> <span className="text-slate-600">— {cp.t}</span></div>
                      <button className="text-orange-600 font-semibold">Apply</button>
                    </div>
                  ))}
                </div>
              </Card>

              <Card className="p-5">
                <h3 className="font-semibold mb-4">Order Summary</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between"><span className="text-slate-600">Subtotal ({items.length} items)</span><span className="font-medium">{formatINR(subtotal)}</span></div>
                  <div className="flex justify-between text-emerald-600"><span>Discount</span><span>- {formatINR(discount)}</span></div>
                  <div className="flex justify-between"><span className="text-slate-600">Delivery</span><span className="font-medium">{delivery === 0 ? 'FREE' : formatINR(delivery)}</span></div>
                  <div className="pt-3 border-t flex justify-between text-base"><span className="font-semibold">Total</span><span className="font-extrabold text-lg">{formatINR(total)}</span></div>
                  <p className="text-xs text-emerald-600 pt-1">You save {formatINR(discount + (delivery === 0 ? 99 : 0))} on this order</p>
                </div>
                <Button variant="accent" size="lg" className="w-full mt-5">Proceed to Checkout <ArrowRight className="h-4 w-4" /></Button>
                <p className="text-[11px] text-center text-slate-500 mt-3">Safe and secure payment. Cash on delivery available.</p>
              </Card>
            </div>
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
}
