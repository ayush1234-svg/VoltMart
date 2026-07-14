import mongoose from 'mongoose';

const OrderItemSchema = new mongoose.Schema({
  productId: String,
  name: String,
  image: String,
  price: Number,
  quantity: Number,
}, { _id: false });

const OrderSchema = new mongoose.Schema({
  _id: String,
  code: { type: String, index: true },
  customerId: { type: String, index: true },
  customerName: String,
  customerEmail: String,
  items: [OrderItemSchema],
  itemsCount: Number,
  subtotal: Number,
  discount: Number,
  delivery: Number,
  amount: Number,
  address: Object,
  method: { type: String, default: 'Razorpay' },
  paymentStatus: { type: String, enum: ['Pending','Paid','Failed','Refunded'], default: 'Pending' },
  orderStatus: { type: String, enum: ['Pending','Confirmed','Packed','Out for Delivery','Delivered','Cancelled'], default: 'Pending' },
  razorpayOrderId: String,
  razorpayPaymentId: String,
  razorpaySignature: String,
  stockDeducted: { type: Boolean, default: false },
}, { timestamps: true, _id: false });

export const Order = mongoose.models.Order || mongoose.model('Order', OrderSchema);
