import type { Order } from '@/types';
import { deliveryApi } from '@/services/api';
import { SectionHeading, Badge, EmptyState, Spinner } from '@/components/ui/Shared';
import { History } from 'lucide-react';
import { fmtNpr, fmtDateTime } from '@/utils/format';
import { useEffect, useState } from 'react';

export default function DeliveryHistory() {
  const [orders, setOrders] = useState<Order[] | null>(null);
  useEffect(() => { deliveryApi.assignments().then(setOrders); }, []);
  if (!orders) return <Spinner />;
  const delivered = orders.filter((o) => o.status === 'delivered');

  return (
    <div>
      <SectionHeading title="Delivery History" subtitle="Completed and attempted deliveries." />
      {delivered.length === 0 ? (
        <EmptyState icon={<History size={24} />} title="No completed deliveries yet" body="Finished assignments appear here." />
      ) : (
        <div className="card divide-y divide-gray-100">
          {delivered.map((o) => (
            <div key={o.id} className="flex flex-wrap items-center gap-3 p-4">
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-gray-900">{o.code}</p>
                <p className="text-xs text-gray-500">Delivered to {o.address.fullName}, {o.address.district} · {fmtDateTime(o.createdAt)}</p>
              </div>
              <Badge status={o.status} />
              <span className="text-sm font-semibold text-primary-800">{fmtNpr(Math.round(o.total * 0.08))} earned</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
