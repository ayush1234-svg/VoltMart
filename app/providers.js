'use client';
import { AuthProvider } from '@/lib/auth-context';
import { CartProvider } from '@/lib/cart-context';
import Script from 'next/script';

export default function Providers({ children }) {
  return (
    <AuthProvider>
      <CartProvider>
        <Script src="https://accounts.google.com/gsi/client" strategy="afterInteractive" />
        <Script src="https://checkout.razorpay.com/v1/checkout.js" strategy="afterInteractive" />
        {children}
      </CartProvider>
    </AuthProvider>
  );
}
