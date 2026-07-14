import mongoose from 'mongoose';

const CategorySchema = new mongoose.Schema({
  _id: String,
  name: { type: String, required: true },
  slug: { type: String, required: true, unique: true },
  image: String,
  icon: String,
  count: { type: Number, default: 0 },
}, { timestamps: true, _id: false });

export const Category = mongoose.models.Category || mongoose.model('Category', CategorySchema);
