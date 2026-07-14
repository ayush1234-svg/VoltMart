'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Star, ChevronRight } from 'lucide-react';
import Navbar from '@/components/customer/Navbar';
import Footer from '@/components/customer/Footer';
import ProductCard from '@/components/customer/ProductCard';
import { Badge } from '@/components/ui/atoms';
import { api } from '@/lib/api';
import { testimonials } from '@/lib/dummy-data';

export default function HomePage() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [stats, setStats] = useState({ products: 0, customers: 0, orders: 0 });

  useEffect(() => {
    api.listProducts().then((d) => setProducts(d.products || [])).catch(() => {});
    api.categories().then((d) => setCategories(d.categories || [])).catch(() => {});
    api.publicStats().then((d) => setStats(d.stats || {})).catch(() => {});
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
            <Badge variant="accent" className="mb-4">🎉 Welcome to VoltMart</Badge>
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight leading-[1.05]">Premium Tech.<br /><span className="bg-gradient-to-r from-orange-400 to-pink-500 bg-clip-text text-transparent">Handpicked for You.</span></h1>
            <p className="mt-5 text-slate-300 text-lg max-w-lg">Discover the latest smartphones, laptops, and gadgets from top brands. Genuine products — direct from authorized retailers.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/products" className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-semibold px-6 py-3 rounded-full transition">Shop Now <ArrowRight className="h-4 w-4" /></Link>
              <Link href="/products?category=smartphones" className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 backdrop-blur border border-white/20 text-white font-semibold px-6 py-3 rounded-full transition">View Smartphones</Link>
            </div>
            <div className="mt-10 flex items-center gap-8 text-sm text-slate-300">
              <div><div className="text-2xl font-bold text-white">{stats.customers.toLocaleString()}</div>Customers</div>
              <div><div className="text-2xl font-bold text-white">{stats.products.toLocaleString()}</div>Products</div>
              <div><div className="text-2xl font-bold text-white">{stats.orders.toLocaleString()}</div>Orders</div>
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

      <section className="max-w-7xl mx-auto px-4 py-12">
        <div className="flex items-end justify-between mb-6">
          <div><h2 className="text-2xl md:text-3xl font-bold">Featured Products</h2><p className="text-slate-500 text-sm mt-1">Handpicked bestsellers</p></div>
          <Link href="/products" className="text-sm font-semibold text-slate-700 flex items-center gap-1">View all <ChevronRight className="h-4 w-4" /></Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {featured.map((p) => <ProductCard key={p.id} p={p} />)}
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
