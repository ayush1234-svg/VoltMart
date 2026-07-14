import { connectDB } from '@/server/config/db.js';
import { Order } from '@/server/models/Order.js';
import { Product } from '@/server/models/Product.js';
import { Payment } from '@/server/models/Payment.js';
import { User } from '@/server/models/User.js';
import { ok, bad } from '@/server/middleware/auth.js';
import { shortId, uuid } from '@/server/utils/auth.js';

const serialize = (o) => ({
  id: o._id, code: o.code, customerId: o.customerId, customerName: o.customerName, customerEmail: o.customerEmail,
  date: (o.createdAt || new Date()).toISOString().slice(0, 10),
  items: o.itemsCount || (o.items ? o.items.length : 0),
  products: (o.items || []).map((i) => i.name),
  amount: o.amount, subtotal: o.subtotal, discount: o.discount, delivery: o.delivery,
  payment: o.paymentStatus, delivery_status: o.orderStatus,
  method: o.method, address: o.address,
  razorpayOrderId: o.razorpayOrderId, razorpayPaymentId: o.razorpayPaymentId,
});

export async function createOrder(request, { user }) {
  await connectDB();
  const body = await request.json();
  const { items, address, method = 'Razorpay' } = body;
  if (!items || !items.length) return bad('Cart is empty');

  // Validate stock and compute total server-side
  const productIds = items.map((i) => i.productId || i.id);
  const products = await Product.find({ _id: { $in: productIds } }).lean();
  const pMap = Object.fromEntries(products.map((p) => [p._id, p]));

  const orderItems = [];
  let subtotal = 0;
  for (const it of items) {
    const pid = it.productId || it.id;
    const p = pMap[pid];
    if (!p) return bad(`Product ${pid} not found`);
    if (p.stock < it.quantity) return bad(`${p.name} is Out of Stock (${p.stock} available)`);
    subtotal += p.price * it.quantity;
    orderItems.push({ productId: pid, name: p.name, image: p.image, price: p.price, quantity: it.quantity });
  }
  const discount = Math.round(subtotal * 0.05);
  const delivery = subtotal > 499 ? 0 : 99;
  const amount = subtotal - discount + delivery;

  const code = 'ORD-' + Math.floor(10000 + Math.random() * 90000);
  const order = await Order.create({
    _id: uuid(), code, customerId: user.id, customerName: user.name, customerEmail: user.email,
    items: orderItems, itemsCount: orderItems.reduce((s, i) => s + i.quantity, 0),
    subtotal, discount, delivery, amount, address, method, paymentStatus: 'Pending', orderStatus: 'Pending',
  });
  return ok({ order: serialize(order.toObject()) });
}

export async function listMyOrders(request, { user }) {
  await connectDB();
  const orders = await Order.find({ customerId: user.id }).sort({ createdAt: -1 }).limit(100).lean();
  return ok({ orders: orders.map(serialize) });
}

export async function adminListOrders() {
  await connectDB();
  const orders = await Order.find().sort({ createdAt: -1 }).limit(500).lean();
  return ok({ orders: orders.map(serialize) });
}

export async function adminUpdateOrderStatus(request, { id }) {
  await connectDB();
  const { orderStatus, paymentStatus } = await request.json();
  const order = await Order.findById(id);
  if (!order) return bad('Order not found', 404);
  if (orderStatus) order.orderStatus = orderStatus;
  if (paymentStatus) order.paymentStatus = paymentStatus;

  // Deduct stock ONCE when order is dispatched (Out for Delivery)
  if (orderStatus === 'Out for Delivery' && !order.stockDeducted && order.items?.length) {
    const bulkOps = order.items.map((it) => ({
      updateOne: { filter: { _id: it.productId }, update: { $inc: { stock: -it.quantity } } },
    }));
    await Product.bulkWrite(bulkOps);
    order.stockDeducted = true;
  }

  await order.save();
  return ok({ order: serialize(order.toObject()) });
}

export async function dashboardStats() {
  await connectDB();
  const [orders, users, products] = await Promise.all([
    Order.find({ paymentStatus: 'Paid' }).select('amount').limit(5000).lean(),
    User.countDocuments({ role: 'customer' }),
    Product.find().select('_id name category stock').limit(1000).lean(),
  ]);
  const revenue = orders.reduce((s, o) => s + (o.amount || 0), 0);
  const lowStock = products.filter((p) => p.stock < 15).length;
  const recentOrders = await Order.find().sort({ createdAt: -1 }).limit(6).lean();
  const recentCustomers = await User.find({ role: 'customer' }).sort({ createdAt: -1 }).limit(5).lean();
  return ok({
    stats: { revenue, orders: orders.length, customers: users, lowStock, revenueChange: 12.5, ordersChange: 8.2, customersChange: 15.6, lowStockChange: -3.1 },
    recentOrders: recentOrders.map(serialize),
    recentCustomers: recentCustomers.map((c) => ({ id: c._id, name: c.name, email: c.email, avatar: c.avatar, orders: 0, spending: 0 })),
    lowStockProducts: products.filter((p) => p.stock < 15).slice(0, 5).map((p) => ({ id: p._id, product: p.name, category: p.category, quantity: p.stock })),
  });
}

export async function adminListCustomers() {
  await connectDB();
  const users = await User.find({ role: 'customer' }).sort({ createdAt: -1 }).limit(500).lean();
  // Compute order stats
  const orders = await Order.find().select('customerId amount').limit(10000).lean();
  const byCustomer = orders.reduce((acc, o) => {
    acc[o.customerId] = acc[o.customerId] || { orders: 0, spending: 0 };
    acc[o.customerId].orders += 1;
    acc[o.customerId].spending += (o.amount || 0);
    return acc;
  }, {});
  return ok({
    customers: users.map((u) => ({
      id: u._id, name: u.name, email: u.email, phone: u.phone || '—', avatar: u.avatar,
      orders: byCustomer[u._id]?.orders || 0, spending: byCustomer[u._id]?.spending || 0,
      status: u.status || 'Active', joined: (u.createdAt || new Date()).toISOString().slice(0, 10),
    })),
  });
}

export async function adminListPayments() {
  await connectDB();
  const payments = await Payment.find().sort({ createdAt: -1 }).limit(500).lean();
  return ok({ payments: payments.map((p) => ({ id: p._id, orderId: p.orderId, customer: p.customer, amount: p.amount, method: p.method, status: p.status, date: (p.createdAt || new Date()).toISOString().slice(0, 10) })) });
}
