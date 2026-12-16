import { useEffect, useState } from 'react';
import { orderApi } from '@/services/api';
import { useAuth } from '@/context/AuthContext';
import type { Order } from '@/types';
import { fmtNpr, fmtDate } from '@/utils/format';
import { SectionHeading, Badge, EmptyState, Spinner } from '@/components/ui/Shared';
import { Inbox, Check, X } from 'lucide-react';

export default function FarmerOrders() {
  const { user } = useAuth();
  const [orders, setOrders] = useState<Order[] | null>(null);
  const load = () => orderApi.listMine().then(setOrders).catch(() => setOrders([]));
  useEffect(() => { load(); }, []);

  const act = async (o: Order, status: Order['status'], note: string) => {
    try {
      await orderApi.updateStatus(o.id, status, note);
      load();
    } catch {
      // The orders list remains available; status failures do not change its data.
    }
  };

  if (!orders) return <Spinner />;
  const mine = orders.filter((o) => o.items.some((i) => i.farmerId === (user?.id ?? 'f1')) || o.items.some((i) => i.farmerName));

  return (
    <div>
      <SectionHeading title="Incoming Orders" subtitle="Accept, prepare and hand over to delivery." />
      {mine.length === 0 ? (
        <EmptyState icon={<Inbox size={26} />} title="No orders yet" body="Orders for your products will appear here." />
      ) : (
        <div className="space-y-4">
          {mine.map((o) => (
            <div key={o.id} className="card p-5">
              <div className="flex flex-wrap items-center gap-3">
                <div><p className="font-semibold text-gray-900">{o.code}</p>
                  <p className="text-xs text-gray-500">{o.customerName} · {fmtDate(o.createdAt)}</p></div>
                <Badge status={o.status} />
                <span className="ml-auto font-semibold text-primary-800">{fmtNpr(o.total)}</span>
              </div>
              <div className="mt-3 space-y-1.5 border-t border-gray-100 pt-3 text-sm text-gray-600">
                {o.items.map((i) => <p key={i.productId}>{i.quantity} {i.unit} × {i.name}</p>)}
                <p className="text-xs text-gray-400">Deliver to: {o.address.municipality}, Ward {o.address.ward}, {o.address.district}</p>
              </div>
              {['confirmed'].includes(o.status) && (
                <div className="mt-3 flex gap-2">
                  <button onClick={() => act(o, 'accepted', 'Accepted by farmer')} className="btn-primary !py-1.5 text-xs"><Check size={13} /> Accept</button>
                  <button onClick={() => act(o, 'rejected', 'Rejected by farmer – unable to fulfil')} className="btn-secondary !py-1.5 text-xs !text-red-600"><X size={13} /> Reject</button>
                </div>
              )}
              {['accepted'].includes(o.status) && (
                <div className="mt-3 flex gap-2">
                  <button onClick={() => act(o, 'preparing', 'Preparing order')} className="btn-primary !py-1.5 text-xs">Start preparing</button>
                </div>
              )}
              {['preparing'].includes(o.status) && (
                <div className="mt-3 flex gap-2">
                  <button onClick={() => act(o, 'ready_for_pickup', 'Ready for pickup')} className="btn-primary !py-1.5 text-xs">Mark ready for pickup</button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
