'use client';
import Navbar from '@/components/customer/Navbar';
import Footer from '@/components/customer/Footer';
import { Card, Input, Button } from '@/components/ui/atoms';
import { Mail, Phone, MapPin, Clock, Send, User } from 'lucide-react';

export default function ContactPage() {
  return (
    <div>
      <Navbar />
      <section className="bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 text-white py-16">
        <div className="max-w-5xl mx-auto px-4 text-center">
          <p className="text-sm uppercase tracking-widest text-orange-400 font-semibold">Get in Touch</p>
          <h1 className="text-4xl md:text-5xl font-extrabold mt-3">We'd love to hear from you</h1>
          <p className="mt-4 text-slate-300 max-w-xl mx-auto">Have questions about a product, order, or partnership? Our team is here to help.</p>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 py-16 grid lg:grid-cols-3 gap-6">
        {[{ icon: Phone, t: 'Call Us', s: '+91 98765 43210', extra: 'Mon–Sat, 9am–9pm' },{ icon: Mail, t: 'Email Us', s: 'hello@voltmart.in', extra: 'We reply within 24h' },{ icon: MapPin, t: 'Visit Us', s: '221B Baker Street, Mumbai', extra: '400001, India' }].map(({ icon: I, t, s, extra }) => (
          <Card key={t} className="p-6 text-center">
            <div className="h-14 w-14 rounded-2xl bg-gradient-to-br from-orange-500 to-pink-600 text-white flex items-center justify-center mx-auto mb-4"><I className="h-6 w-6" /></div>
            <h3 className="font-bold">{t}</h3>
            <p className="font-semibold text-slate-900 mt-1">{s}</p>
            <p className="text-xs text-slate-500">{extra}</p>
          </Card>
        ))}
      </section>

      <section className="max-w-6xl mx-auto px-4 pb-16 grid lg:grid-cols-2 gap-8">
        <Card className="p-8">
          <h2 className="text-2xl font-bold">Send us a message</h2>
          <p className="text-sm text-slate-500 mt-1">Fill the form and we'll get back within 24 hours.</p>
          <form className="mt-6 space-y-4">
            <div className="grid sm:grid-cols-2 gap-3">
              <Input icon={User} placeholder="Full Name" />
              <Input icon={Mail} type="email" placeholder="Email" />
            </div>
            <Input placeholder="Subject" />
            <textarea rows={5} placeholder="Your message..." className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-slate-900/10 focus:border-slate-900 text-sm" />
            <Button variant="accent" size="lg">Send Message <Send className="h-4 w-4" /></Button>
          </form>
        </Card>
        <div className="space-y-4">
          <Card className="overflow-hidden">
            <div className="aspect-[4/3] bg-slate-200 relative">
              <img src="https://maps.googleapis.com/maps/api/staticmap?center=Mumbai&zoom=13&size=800x600" alt="map" className="h-full w-full object-cover" onError={(e) => { e.currentTarget.src = 'https://images.unsplash.com/photo-1524661135-423995f22d0b?w=900&auto=format&fit=crop'; }} />
              <div className="absolute inset-0 bg-black/10 flex items-center justify-center"><div className="bg-white rounded-full p-3 shadow-lg"><MapPin className="h-6 w-6 text-orange-600" /></div></div>
            </div>
          </Card>
          <Card className="p-6">
            <h3 className="font-bold flex items-center gap-2"><Clock className="h-4 w-4" /> Business Hours</h3>
            <div className="mt-4 space-y-2 text-sm">
              <div className="flex justify-between"><span className="text-slate-600">Monday – Friday</span><span className="font-medium">9:00 AM – 9:00 PM</span></div>
              <div className="flex justify-between"><span className="text-slate-600">Saturday</span><span className="font-medium">10:00 AM – 8:00 PM</span></div>
              <div className="flex justify-between"><span className="text-slate-600">Sunday</span><span className="font-medium">11:00 AM – 6:00 PM</span></div>
            </div>
          </Card>
        </div>
      </section>
      <Footer />
    </div>
  );
}
