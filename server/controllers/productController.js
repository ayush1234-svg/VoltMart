import { connectDB } from '@/server/config/db.js';
import { Product } from '@/server/models/Product.js';
import { Category } from '@/server/models/Category.js';
import { ensureSeed } from '@/server/services/seed.js';
import { ok, bad } from '@/server/middleware/auth.js';
import { uuid } from '@/server/utils/auth.js';

const serialize = (p) => ({
  id: p._id, name: p.name, brand: p.brand, category: p.category, price: p.price, oldPrice: p.oldPrice,
  image: p.image, gallery: p.gallery, rating: p.rating, reviews: p.reviews, stock: p.stock,
  description: p.description, specs: p.specs, tags: p.tags, discount: p.discount,
});

export async function listProducts(request) {
  await ensureSeed();
  const { searchParams } = new URL(request.url);
  const q = searchParams.get('q');
  const category = searchParams.get('category');
  const maxPrice = parseInt(searchParams.get('maxPrice') || '0');
  const sort = searchParams.get('sort') || 'popular';
  const filter = { status: 'active' };
  if (category && category !== 'all') filter.category = category;
  if (maxPrice) filter.price = { $lte: maxPrice };
  if (q) filter.name = { $regex: q, $options: 'i' };
  const sortMap = { 'price-low': { price: 1 }, 'price-high': { price: -1 }, rating: { rating: -1 }, popular: { reviews: -1 } };
  const products = await Product.find(filter).sort(sortMap[sort] || {}).limit(500).lean();
  return ok({ products: products.map(serialize) });
}

export async function getProduct(request, { id }) {
  await ensureSeed();
  const p = await Product.findById(id).lean();
  if (!p) return bad('Product not found', 404);
  return ok({ product: serialize(p) });
}

export async function listCategories() {
  await ensureSeed();
  const cats = await Category.find().lean();
  return ok({ categories: cats.map((c) => ({ id: c._id, name: c.name, slug: c.slug, image: c.image, icon: c.icon, count: c.count })) });
}

export async function adminCreateProduct(request) {
  await connectDB();
  const body = await request.json();
  const id = 'p' + uuid().slice(0, 8);
  const p = await Product.create({ _id: id, ...body, status: 'active' });
  return ok({ product: serialize(p.toObject()) });
}

export async function adminUpdateProduct(request, { id }) {
  await connectDB();
  const body = await request.json();
  const p = await Product.findByIdAndUpdate(id, body, { new: true }).lean();
  if (!p) return bad('Not found', 404);
  return ok({ product: serialize(p) });
}

export async function adminDeleteProduct(_req, { id }) {
  await connectDB();
  await Product.findByIdAndUpdate(id, { status: 'archived' });
  return ok({ message: 'Archived' });
}

export async function adminListInventory() {
  await ensureSeed();
  const products = await Product.find().limit(1000).lean();
  return ok({
    inventory: products.map((p) => ({
      id: p._id,
      product: p.name,
      category: p.category,
      quantity: p.stock,
      status: p.stock === 0 ? 'Out of Stock' : p.stock < 15 ? 'Low Stock' : 'In Stock',
      updated: (p.updatedAt || p.createdAt || new Date()).toISOString().slice(0, 10),
    })),
  });
}

export async function adminUpdateInventory(request, { id }) {
  await connectDB();
  const { quantity, restock } = await request.json();
  const p = await Product.findById(id);
  if (!p) return bad('Not found', 404);
  if (typeof quantity === 'number') p.stock = quantity;
  if (typeof restock === 'number') p.stock = (p.stock || 0) + restock;
  await p.save();
  return ok({ product: serialize(p.toObject()) });
}
