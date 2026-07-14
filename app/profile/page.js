'use client';
import Link from 'next/link';
import Navbar from '@/components/customer/Navbar';
import Footer from '@/components/customer/Footer';
import { Card, Button, Badge } from '@/components/ui/atoms';
import { User, MapPin, CreditCard, Package, Heart, LogOut, Edit3, Mail, Phone, Shield } from 'lucide-react';
import { orders, formatINR } from '@/lib/dummy-data';

export default function ProfilePage() {
  const recentOrders = orders.slice(0, 3);
  return (
    <div>
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold">My Profile</h1>
        <p className="text-slate-500 text-sm mt-1">Manage your account settings and preferences</p>

        <div className="mt-8 grid lg:grid-cols-[280px_1fr] gap-6">
          <aside className="space-y-1">
            <Card className="p-5 text-center">
              <img src="https://i.pravatar.cc/150?img=12" alt="me" className="h-20 w-20 rounded-full mx-auto ring-4 ring-orange-100" />
              <h3 className="font-bold mt-3">Rohit Sharma</h3>
              <p className="text-xs text-slate-500">rohit@example.com</p>
              <Badge variant="accent" className="mt-2">Gold Member</Badge>
            </Card>
            <Card className="p-2">
              {[{ icon: User, label: 'Profile', active: true },{ icon: Package, label: 'My Orders' },{ icon: Heart, label: 'Wishlist' },{ icon: MapPin, label: 'Addresses' },{ icon: CreditCard, label: 'Payment Methods' },{ icon: Shield, label: 'Security' }].map((it) => (
                <button key={it.label} className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm ${it.active ? 'bg-slate-900 text-white' : 'hover:bg-slate-100'}`}>
                  <it.icon className="h-4 w-4" /> {it.label}
                </button>
              ))}
              <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm hover:bg-red-50 hover:text-red-600 mt-2"><LogOut className="h-4 w-4" /> Logout</button>
            </Card>
          </aside>

          <div className="space-y-6">
            <Card className="p-6">
              <div className="flex justify-between items-start mb-6">
                <h3 className="font-bold text-lg">Personal Information</h3>
                <Button variant="outline" size="sm"><Edit3 className="h-4 w-4" /> Edit</Button>
              </div>
              <div className="grid sm:grid-cols-2 gap-4 text-sm">
                <div><div className="text-xs text-slate-500">Full Name</div><div className="font-medium mt-1">Rohit Sharma</div></div>
                <div><div className="text-xs text-slate-500">Date of Birth</div><div className="font-medium mt-1">14 Feb 1992</div></div>
                <div><div className="text-xs text-slate-500 flex items-center gap-1"><Mail className="h-3 w-3" /> Email</div><div className="font-medium mt-1">rohit@example.com</div></div>
                <div><div className="text-xs text-slate-500 flex items-center gap-1"><Phone className="h-3 w-3" /> Phone</div><div className="font-medium mt-1">+91 98765 43210</div></div>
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
                  <p className="font-medium">Rohit Sharma <Badge variant="info" className="ml-2">Home</Badge></p>
                  <p className="text-slate-600 mt-1 leading-relaxed">A-14, Sea Breeze Society, Bandra West, Mumbai, Maharashtra — 400050, India</p>
                  <p className="text-slate-500 mt-1">+91 98765 43210</p>
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h3 className="font-bold text-lg">Recent Orders</h3>
                <Link href="/orders" className="text-sm font-semibold text-orange-600">View all</Link>
              </div>
              <div className="space-y-3">
                {recentOrders.map((o) => (
                  <div key={o.id} className="flex items-center gap-3 p-3 rounded-xl bg-slate-50">
                    <div className="h-10 w-10 rounded-lg bg-white flex items-center justify-center"><Package className="h-5 w-5 text-slate-500" /></div>
                    <div className="flex-1">
                      <div className="font-semibold text-sm">{o.id}</div>
                      <div className="text-xs text-slate-500">{o.items} items — {o.date}</div>
                    </div>
                    <div className="text-right">
                      <div className="font-bold text-sm">{formatINR(o.amount)}</div>
                      <Badge variant={o.delivery === 'Delivered' ? 'success' : 'info'}>{o.delivery}</Badge>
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
