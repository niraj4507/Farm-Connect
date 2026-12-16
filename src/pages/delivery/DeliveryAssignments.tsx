import { useEffect, useState } from 'react';
import { MapPin, PackageCheck, Lock, Phone } from 'lucide-react';
import { deliveryApi } from '@/services/api';
import type { Order } from '@/types';
import { SectionHeading, Badge, EmptyState, Spinner } from '@/components/ui/Shared';
import { fmtNpr } from '@/utils/format';

export default function DeliveryAssignments() {
  const [orders, setOrders] = useState<Order[] | null>(null);
  const [otp, setOtp] = useState<Record<string, string>>({});
  const [error, setError] = useState<Record<string, string>>({});

  const load = () =>
    Promise.all([deliveryApi.assignments(), deliveryApi.available().catch(() => [] as Order[])])
      .then(([mine, avail]) => setOrders([...avail, ...mine].filter((x) => x.status !== 'delivered')));
  useEffect(() => { load(); }, []);

  if (!orders) return <Spinner />;

  const nextAction = (o: Order): { label: string; to: Order['status'] } | null => {
    if (o.status === 'ready_for_pickup') return { label: 'Claim & pick up', to: 'picked_up' };
    if (o.status === 'delivery_assigned') return { label: 'Mark picked up', to: 'picked_up' };
    if (o.status === 'picked_up') return { label: 'Start delivery', to: 'out_for_delivery' };
    return null;
  };

  const advance = async (o: Order) => {
    const a = nextAction(o);
    if (!a) return;
    try {
      if (o.status === 'ready_for_pickup') {
        await deliveryApi.claim(o.id);
        await deliveryApi.updateStatus(o.id, 'picked_up');
      } else {
        await deliveryApi.updateStatus(o.id, a.to);
      }
      setError((e) => ({ ...e, [o.id]: '' }));
      load();
    } catch (err: unknown) {
      setError((e) => ({ ...e, [o.id]: err instanceof Error ? err.message : 'Could not update the assignment.' }));
    }
  };

  const confirmDelivery = async (o: Order) => {
    const res = await deliveryApi.completeByOtp(o.id, otp[o.id] ?? '');
    if (!res.ok) return setError((e) => ({ ...e, [o.id]: res.error! }));
    setError((e) => ({ ...e, [o.id]: '' }));
    load();
  };

  return (
    <div>
      <SectionHeading title="Active Assignments" subtitle="Pick up from farms, deliver to customers, verify with OTP." />
      {orders.length === 0 ? (
        <EmptyState icon={<PackageCheck size={26} />} title="No active assignments"
          body="New assignments appear here when farmers mark orders ready for pickup." />
      ) : (
        <div className="space-y-4">
          {orders.map((o) => (
            <div key={o.id} className="card p-5">
              <div className="flex flex-wrap items-center gap-3">
                <p className="font-semibold text-gray-900">{o.code}</p>
                <Badge status={o.status} />
                <span className="ml-auto text-sm font-semibold text-primary-800">{fmtNpr(o.total)} {o.paymentMethod === 'cod' && <span className="badge bg-amber-100 text-amber-800">collect cash</span>}</span>
              </div>
              <div className="mt-3 grid gap-3 border-t border-gray-100 pt-3 text-sm text-gray-600 sm:grid-cols-2">
                <div>
                  <p className="text-xs font-semibold uppercase text-gray-400">Pickup</p>
                  <p className="flex items-start gap-1.5"><MapPin size={13} className="mt-0.5 text-primary-600" /> {o.items[0]?.farmerName} farm</p>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase text-gray-400">Delivery</p>
                  <p className="flex items-start gap-1.5"><MapPin size={13} className="mt-0.5 text-red-500" /> {o.address.fullName} · {o.address.municipality}, Ward {o.address.ward}, {o.address.district}</p>
                  <p className="flex items-center gap-1.5 text-xs text-gray-400"><Phone size={11} /> {o.customerPhone}</p>
                </div>
              </div>
              <div className="mt-3 flex flex-wrap items-center gap-2">
                {nextAction(o) && (
                  <button onClick={() => advance(o)} className="btn-primary !py-1.5 text-xs">{nextAction(o)!.label}</button>
                )}
                {o.status === 'out_for_delivery' && (
                  <div className="flex items-center gap-2">
                    <Lock size={13} className="text-gray-400" />
                    <input value={otp[o.id] ?? ''} onChange={(e) => setOtp({ ...otp, [o.id]: e.target.value })}
                      placeholder="Customer OTP" maxLength={4} className="input !w-32 !py-1.5 text-sm tracking-widest" />
                    <button onClick={() => confirmDelivery(o)} className="btn-primary !py-1.5 text-xs">Confirm delivery</button>
                  </div>
                )}
              </div>
              {error[o.id] && <p className="mt-2 rounded-lg bg-red-50 px-3 py-2 text-xs text-red-700">{error[o.id]}</p>}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
