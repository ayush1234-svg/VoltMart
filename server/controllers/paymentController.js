import { connectDB } from '@/server/config/db.js';
import { Order } from '@/server/models/Order.js';
import { Payment } from '@/server/models/Payment.js';
import { Product } from '@/server/models/Product.js';
import { ok, bad } from '@/server/middleware/auth.js';
import { createRazorpayOrder, verifyRazorpaySignature } from '@/server/services/razorpay.js';
import { uuid } from '@/server/utils/auth.js';

export async function createPaymentOrder(request, { user }) {
  await connectDB();
  const { orderId } = await request.json();
  const order = await Order.findById(orderId);
  if (!order) return bad('Order not found', 404);
  if (order.customerId !== user.id) return bad('Forbidden', 403);
  const rzp = await createRazorpayOrder({ amount: order.amount, currency: 'INR', receipt: order.code, notes: { orderId: order._id, customerId: user.id } });
  order.razorpayOrderId = rzp.id;
  await order.save();
  return ok({
    razorpayOrderId: rzp.id,
    amount: rzp.amount,
    currency: rzp.currency,
    keyId: process.env.RAZORPAY_KEY_ID,
    orderCode: order.code,
    orderDbId: order._id,
  });
}

export async function verifyPayment(request, { user }) {
  await connectDB();
  const { orderId, razorpay_order_id, razorpay_payment_id, razorpay_signature } = await request.json();
  const valid = verifyRazorpaySignature({ razorpay_order_id, razorpay_payment_id, razorpay_signature });
  if (!valid) return bad('Invalid signature', 400);

  const order = await Order.findById(orderId);
  if (!order) return bad('Order not found', 404);
  order.paymentStatus = 'Paid';
  order.orderStatus = 'Confirmed';
  order.razorpayPaymentId = razorpay_payment_id;
  order.razorpaySignature = razorpay_signature;
  await order.save();

  // Reduce stock
  for (const it of order.items) {
    await Product.updateOne({ _id: it.productId }, { $inc: { stock: -it.quantity } });
  }

  // Create payment record
  await Payment.create({
    _id: 'TXN' + Date.now(),
    orderId: order._id,
    customer: order.customerName,
    amount: order.amount,
    method: 'Razorpay',
    status: 'Paid',
    razorpayOrderId: razorpay_order_id,
    razorpayPaymentId: razorpay_payment_id,
    razorpaySignature: razorpay_signature,
  });

  return ok({ message: 'Payment verified', order: { id: order._id, code: order.code, amount: order.amount, paymentStatus: order.paymentStatus, orderStatus: order.orderStatus } });
}
