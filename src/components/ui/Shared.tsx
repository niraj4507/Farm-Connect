import { Star } from 'lucide-react';
import type { ReactNode } from 'react';
import { STATUS_COLOR, STATUS_LABEL } from '@/utils/format';

export function Badge({ status }: { status: string }) {
  return (
    <span className={`badge ${STATUS_COLOR[status] ?? 'bg-gray-100 text-gray-700'}`}>
      {STATUS_LABEL[status] ?? status}
    </span>
  );
}

export function SectionHeading({ eyebrow, title, subtitle, action }: {
  eyebrow?: string; title: string; subtitle?: string; action?: ReactNode;
}) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
      <div className="max-w-2xl">
        {eyebrow && (
          <p className="mb-2 text-xs font-extrabold uppercase tracking-[0.16em] text-primary-700">{eyebrow}</p>
        )}
        <h2 className="font-display text-2xl font-extrabold leading-tight tracking-tight text-primary-900 sm:text-3xl">{title}</h2>
        {subtitle && <p className="mt-2 max-w-xl text-sm leading-6 text-gray-500 sm:text-base">{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}

export function StatCard({ icon, label, value, sub, tone = 'bg-primary-50 text-primary-700' }: {
  icon: ReactNode; label: string; value: string | number; sub?: string; tone?: string;
}) {
  return (
    <div className="card flex items-center gap-4 p-5">
      <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${tone}`}>{icon}</span>
      <div className="min-w-0">
        <p className="truncate text-sm text-gray-500">{label}</p>
        <p className="font-display text-xl font-bold text-gray-900">{value}</p>
        {sub && <p className="text-xs text-gray-400">{sub}</p>}
      </div>
    </div>
  );
}

export function EmptyState({ icon, title, body, action }: {
  icon: ReactNode; title: string; body: string; action?: ReactNode;
}) {
  return (
    <div className="card flex flex-col items-center justify-center px-6 py-16 text-center">
      <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary-50 text-primary-400">{icon}</span>
      <h3 className="mt-4 font-semibold text-gray-800">{title}</h3>
      <p className="mt-1 max-w-sm text-sm text-gray-500">{body}</p>
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}

export function Spinner({ label = 'Loading…' }: { label?: string }) {
  return (
    <div className="flex flex-col items-center justify-center py-20" role="status" aria-live="polite">
      <span className="h-10 w-10 animate-spin rounded-full border-4 border-primary-200 border-t-primary-700" />
      <p className="mt-3 text-sm text-gray-500">{label}</p>
    </div>
  );
}

export function Toast({ message, tone = 'success', onDone }: {
  message: string; tone?: 'success' | 'error'; onDone: () => void;
}) {
  if (!message) return null;
  return (
    <div
      role="alert"
      className={`fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-xl px-5 py-3 text-sm font-medium text-white shadow-lg ${
        tone === 'success' ? 'bg-primary-700' : 'bg-red-600'
      }`}
      onClick={onDone}
    >
      {message}
    </div>
  );
}

export function RatingStars({ rating, size = 16, showValue = false }: {
  rating: number; size?: number; showValue?: boolean;
}) {
  return (
    <span className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <Star key={i} size={size} className={i <= Math.round(rating) ? 'fill-accent text-accent' : 'text-gray-300'} />
      ))}
      {showValue && <span className="ml-1 text-sm font-semibold text-gray-700">{rating.toFixed(1)}</span>}
    </span>
  );
}
