'use client';
import { forwardRef } from 'react';

export const Button = forwardRef(function Button({ children, variant = 'primary', size = 'md', className = '', ...props }, ref) {
  const variants = {
    primary: 'bg-slate-900 text-white hover:bg-slate-800 shadow-sm',
    secondary: 'bg-slate-100 text-slate-900 hover:bg-slate-200',
    accent: 'bg-orange-500 text-white hover:bg-orange-600 shadow-sm',
    outline: 'border border-slate-300 bg-white text-slate-900 hover:bg-slate-50',
    ghost: 'text-slate-700 hover:bg-slate-100',
    danger: 'bg-red-500 text-white hover:bg-red-600',
    success: 'bg-emerald-500 text-white hover:bg-emerald-600',
  };
  const sizes = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2.5 text-sm',
    lg: 'px-6 py-3 text-base',
    icon: 'p-2',
  };
  return (
    <button ref={ref} className={`inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-all disabled:opacity-50 disabled:pointer-events-none focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-slate-400 ${variants[variant]} ${sizes[size]} ${className}`} {...props}>{children}</button>
  );
});

export const Input = forwardRef(function Input({ className = '', icon: Icon, ...props }, ref) {
  return (
    <div className="relative w-full">
      {Icon && <Icon className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />}
      <input ref={ref} className={`w-full ${Icon ? 'pl-10' : 'pl-4'} pr-4 py-2.5 rounded-lg border border-slate-200 bg-white text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-900/10 focus:border-slate-900 transition ${className}`} {...props} />
    </div>
  );
});

export function Card({ children, className = '', hover = false }) {
  return <div className={`bg-white rounded-2xl border border-slate-200/70 shadow-sm ${hover ? 'transition hover:shadow-lg hover:-translate-y-0.5' : ''} ${className}`}>{children}</div>;
}

export function Badge({ children, variant = 'default', className = '' }) {
  const variants = {
    default: 'bg-slate-100 text-slate-700',
    success: 'bg-emerald-100 text-emerald-700',
    warning: 'bg-amber-100 text-amber-700',
    danger: 'bg-red-100 text-red-700',
    info: 'bg-blue-100 text-blue-700',
    accent: 'bg-orange-100 text-orange-700',
    purple: 'bg-purple-100 text-purple-700',
  };
  return <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium ${variants[variant]} ${className}`}>{children}</span>;
}

export function Skeleton({ className = '' }) {
  return <div className={`shimmer rounded-lg ${className}`} />;
}

export function EmptyState({ icon: Icon, title, description, action }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      {Icon && <div className="h-16 w-16 rounded-full bg-slate-100 flex items-center justify-center mb-4"><Icon className="h-8 w-8 text-slate-400" /></div>}
      <h3 className="text-lg font-semibold text-slate-900">{title}</h3>
      <p className="text-sm text-slate-500 mt-1 max-w-sm">{description}</p>
      {action && <div className="mt-6">{action}</div>}
    </div>
  );
}

export function Pagination({ page = 1, total = 10, onChange }) {
  const pages = Array.from({ length: Math.min(total, 5) }, (_, i) => i + 1);
  return (
    <div className="flex items-center justify-center gap-2 mt-8">
      <Button variant="outline" size="sm" onClick={() => onChange?.(Math.max(1, page - 1))} disabled={page === 1}>Prev</Button>
      {pages.map((p) => (
        <button key={p} onClick={() => onChange?.(p)} className={`h-9 w-9 rounded-lg text-sm font-medium ${p === page ? 'bg-slate-900 text-white' : 'bg-white border border-slate-200 hover:bg-slate-50'}`}>{p}</button>
      ))}
      <Button variant="outline" size="sm" onClick={() => onChange?.(Math.min(total, page + 1))} disabled={page === total}>Next</Button>
    </div>
  );
}

export function Modal({ open, onClose, title, children }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-md p-6">
        {title && <h3 className="text-lg font-semibold mb-4">{title}</h3>}
        {children}
      </div>
    </div>
  );
}
