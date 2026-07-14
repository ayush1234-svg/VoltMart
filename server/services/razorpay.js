import Razorpay from 'razorpay';
import crypto from 'crypto';

const keyId = process.env.RAZORPAY_KEY_ID;
const keySecret = process.env.RAZORPAY_KEY_SECRET;

export const razorpay = new Razorpay({ key_id: keyId, key_secret: keySecret });

export async function createRazorpayOrder({ amount, currency = 'INR', receipt, notes = {} }) {
  return razorpay.orders.create({ amount: Math.round(amount * 100), currency, receipt, notes });
}

export function verifyRazorpaySignature({ razorpay_order_id, razorpay_payment_id, razorpay_signature }) {
  const expected = crypto
    .createHmac('sha256', keySecret)
    .update(`${razorpay_order_id}|${razorpay_payment_id}`)
    .digest('hex');
  return expected === razorpay_signature;
}
