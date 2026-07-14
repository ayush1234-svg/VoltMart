'use client';
import Link from 'next/link';
import { useState } from 'react';
import { Search, ShoppingCart, User, Menu, X, MapPin, Heart, Zap } from 'lucide-react';
import { Input } from '@/components/ui/atoms';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-slate-200">
      {/* Top strip */}
      <div className="bg-slate-900 text-slate-200 text-xs">
        <div className="max-w-7xl mx-auto px-4 py-2 flex items-center justify-between">
          <div className="flex items-center gap-2"><MapPin className="h-3.5 w-3.5" /><span>Deliver to India — 400001</span></div>
          <div className="hidden sm:flex items-center gap-4">
            <Link href="/orders" className="hover:text-white">Track Order</Link>
            <Link href="/admin/login" className="hover:text-white">Admin</Link>
            <span className="text-orange-400">Free Delivery on orders above &#8377;499</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center gap-4 h-16">
          <Link href="/" className="flex items-center gap-2 shrink-0">
            <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-orange-500 to-pink-600 flex items-center justify-center shadow-md">
              <Zap className="h-5 w-5 text-white" fill="white" />
            </div>
            <div className="leading-tight">
              <div className="font-extrabold text-lg tracking-tight">VoltMart</div>
              <div className="text-[10px] text-slate-500 -mt-1">Premium Electronics</div>
            </div>
          </Link>

          <div className="hidden md:block flex-1 max-w-2xl">
            <div className="relative">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <input placeholder="Search for iPhone, MacBook, headphones..." className="w-full pl-10 pr-24 py-2.5 rounded-full border border-slate-200 bg-slate-50 focus:bg-white focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10 outline-none text-sm" />
              <button className="absolute right-1.5 top-1/2 -translate-y-1/2 bg-slate-900 text-white text-xs font-semibold px-4 py-1.5 rounded-full">Search</button>
            </div>
          </div>

          <nav className="hidden lg:flex items-center gap-1 text-sm">
            <Link href="/products" className="px-3 py-2 rounded-lg hover:bg-slate-100 font-medium">Shop</Link>
            <Link href="/about" className="px-3 py-2 rounded-lg hover:bg-slate-100 font-medium">About</Link>
            <Link href="/contact" className="px-3 py-2 rounded-lg hover:bg-slate-100 font-medium">Contact</Link>
          </nav>

          <div className="flex items-center gap-1">
            <Link href="/login" className="hidden sm:flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-slate-100 text-sm font-medium">
              <User className="h-4 w-4" /><span className="hidden md:inline">Account</span>
            </Link>
            <Link href="/orders" className="hidden sm:flex p-2 rounded-lg hover:bg-slate-100">
              <Heart className="h-5 w-5" />
            </Link>
            <Link href="/cart" className="relative flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-slate-100 text-sm font-medium">
              <ShoppingCart className="h-5 w-5" />
              <span className="absolute -top-0.5 right-1 bg-orange-500 text-white text-[10px] rounded-full h-4 w-4 flex items-center justify-center font-bold">3</span>
              <span className="hidden md:inline">Cart</span>
            </Link>
            <button className="lg:hidden p-2 rounded-lg hover:bg-slate-100" onClick={() => setOpen(!open)}>
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Search bar for mobile */}
        <div className="md:hidden pb-3">
          <Input icon={Search} placeholder="Search products..." />
        </div>

        {/* Mobile menu */}
        {open && (
          <div className="lg:hidden pb-4 space-y-1">
            {['/products','/about','/contact','/login','/orders','/profile'].map((p, i) => (
              <Link key={p} href={p} className="block px-3 py-2 rounded-lg hover:bg-slate-100 text-sm font-medium">{['Shop','About','Contact','Login','Orders','Profile'][i]}</Link>
            ))}
          </div>
        )}
      </div>

      {/* Category strip */}
      <div className="hidden md:block border-t border-slate-100 bg-white">
        <div className="max-w-7xl mx-auto px-4 py-2 flex items-center gap-6 text-sm overflow-x-auto no-scrollbar">
          {['Smartphones','Laptops','Headphones','Smart Watches','Cameras','Televisions','Gaming','Accessories'].map((c) => (
            <Link key={c} href={`/products?category=${c.toLowerCase().replace(' ','')}`} className="whitespace-nowrap text-slate-600 hover:text-slate-900 font-medium">{c}</Link>
          ))}
        </div>
      </div>
    </header>
  );
}
