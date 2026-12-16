import { COMPLAINTS } from '@/data/seed';
import { SectionHeading, EmptyState, Badge } from '@/components/ui/Shared';
import { MessageSquareWarning } from 'lucide-react';
import { fmtDate } from '@/utils/format';
import { useState } from 'react';

export default function AdminComplaints() {
  const [items, setItems] = useState(COMPLAINTS);
  const resolve = (id: string) => setItems((prev) => prev.map((c) => (c.id === id ? { ...c, status: 'resolved' } : c)));

  return (
    <div>
      <SectionHeading title="Complaints & Reports" subtitle="Customer issues raised through support channels." />
      {items.length === 0 ? (
        <EmptyState icon={<MessageSquareWarning size={24} />} title="No complaints" body="Customer reports will appear here." />
      ) : (
        <div className="space-y-4">
          {items.map((c) => (
            <div key={c.id} className="card p-5">
              <div className="flex flex-wrap items-center gap-3">
                <p className="font-semibold text-gray-900">{c.subject}</p>
                <Badge status={c.status === 'open' ? 'preparing' : 'delivered'} />
                <span className="ml-auto text-xs text-gray-400">{c.userName} · {fmtDate(c.createdAt)}</span>
              </div>
              {c.orderCode && <p className="mt-1 text-xs text-gray-500">Order: {c.orderCode}</p>}
              <p className="mt-2 text-sm text-gray-600">{c.message}</p>
              {c.status === 'open' && (
                <button onClick={() => resolve(c.id)} className="btn-primary mt-3 !py-1.5 text-xs">Mark resolved</button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
