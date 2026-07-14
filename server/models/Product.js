import mongoose from 'mongoose';

const ProductSchema = new mongoose.Schema({
  _id: String,
  name: { type: String, required: true, index: 'text' },
  brand: String,
  category: { type: String, index: true },
  description: String,
  price: { type: Number, required: true },
  oldPrice: Number,
  discount: Number,
  image: String,
  gallery: [String],
  rating: { type: Number, default: 0 },
  reviews: { type: Number, default: 0 },
  stock: { type: Number, default: 0 },
  specs: { type: Object, default: {} },
  tags: [String],
  status: { type: String, enum: ['active','archived'], default: 'active' },
}, { timestamps: true, _id: false });

export const Product = mongoose.models.Product || mongoose.model('Product', ProductSchema);
