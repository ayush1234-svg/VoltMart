import { connectDB } from '@/server/config/db.js';
import { Product } from '@/server/models/Product.js';
import { Category } from '@/server/models/Category.js';
import { User } from '@/server/models/User.js';
import { hashPassword } from '@/server/utils/auth.js';
import { products as seedProducts, categories as seedCategories, customers as seedCustomers } from '@/lib/dummy-data.js';

let seeded = false;

export async function ensureSeed() {
  if (seeded) return;
  await connectDB();
  const [pc, cc, uc] = await Promise.all([Product.countDocuments(), Category.countDocuments(), User.countDocuments({ role: 'admin' })]);

  if (cc === 0) {
    await Category.insertMany(seedCategories.map((c) => ({ _id: c.id, name: c.name, slug: c.slug, image: c.image, icon: c.icon, count: c.count })));
  }
  if (pc === 0) {
    await Product.insertMany(seedProducts.map((p) => ({
      _id: p.id, name: p.name, brand: p.brand, category: p.category, price: p.price, oldPrice: p.oldPrice,
      discount: Math.round(((p.oldPrice - p.price) / p.oldPrice) * 100), image: p.image, gallery: p.gallery || [p.image],
      rating: p.rating, reviews: p.reviews, stock: p.stock, description: p.description, specs: p.specs, tags: p.tags || [], status: 'active',
    })));
  }
  if (uc === 0) {
    const adminPw = await hashPassword('admin123');
    await User.create({ _id: 'admin-1', name: 'Admin User', email: 'admin@voltmart.in', password: adminPw, role: 'admin', avatar: 'https://i.pravatar.cc/150?img=68' });
    // Seed some customers (no password - only for admin views) - bulk insert to avoid N+1
    const emails = seedCustomers.map((c) => c.email);
    const existing = new Set((await User.find({ email: { $in: emails } }).select('email').lean()).map((u) => u.email));
    const toInsert = seedCustomers.filter((c) => !existing.has(c.email)).map((c) => ({
      _id: c.id, name: c.name, email: c.email, phone: c.phone, avatar: c.avatar, status: c.status, role: 'customer',
    }));
    if (toInsert.length) await User.insertMany(toInsert);
  }
  seeded = true;
}
