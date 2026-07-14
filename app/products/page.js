'use client';
import { useEffect, useState, useMemo } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Navbar from '@/components/customer/Navbar';
import Footer from '@/components/customer/Footer';
import ProductCard from '@/components/customer/ProductCard';
import { Input, Pagination, EmptyState, Skeleton } from '@/components/ui/atoms';
import { api } from '@/lib/api';
import { formatINR } from '@/lib/api';
import { Search, SlidersHorizontal, PackageX } from 'lucide-react';

const PAGE_SIZE = 8;

export default function ProductsPage() {
  const params = useSearchParams();
  const router = useRouter();
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState(params.get('q') || '');
  const [category, setCategory] = useState(params.get('category') || 'all');
  const [priceRange, setPriceRange] = useState(300000);
  const [sort, setSort] = useState('popular');
  const [page, setPage] = useState(1);

  useEffect(() => {
    api.categories().then((d) => setCategories(d.categories || [])).catch(() => {});
  }, []);

  // Sync from URL when it changes
  useEffect(() => {
    const urlCat = params.get('category') || 'all';
    const urlQ = params.get('q') || '';
    setCategory(urlCat);
    setQuery(urlQ);
  }, [params]);

  useEffect(() => {
    setLoading(true);
    api.listProducts({ q: query, category, maxPrice: priceRange, sort })
      .then((d) => setProducts(d.products || []))
      .catch(() => setProducts([]))
      .finally(() => setLoading(false));
    setPage(1);
  }, [query, category, priceRange, sort]);

  const setCat = (slug) => {
    setCategory(slug);
    const qs = new URLSearchParams();
    if (slug !== 'all') qs.set('category', slug);
    if (query) qs.set('q', query);
    router.replace('/products' + (qs.toString() ? '?' + qs.toString() : ''));
  };

  const totalPages = Math.max(1, Math.ceil(products.length / PAGE_SIZE));
  const paged = products.slice((page-1)*PAGE_SIZE, page*PAGE_SIZE);

  return (
    <div>
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold">All Products</h1>
          <p className="text-slate-500 text-sm mt-1">Showing {products.length} products{category !== 'all' ? ` in ${category}` : ''}</p>
        </div>

        <div className="grid lg:grid-cols-[280px_1fr] gap-6">
          <aside className="space-y-6">
            <div className="bg-white rounded-2xl border border-slate-200/70 p-5">
              <h3 className="font-semibold flex items-center gap-2 mb-4"><SlidersHorizontal className="h-4 w-4" /> Filters</h3>

              <div className="mb-4">
                <label className="text-xs font-medium text-slate-500 uppercase tracking-wide">Search</label>
                <div className="mt-2"><Input icon={Search} placeholder="Search products" value={query} onChange={(e) => setQuery(e.target.value)} /></div>
              </div>

              <div className="mb-4">
                <label className="text-xs font-medium text-slate-500 uppercase tracking-wide">Category</label>
                <div className="mt-2 space-y-1">
                  <button onClick={() => setCat('all')} className={`w-full text-left px-3 py-2 rounded-lg text-sm ${category==='all' ? 'bg-slate-900 text-white' : 'hover:bg-slate-100'}`}>All Categories</button>
                  {categories.map((c) => (
                    <button key={c.id} onClick={() => setCat(c.slug)} className={`w-full text-left px-3 py-2 rounded-lg text-sm flex justify-between items-center ${category===c.slug ? 'bg-slate-900 text-white' : 'hover:bg-slate-100'}`}>
                      <span>{c.name}</span><span className="text-xs opacity-70">{c.count}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="mb-4">
                <label className="text-xs font-medium text-slate-500 uppercase tracking-wide">Max Price</label>
                <input type="range" min={5000} max={300000} step={5000} value={priceRange} onChange={(e) => setPriceRange(parseInt(e.target.value))} className="w-full mt-2 accent-slate-900" />
                <div className="flex justify-between text-xs text-slate-500 mt-1">
                  <span>&#8377;5K</span><span className="font-semibold text-slate-900">Up to {formatINR(priceRange)}</span>
                </div>
              </div>
            </div>
          </aside>

          <div>
            <div className="flex items-center justify-between bg-white rounded-2xl border border-slate-200/70 p-3 mb-4">
              <p className="text-sm text-slate-600 pl-2">Sort by:</p>
              <select value={sort} onChange={(e) => setSort(e.target.value)} className="px-3 py-2 rounded-lg border border-slate-200 text-sm focus:outline-none">
                <option value="popular">Popularity</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Customer Rating</option>
              </select>
            </div>
            {loading ? (
              <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4">
                {Array.from({ length: 8 }).map((_, i) => <Skeleton key={i} className="aspect-[3/4] rounded-2xl" />)}
              </div>
            ) : paged.length === 0 ? (
              <EmptyState icon={PackageX} title="No products found" description="Try adjusting your filters or search terms." />
            ) : (
              <>
                <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4">
                  {paged.map((p) => <ProductCard key={p.id} p={p} />)}
                </div>
                <Pagination page={page} total={totalPages} onChange={setPage} />
              </>
            )}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
