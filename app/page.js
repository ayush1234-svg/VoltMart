'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Truck, ShieldCheck, RotateCcw, Headphones as HP, Star, ChevronRight } from 'lucide-react';
import Navbar from '@/components/customer/Navbar';
import Footer from '@/components/customer/Footer';
import ProductCard from '@/components/customer/ProductCard';
import { Badge } from '@/components/ui/atoms';
import { api } from '@/lib/api';
import { offers, testimonials, brands } from '@/lib/dummy-data';

export default function HomePage() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    api.listProducts().then((d) => setProducts(d.products || [])).catch(() => {});
    api.categories().then((d) => setCategories(d.categories || [])).catch(() => {});
  }, []);

  const featured = products.slice(0, 8);

  return (
    <div>
      <Navbar />

      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950" />
        <div className="absolute inset-0 opacity-30" style={{ backgroundImage: 'radial-gradient(circle at 20% 20%, rgba(249,115,22,0.35), transparent 40%), radial-gradient(circle at 80% 60%, rgba(99,102,241,0.4), transparent 40%)' }} />
        <div className="relative max-w-7xl mx-auto px-4 py-12 md:py-20 grid md:grid-cols-2 gap-8 items-center">
          <div className="text-white">
            <Badge variant="accent" className="mb-4">🎉 Mega Electronics Sale is LIVE</Badge>
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight leading-[1.05]">Premium Tech.<br /><span className="bg-gradient-to-r from-orange-400 to-pink-500 bg-clip-text text-transparent">Unbeatable Prices.</span></h1>
            <p className="mt-5 text-slate-300 text-lg max-w-lg">Discover the latest smartphones, laptops, and gadgets from top brands. Genuine products, fast delivery, and 100% assurance.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/products" className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-semibold px-6 py-3 rounded-full transition">Shop Now <ArrowRight className="h-4 w-4" /></Link>
              <Link href="/products?category=smartphones" className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 backdrop-blur border border-white/20 text-white font-semibold px-6 py-3 rounded-full transition">View Deals</Link>
            </div>
            <div className="mt-10 flex items-center gap-8 text-sm text-slate-300">
              <div><div className="text-2xl font-bold text-white">50k+</div>Happy Customers</div>
              <div><div className="text-2xl font-bold text-white">10k+</div>Products</div>
              <div><div className="text-2xl font-bold text-white">4.8★</div>Rating</div>
            </div>
          </div>
          <div className="relative">
            <div className="absolute -inset-4 bg-gradient-to-br from-orange-500/30 to-pink-500/20 rounded-3xl blur-2xl" />
            <img src="https://images.unsplash.com/photo-1592286927505-1def25115558?w=900&auto=format&fit=crop" alt="iPhone hero" className="relative rounded-3xl shadow-2xl w-full aspect-[4/3] object-cover" />
            <div className="absolute bottom-4 left-4 bg-white/95 backdrop-blur rounded-2xl p-4 shadow-xl w-56">
              <p className="text-xs text-slate-500">Featured</p>
              <p className="font-bold text-sm mt-0.5">iPhone 15 Pro Max</p>
              <p className="text-orange-600 font-bold text-lg">₹1,34,900</p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 py-6 grid grid-cols-2 md:grid-cols-4 gap-4">
          {[{ icon: Truck, t: 'Free Delivery', s: 'Orders above ₹499' },{ icon: ShieldCheck, t: '100% Genuine', s: 'Authorized retailer' },{ icon: RotateCcw, t: 'Easy Returns', s: '7-day return policy' },{ icon: HP, t: '24/7 Support', s: 'Dedicated help' }].map(({ icon: Icon, t, s }) => (
            <div key={t} className="flex items-center gap-3">
              <div className="h-11 w-11 rounded-xl bg-slate-100 flex items-center justify-center"><Icon className="h-5 w-5 text-slate-700" /></div>
              <div><div className="font-semibold text-sm">{t}</div><div className="text-xs text-slate-500">{s}</div></div>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 py-12">
        <div className="flex items-end justify-between mb-6">
          <div><h2 className="text-2xl md:text-3xl font-bold">Shop by Category</h2><p className="text-slate-500 text-sm mt-1">Explore our wide selection</p></div>
          <Link href="/products" className="text-sm font-semibold text-slate-700 hover:text-slate-900 flex items-center gap-1">View all <ChevronRight className="h-4 w-4" /></Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-3">
          {categories.map((c) => (
            <Link key={c.id} href={`/products?category=${c.slug}`} className="group">
              <div className="bg-white rounded-2xl border border-slate-200/70 p-3 text-center hover:shadow-lg hover:border-orange-200 transition">
                <div className="aspect-square rounded-xl overflow-hidden bg-slate-100 mb-2">
                  <img src={c.image} alt={c.name} className="h-full w-full object-cover group-hover:scale-110 transition-transform duration-500" />
                </div>
                <div className="font-semibold text-xs">{c.name}</div>
                <div className="text-[10px] text-slate-500">{c.count} items</div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 py-6">
        <div className="grid md:grid-cols-3 gap-4">
          {offers.map((o) => (
            <div key={o.id} className={`relative overflow-hidden rounded-2xl p-6 text-white bg-gradient-to-br ${o.color} shadow-lg`}>
              <div className="absolute -right-6 -bottom-6 h-32 w-32 rounded-full bg-white/10" />
              <div className="absolute right-6 top-6 h-14 w-14 rounded-full bg-white/10" />
              <p className="text-xs opacity-90 uppercase tracking-wider">Limited Time</p>
              <h3 className="text-xl font-bold mt-1">{o.title}</h3>
              <p className="text-sm opacity-90 mt-1">{o.subtitle}</p>
              <div className="mt-4 inline-flex items-center gap-2 bg-white/20 backdrop-blur px-3 py-1.5 rounded-full text-xs font-semibold">CODE: {o.code}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 py-12">
        <div className="flex items-end justify-between mb-6">
          <div><h2 className="text-2xl md:text-3xl font-bold">Featured Products</h2><p className="text-slate-500 text-sm mt-1">Handpicked bestsellers</p></div>
          <Link href="/products" className="text-sm font-semibold text-slate-700 flex items-center gap-1">View all <ChevronRight className="h-4 w-4" /></Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {featured.map((p) => <ProductCard key={p.id} p={p} />)}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 py-8">
        <h2 className="text-center text-2xl md:text-3xl font-bold mb-2">Popular Brands</h2>
        <p className="text-center text-slate-500 mb-8 text-sm">Trusted by millions worldwide</p>
        <div className="grid grid-cols-4 md:grid-cols-8 gap-4">
          {brands.map((b) => (
            <div key={b.id} className="aspect-square bg-white rounded-2xl border border-slate-200/70 flex items-center justify-center p-4 hover:shadow-lg transition grayscale hover:grayscale-0">
              <img src={b.logo} alt={b.name} className="max-h-10 opacity-80" />
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white py-12">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-center text-2xl md:text-3xl font-bold mb-2">What Customers Say</h2>
          <p className="text-center text-slate-500 mb-8 text-sm">Real reviews from real customers</p>
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <div key={t.id} className="bg-slate-50 rounded-2xl p-6">
                <div className="flex gap-1 mb-3">
                  {Array.from({ length: 5 }).map((_, i) => <Star key={i} className={`h-4 w-4 ${i < t.rating ? 'text-amber-500 fill-amber-500' : 'text-slate-300'}`} />)}
                </div>
                <p className="text-slate-700 text-sm leading-relaxed">“{t.comment}”</p>
                <div className="flex items-center gap-3 mt-4">
                  <img src={t.avatar} alt={t.name} className="h-10 w-10 rounded-full" />
                  <div><div className="font-semibold text-sm">{t.name}</div><div className="text-xs text-slate-500">{t.role}</div></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
