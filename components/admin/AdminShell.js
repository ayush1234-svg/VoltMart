'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { LayoutDashboard, Package, Boxes, ShoppingBag, Users, CreditCard, Settings, LogOut, Zap, Menu, X, Bell, Search } from 'lucide-react';

const navItems = [
  { href: '/admin/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/admin/products', label: 'Products', icon: Package },
  { href: '/admin/inventory', label: 'Inventory', icon: Boxes },
  { href: '/admin/orders', label: 'Orders', icon: ShoppingBag },
  { href: '/admin/customers', label: 'Customers', icon: Users },
  { href: '/admin/payments', label: 'Payments', icon: CreditCard },
  { href: '/admin/settings', label: 'Settings', icon: Settings },
];

export default function AdminShell({ children, title, subtitle }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Sidebar */}
      <aside className={`fixed inset-y-0 left-0 z-30 w-64 bg-slate-950 text-slate-200 transform ${open ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0 transition-transform`}>
        <div className="h-16 flex items-center gap-2 px-6 border-b border-slate-800">
          <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-orange-500 to-pink-600 flex items-center justify-center">
            <Zap className="h-5 w-5 text-white" fill="white" />
          </div>
          <div>
            <div className="font-extrabold text-white leading-tight">VoltMart</div>
            <div className="text-[10px] text-slate-400 uppercase tracking-wider">Admin</div>
          </div>
        </div>
        <nav className="p-3 space-y-1">
          {navItems.map((item) => {
            const active = pathname === item.href;
            const Icon = item.icon;
            return (
              <Link key={item.href} href={item.href} onClick={() => setOpen(false)} className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition ${active ? 'bg-slate-800 text-white' : 'text-slate-400 hover:bg-slate-900 hover:text-white'}`}>
                <Icon className="h-4 w-4" /> {item.label}
              </Link>
            );
          })}
          <Link href="/admin/login" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-slate-400 hover:bg-slate-900 hover:text-red-400 mt-6">
            <LogOut className="h-4 w-4" /> Logout
          </Link>
        </nav>
      </aside>

      {open && <div className="fixed inset-0 bg-slate-900/50 z-20 lg:hidden" onClick={() => setOpen(false)} />}

      <div className="lg:pl-64">
        <header className="h-16 bg-white border-b border-slate-200 sticky top-0 z-10 flex items-center justify-between px-4 lg:px-8">
          <div className="flex items-center gap-3">
            <button className="lg:hidden p-2 rounded-lg hover:bg-slate-100" onClick={() => setOpen(true)}>
              <Menu className="h-5 w-5" />
            </button>
            <div>
              <h1 className="font-bold text-slate-900 leading-tight">{title}</h1>
              {subtitle && <p className="text-xs text-slate-500 hidden sm:block">{subtitle}</p>}
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="hidden md:block relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <input placeholder="Search..." className="pl-10 pr-4 py-2 rounded-lg border border-slate-200 bg-slate-50 text-sm w-64 focus:outline-none focus:ring-2 focus:ring-slate-900/10" />
            </div>
            <button className="relative p-2 rounded-lg hover:bg-slate-100">
              <Bell className="h-5 w-5" />
              <span className="absolute top-1 right-1 h-2 w-2 bg-orange-500 rounded-full" />
            </button>
            <div className="flex items-center gap-2 pl-3 border-l border-slate-200">
              <img src="https://i.pravatar.cc/150?img=68" className="h-8 w-8 rounded-full" alt="admin" />
              <div className="hidden sm:block leading-tight">
                <div className="text-sm font-semibold">Admin User</div>
                <div className="text-xs text-slate-500">Super Admin</div>
              </div>
            </div>
          </div>
        </header>
        <main className="p-4 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
