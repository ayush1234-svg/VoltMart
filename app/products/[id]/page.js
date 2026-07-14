'use client';
import { useState, use, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Star, Truck, ShieldCheck, RotateCcw, Minus, Plus, Heart, Share2, Check } from 'lucide-react';
import Navbar from '@/components/customer/Navbar';
import Footer from '@/components/customer/Footer';
import ProductCard from '@/components/customer/ProductCard';
import { Button, Badge, Skeleton } from '@/components/ui/atoms';
import { api, formatINR } from '@/lib/api';
import { useCart } from '@/lib/cart-context';

export default function ProductDetail({ params }) {
  const { id } = use(params);
  const [product, setProduct] = useState(null);
  const [related, setRelated] = useState([]);
  const [selectedImage, setSelectedImage] = useState(0);
  const [qty, setQty] = useState(1);
  const cart = useCart();
  const router = useRouter();

  useEffect(() => {
    api.getProduct(id).then((d) => setProduct(d.product)).catch(() => {});
    api.listProducts().then((d) => setRelated((d.products || []).filter((p) => p.id !== id).slice(0, 4)));
  }, [id]);

  if (!product) {
    return <div><Navbar /><div className="max-w-7xl mx-auto px-4 py-8 grid lg:grid-cols-2 gap-8"><Skeleton className="aspect-square rounded-2xl" /><div className="space-y-4"><Skeleton className="h-8 w-2/3" /><Skeleton className="h-6 w-1/3" /><Skeleton className="h-20 w-full" /><Skeleton className="h-12 w-full" /></div></div></div>;
  }

  const off = product.oldPrice > product.price ? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100) : 0;
  const gallery = product.gallery && product.gallery.length ? product.gallery : [product.image];

  const addToCart = () => { cart.add(product, qty); alert(`Added ${qty} × ${product.name} to cart`); };
  const buyNow = () => { cart.add(product, qty); router.push('/cart'); };

  return (
    <div>
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 py-6">
        <nav className="text-xs text-slate-500 mb-4">
          <Link href="/">Home</Link> / <Link href="/products">Products</Link> / <span className="text-slate-900">{product.name}</span>
        </nav>

        <div className="grid lg:grid-cols-2 gap-8">
          <div>
            <div className="bg-white rounded-2xl border border-slate-200/70 p-4 overflow-hidden">
              <div className="aspect-square rounded-xl overflow-hidden bg-slate-50">
                <img src={gallery[selectedImage] || product.image} alt={product.name} className="h-full w-full object-cover" />
              </div>
              <div className="flex gap-2 mt-4 justify-center">
                {gallery.map((g, i) => (
                  <button key={i} onClick={() => setSelectedImage(i)} className={`h-20 w-20 rounded-lg overflow-hidden border-2 ${i === selectedImage ? 'border-slate-900' : 'border-slate-200'}`}>
                    <img src={g} alt="" className="h-full w-full object-cover" />
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div>
            <p className="text-sm text-slate-500 uppercase tracking-wide">{product.brand}</p>
            <h1 className="text-3xl font-bold mt-1">{product.name}</h1>
            <div className="flex items-center gap-3 mt-3">
              <div className="flex items-center gap-1 bg-emerald-500 text-white px-2 py-1 rounded-md text-sm font-bold">{product.rating} <Star className="h-3.5 w-3.5" fill="white" /></div>
              <span className="text-sm text-slate-500">{(product.reviews || 0).toLocaleString()} reviews</span>
              {product.tags?.includes('bestseller') && <Badge variant="accent">Bestseller</Badge>}
            </div>

            <div className="mt-6 flex items-baseline gap-3">
              <span className="text-4xl font-bold">{formatINR(product.price)}</span>
              {product.oldPrice > product.price && (<><span className="text-lg text-slate-400 line-through">{formatINR(product.oldPrice)}</span><Badge variant="success">{off}% OFF</Badge></>)}
            </div>
            <p className="text-xs text-slate-500 mt-1">Inclusive of all taxes</p>

            <p className="mt-6 text-slate-700 leading-relaxed">{product.description}</p>

            <div className="mt-6 grid grid-cols-3 gap-3">
              {[{ icon: Truck, t: 'Free Delivery' },{ icon: ShieldCheck, t: '1 Year Warranty' },{ icon: RotateCcw, t: '7-Day Returns' }].map(({ icon: Icon, t }) => (
                <div key={t} className="bg-slate-50 rounded-xl p-3 text-center"><Icon className="h-5 w-5 mx-auto mb-1 text-slate-700" /><p className="text-xs font-medium">{t}</p></div>
              ))}
            </div>

            <div className="mt-6 flex items-center gap-3">
              <div className="flex items-center gap-1 border border-slate-200 rounded-lg">
                <button onClick={() => setQty(Math.max(1, qty-1))} className="h-10 w-10 flex items-center justify-center hover:bg-slate-100"><Minus className="h-4 w-4" /></button>
                <span className="w-10 text-center font-semibold">{qty}</span>
                <button onClick={() => setQty(qty+1)} className="h-10 w-10 flex items-center justify-center hover:bg-slate-100"><Plus className="h-4 w-4" /></button>
              </div>
              {product.stock > 0 ? (
                <p className="text-sm text-emerald-600 flex items-center gap-1"><Check className="h-4 w-4" /> In Stock ({product.stock} available)</p>
              ) : <p className="text-sm text-red-600 font-semibold">Out of Stock</p>}
            </div>

            <div className="mt-4 flex flex-wrap gap-3">
              <Button size="lg" variant="accent" className="flex-1 min-w-[200px]" onClick={buyNow} disabled={product.stock === 0}>Buy Now</Button>
              <Button size="lg" variant="primary" className="flex-1 min-w-[200px]" onClick={addToCart} disabled={product.stock === 0}>Add to Cart</Button>
              <Button size="lg" variant="outline"><Heart className="h-4 w-4" /></Button>
              <Button size="lg" variant="outline"><Share2 className="h-4 w-4" /></Button>
            </div>

            <div className="mt-8 bg-white rounded-2xl border border-slate-200/70 overflow-hidden">
              <div className="bg-slate-50 px-5 py-3 border-b border-slate-200"><h3 className="font-semibold">Specifications</h3></div>
              <dl className="divide-y divide-slate-100">
                {Object.entries(product.specs || {}).map(([k, v]) => (
                  <div key={k} className="px-5 py-3 grid grid-cols-2 text-sm">
                    <dt className="text-slate-500">{k}</dt>
                    <dd className="font-medium">{String(v)}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>

        {related.length > 0 && (
          <section className="mt-16">
            <h2 className="text-2xl font-bold mb-6">You may also like</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {related.map((p) => <ProductCard key={p.id} p={p} />)}
            </div>
          </section>
        )}
      </div>
      <Footer />
    </div>
  );
}
