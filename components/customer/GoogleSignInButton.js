'use client';
import { useEffect, useRef } from 'react';
import { useAuth } from '@/lib/auth-context';
import { useRouter } from 'next/navigation';

export default function GoogleSignInButton({ text = 'signin_with' }) {
  const ref = useRef(null);
  const { google } = useAuth();
  const router = useRouter();

  useEffect(() => {
    let tries = 0;
    const init = () => {
      const g = typeof window !== 'undefined' && window.google;
      if (!g || !g.accounts || !g.accounts.id) {
        if (tries++ < 40) return setTimeout(init, 200);
        return;
      }
      g.accounts.id.initialize({
        client_id: process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID,
        callback: async (resp) => {
          try {
            const user = await google(resp.credential);
            if (user.role === 'admin') router.push('/admin/dashboard');
            else router.push('/');
          } catch (e) { alert('Google sign-in failed: ' + e.message); }
        },
      });
      if (ref.current) {
        g.accounts.id.renderButton(ref.current, {
          theme: 'outline', size: 'large', text, shape: 'rectangular', logo_alignment: 'center', width: 320,
        });
      }
    };
    init();
  }, [google, router, text]);

  return <div ref={ref} className="flex justify-center min-h-[44px]" />;
}
