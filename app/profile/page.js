'use client';
import { useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import Navbar from '@/components/customer/Navbar';
import Footer from '@/components/customer/Footer';
import { Card, Button, Badge } from '@/components/ui/atoms';
import { User, MapPin, CreditCard, Package, Heart, LogOut, Edit3, Mail, Phone, Shield } from 'lucide-react';
import { useAuth } from '@/lib/auth-context';
import { api, formatINR } from '@/lib/api';
import { useState } from 'react';

export default function ProfilePage() {
  const { user, loading: authLoading, logout } = useAuth();
  const [orders, setOrders] = useState([]);
  const router = useRouter();

  useEffect(() => {
    if (authLoading) return;
    if (!user) { router.push('/login?redirect=/profile'); return; }
    api.myOrders().then((d) => setOrders((d.orders || []).slice(0, 3))).catch(() => {});
  }, [user, authLoading, router]);

  if (!user) return <div><Navbar /></div>;

  const doLogout = async () => { await logout(); router.push('/'); };

  return (
    <div>
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold">My Profile</h1>
        <p className="text-slate-500 text-sm mt-1">Manage your account settings and preferences</p>

        <div className="mt-8 grid lg:grid-cols-[280px_1fr] gap-6">
          <aside className="space-y-1">
            <Card className="p-5 text-center">
              {user.avatar ? <img src={user.avatar} alt={user.name} className="h-20 w-20 rounded-full mx-auto ring-4 ring-orange-100" /> : <div className="h-20 w-20 rounded-full mx-auto ring-4 ring-orange-100 bg-orange-100 text-orange-700 flex items-center justify-center text-2xl font-bold">{user.name?.[0]}</div>}
              <h3 className="font-bold mt-3">{user.name}</h3>
              <p className="text-xs text-slate-500">{user.email}</p>
              <Badge variant="accent" className="mt-2">{user.role === 'admin' ? 'Admin' : 'Member'}</Badge>
            </Card>
            <Card className="p-2">
              {[{ icon: User, label: 'Profile', active: true },{ icon: Package, label: 'My Orders', href: '/orders' },{ icon: Heart, label: 'Wishlist' },{ icon: MapPin, label: 'Addresses' },{ icon: CreditCard, label: 'Payment Methods' },{ icon: Shield, label: 'Security' }].map((it) => {
                const Cmp = it.href ? Link : 'button';
                return <Cmp key={it.label} href={it.href} className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm ${it.active ? 'bg-slate-900 text-white' : 'hover:bg-slate-100'}`}><it.icon className="h-4 w-4" /> {it.label}</Cmp>;
              })}
              <button onClick={doLogout} className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm hover:bg-red-50 hover:text-red-600 mt-2"><LogOut className="h-4 w-4" /> Logout</button>
            </Card>
          </aside>

          <div className="space-y-6">
            <Card className="p-6">
              <div className="flex justify-between items-start mb-6">
                <h3 className="font-bold text-lg">Personal Information</h3>
                <Button variant="outline" size="sm"><Edit3 className="h-4 w-4" /> Edit</Button>
              </div>
              <div className="grid sm:grid-cols-2 gap-4 text-sm">
                <div><div className="text-xs text-slate-500">Full Name</div><div className="font-medium mt-1">{user.name}</div></div>
                <div><div className="text-xs text-slate-500">Role</div><div className="font-medium mt-1 capitalize">{user.role}</div></div>
                <div><div className="text-xs text-slate-500 flex items-center gap-1"><Mail className="h-3 w-3" /> Email</div><div className="font-medium mt-1">{user.email}</div></div>
                <div><div className="text-xs text-slate-500 flex items-center gap-1"><Phone className="h-3 w-3" /> Phone</div><div className="font-medium mt-1">{user.phone || 'Not set'}</div></div>
              </div>
            </Card>

            <Card className="p-6">
              <div className="flex justify-between items-start mb-6">
                <h3 className="font-bold text-lg">Default Address</h3>
                <Button variant="outline" size="sm"><Edit3 className="h-4 w-4" /> Edit</Button>
              </div>
              <div className="flex gap-3">
                <MapPin className="h-5 w-5 text-slate-400 mt-1 shrink-0" />
                <div className="text-sm">
                  <p className="font-medium">{user.name} <Badge variant="info" className="ml-2">Home</Badge></p>
                  <p className="text-slate-600 mt-1 leading-relaxed">{user.address?.line1 || 'A-14, Sea Breeze Society, Bandra West, Mumbai, Maharashtra — 400050, India'}</p>
                  <p className="text-slate-500 mt-1">{user.phone || '+91 98765 43210'}</p>
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h3 className="font-bold text-lg">Recent Orders</h3>
                <Link href="/orders" className="text-sm font-semibold text-orange-600">View all</Link>
              </div>
              <div className="space-y-3">
                {orders.length === 0 && <p className="text-sm text-slate-500">No orders yet.</p>}
                {orders.map((o) => (
                  <div key={o.id} className="flex items-center gap-3 p-3 rounded-xl bg-slate-50">
                    <div className="h-10 w-10 rounded-lg bg-white flex items-center justify-center"><Package className="h-5 w-5 text-slate-500" /></div>
                    <div className="flex-1">
                      <div className="font-semibold text-sm">{o.code || o.id.slice(0, 8)}</div>
                      <div className="text-xs text-slate-500">{o.items} items — {o.date}</div>
                    </div>
                    <div className="text-right">
                      <div className="font-bold text-sm">{formatINR(o.amount)}</div>
                      <Badge variant={o.delivery_status === 'Delivered' ? 'success' : 'info'}>{o.delivery_status}</Badge>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
