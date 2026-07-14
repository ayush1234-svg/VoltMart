import Link from 'next/link';
import { Star, ShoppingCart, Heart } from 'lucide-react';
import { Badge } from '@/components/ui/atoms';
import { formatINR } from '@/lib/dummy-data';

export default function ProductCard({ p }) {
  const off = Math.round(((p.oldPrice - p.price) / p.oldPrice) * 100);
  return (
    <Link href={`/products/${p.id}`} className="group block">
      <div className="bg-white rounded-2xl border border-slate-200/70 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all overflow-hidden">
        <div className="relative aspect-square bg-slate-50 overflow-hidden">
          <img src={p.image} alt={p.name} className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500" />
          <div className="absolute top-3 left-3 flex flex-col gap-1">
            {p.tags?.includes('new') && <Badge variant="info">New</Badge>}
            {p.tags?.includes('bestseller') && <Badge variant="accent">Bestseller</Badge>}
            {off > 0 && <Badge variant="success">{off}% OFF</Badge>}
          </div>
          <button className="absolute top-3 right-3 h-8 w-8 rounded-full bg-white/90 backdrop-blur flex items-center justify-center opacity-0 group-hover:opacity-100 transition">
            <Heart className="h-4 w-4" />
          </button>
        </div>
        <div className="p-4">
          <p className="text-xs text-slate-500 uppercase tracking-wide">{p.brand}</p>
          <h3 className="font-semibold text-sm mt-1 line-clamp-2 min-h-[2.5rem]">{p.name}</h3>
          <div className="flex items-center gap-1 mt-2 text-xs">
            <div className="flex items-center gap-0.5 bg-emerald-500 text-white px-1.5 py-0.5 rounded-md">
              <span className="font-bold">{p.rating}</span>
              <Star className="h-3 w-3" fill="white" />
            </div>
            <span className="text-slate-500 ml-1">({p.reviews.toLocaleString()})</span>
          </div>
          <div className="flex items-baseline gap-2 mt-3">
            <span className="text-lg font-bold">{formatINR(p.price)}</span>
            {p.oldPrice > p.price && <span className="text-xs text-slate-400 line-through">{formatINR(p.oldPrice)}</span>}
          </div>
        </div>
      </div>
    </Link>
  );
}
