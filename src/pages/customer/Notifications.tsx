import { BellRing } from 'lucide-react';
import { miscApi } from '@/services/api';
import { useEffect, useState } from 'react';
import type { Notification } from '@/types';
import { SectionHeading } from '@/components/ui/Shared';
import { fmtDateTime } from '@/utils/format';

export default function Notifications() {
  const [items, setItems] = useState<Notification[] | null>(null);
  useEffect(() => { miscApi.notifications('c1').then(setItems); }, []);

  return (
    <div>
      <SectionHeading title="Notifications" subtitle="Order updates, rescue deals and platform news." />
      {!items ? (
        <div className="card p-10 text-center text-gray-400">Loading…</div>
      ) : items.length === 0 ? (
        <div className="card p-10 text-center text-gray-500">No notifications yet.</div>
      ) : (
        <div className="card divide-y divide-gray-100">
          {items.map((n) => (
            <div key={n.id} className={`flex items-start gap-3 p-5 ${!n.read ? 'bg-primary-50/40' : ''}`}>
              <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary-100 text-primary-700">
                <BellRing size={16} />
              </span>
              <div className="flex-1">
                <p className="text-sm font-semibold text-gray-900">{n.title}</p>
                <p className="mt-0.5 text-sm text-gray-600">{n.body}</p>
                <p className="mt-1 text-xs text-gray-400">{fmtDateTime(n.createdAt)}</p>
              </div>
              {!n.read && <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-accent" />}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
