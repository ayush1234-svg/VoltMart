import Navbar from '@/components/customer/Navbar';
import Footer from '@/components/customer/Footer';
import { Card } from '@/components/ui/atoms';
import { Award, Truck, Users, ShieldCheck, Sparkles, Target } from 'lucide-react';

export default function AboutPage() {
  return (
    <div>
      <Navbar />
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 text-white">
        <div className="absolute inset-0 opacity-30" style={{ backgroundImage: 'radial-gradient(circle at 20% 20%, rgba(249,115,22,0.35), transparent 40%), radial-gradient(circle at 80% 60%, rgba(99,102,241,0.4), transparent 40%)' }} />
        <div className="relative max-w-5xl mx-auto px-4 py-20 text-center">
          <p className="text-sm uppercase tracking-widest text-orange-400 font-semibold">Our Story</p>
          <h1 className="text-4xl md:text-6xl font-extrabold mt-3">Building India's most-loved <br /><span className="bg-gradient-to-r from-orange-400 to-pink-500 bg-clip-text text-transparent">electronics store</span></h1>
          <p className="mt-6 text-slate-300 max-w-2xl mx-auto">VoltMart was founded in 2020 with one mission — to make premium electronics accessible, affordable, and delightful to buy. Today, we serve over 50,000 happy customers across 500+ cities.</p>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 py-16">
        <div className="grid md:grid-cols-4 gap-6">
          {[{ n: '50k+', l: 'Happy Customers' },{ n: '10k+', l: 'Products' },{ n: '500+', l: 'Cities Served' },{ n: '4.8/5', l: 'Customer Rating' }].map((s) => (
            <Card key={s.l} className="p-6 text-center">
              <div className="text-3xl font-extrabold bg-gradient-to-br from-orange-500 to-pink-600 bg-clip-text text-transparent">{s.n}</div>
              <div className="text-sm text-slate-500 mt-1">{s.l}</div>
            </Card>
          ))}
        </div>

        <div className="mt-16 grid md:grid-cols-2 gap-10 items-center">
          <img src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=900&auto=format&fit=crop" alt="team" className="rounded-2xl shadow-lg aspect-[4/3] object-cover" />
          <div>
            <p className="text-sm uppercase tracking-widest text-orange-600 font-semibold">Our Mission</p>
            <h2 className="text-3xl font-bold mt-2">Making technology accessible to every home</h2>
            <p className="mt-4 text-slate-600 leading-relaxed">We source only genuine products directly from authorized distributors, offer competitive pricing through our optimized supply chain, and back everything with world-class after-sales support.</p>
            <div className="mt-6 space-y-3">
              {[{ icon: Target, t: 'Customer-first approach' },{ icon: ShieldCheck, t: '100% genuine products' },{ icon: Sparkles, t: 'Handpicked premium collection' }].map(({ icon: I, t }) => (
                <div key={t} className="flex items-center gap-3"><div className="h-8 w-8 rounded-lg bg-orange-100 flex items-center justify-center"><I className="h-4 w-4 text-orange-600" /></div><span className="font-medium">{t}</span></div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-20">
          <h2 className="text-3xl font-bold text-center">Why choose VoltMart?</h2>
          <div className="mt-8 grid md:grid-cols-3 gap-4">
            {[{ icon: Award, t: 'Award-Winning Service', s: 'Recognized 3 years in a row for best customer experience' },{ icon: Truck, t: 'Fast & Free Delivery', s: 'Free shipping on all orders above ₹499. Same-day in metros.' },{ icon: Users, t: 'Trusted by Millions', s: 'Rated 4.8/5 by over 50,000 verified customers pan-India.' }].map(({ icon: I, t, s }) => (
              <Card key={t} className="p-6">
                <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-orange-500 to-pink-600 flex items-center justify-center text-white mb-4"><I className="h-6 w-6" /></div>
                <h3 className="font-bold">{t}</h3>
                <p className="text-sm text-slate-600 mt-2">{s}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}
