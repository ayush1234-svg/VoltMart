import mongoose from 'mongoose';
const ReviewSchema = new mongoose.Schema({
  _id: String,
  productId: { type: String, index: true },
  customerId: String,
  customerName: String,
  rating: Number,
  review: String,
}, { timestamps: true, _id: false });
export const Review = mongoose.models.Review || mongoose.model('Review', ReviewSchema);
