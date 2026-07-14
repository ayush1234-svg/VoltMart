import mongoose from 'mongoose';
const PaymentSchema = new mongoose.Schema({
  _id: String,
  orderId: { type: String, index: true },
  customer: String,
  amount: Number,
  method: String,
  status: { type: String, enum: ['Paid','Pending','Failed','Refunded'], default: 'Pending' },
  razorpayOrderId: String,
  razorpayPaymentId: String,
  razorpaySignature: String,
}, { timestamps: true, _id: false });
export const Payment = mongoose.models.Payment || mongoose.model('Payment', PaymentSchema);
