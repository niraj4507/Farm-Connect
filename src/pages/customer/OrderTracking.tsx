import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { MapPin, Package, Truck, CircleCheck } from 'lucide-react';
import { orderApi } from '@/services/api';
import type { Order } from '@/types';
import { fmtNpr, fmtDateTime, STATUS_LABEL } from '@/utils/format';
import { Spinner, EmptyState, Badge } from '@/components/ui/Shared';

const FLOW: Order['status'][] = ['confirmed', 'accepted', 'preparing', 'ready_for_pickup', 'delivery_assigned', 'picked_up', 'out_for_delivery', 'delivered'];

export default function OrderTracking() {
  const { code, id } = useParams();
  const [order, setOrder] = useState<Order | null | undefined>(undefined);

  useEffect(() => {
    const find = async () => {
      if (id) {
        const mine = await orderApi.listMine();
        setOrder(mine.find((o) => o.id === id) ?? null);
      } else {
        setOrder((await orderApi.byCode(code ?? '')) ?? null);
      }
    };
    find();
  }, [code, id]);

  if (order === undefined) return <div className="container-app py-16"><Spinner label="Finding your order…" /></div>;
  if (!order) {
    return (
      <div className="container-app py-12">
        <EmptyState icon={<Package size={26} />} title="Order not found"
          body={`No order matches "${code ?? id}". Check the code (e.g. FC-2026-1043) and try again.`}
          action={<Link to="/shop" className="btn-primary">Back to shop</Link>} />
      </div>
    );
  }

  const closed = ['cancelled', 'rejected', 'refunded'].includes(order.status);
  const currentIdx = FLOW.indexOf(order.status);

  return (
    <div className="container-app max-w-3xl py-10">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl font-bold text-primary-900">Order {order.code}</h1>
          <p className="text-sm text-gray-500">Placed {fmtDateTime(order.createdAt)} · {fmtNpr(order.total)} ({order.paymentMethod.toUpperCase()}, {order.paymentStatus})</p>
        </div>
        <Badge status={order.status} />
      </div>

      {!closed && (
        <div className="card mt-6 p-6">
          <h2 className="font-semibold text-gray-900">Delivery progress</h2>
          <ol className="mt-5 space-y-0">
            {FLOW.map((s, i) => {
              const done = i <= currentIdx;
              const history = order.statusHistory.find((h) => h.status === s);
              return (
                <li key={s} className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <span className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold ${
                      done ? 'bg-primary-700 text-white' : 'bg-gray-100 text-gray-400'
                    }`}>
                      {done ? <CircleCheck size={16} /> : i + 1}
                    </span>
                    {i < FLOW.length - 1 && <span className={`h-8 w-0.5 ${done ? 'bg-primary-300' : 'bg-gray-200'}`} />}
                  </div>
                  <div className="pb-6">
                    <p className={`text-sm font-semibold ${done ? 'text-gray-900' : 'text-gray-400'}`}>{STATUS_LABEL[s]}</p>
                    {history && <p className="text-xs text-gray-400">{fmtDateTime(history.at)}{history.note ? ` · ${history.note}` : ''}</p>}
                  </div>
                </li>
              );
            })}
          </ol>
          {order.deliveryPartnerName && ['picked_up', 'out_for_delivery', 'delivery_assigned'].includes(order.status) && (
            <p className="flex items-center gap-2 rounded-xl bg-primary-50 px-4 py-3 text-sm text-primary-900">
              <Truck size={15} /> Delivery partner: {order.deliveryPartnerName}
              {order.deliveryOtp && order.status === 'out_for_delivery' && <> · share OTP <strong className="tracking-widest">{order.deliveryOtp}</strong> on arrival</>}
            </p>
          )}
        </div>
      )}

      {closed && (
        <div className="card mt-6 p-6">
          <p className="text-sm text-gray-700">
            This order is <strong>{STATUS_LABEL[order.status]}</strong>.
            {order.cancellationReason && ` Reason: ${order.cancellationReason}`}
          </p>
        </div>
      )}

      <div className="card mt-6 p-6">
        <h2 className="font-semibold text-gray-900">Items</h2>
        <div className="mt-4 space-y-3">
          {order.items.map((i) => (
            <div key={i.productId} className="flex items-center gap-3">
              <img src={i.image} alt="" className="h-12 w-12 rounded-lg object-cover" />
              <div className="flex-1 text-sm">
                <p className="font-medium text-gray-800">{i.name}</p>
                <p className="text-xs text-gray-500">{i.quantity} {i.unit} × {fmtNpr(i.price)} · {i.farmerName}</p>
              </div>
              <p className="text-sm font-semibold">{fmtNpr(i.price * i.quantity)}</p>
            </div>
          ))}
        </div>
        <div className="mt-4 flex items-start gap-2 border-t border-gray-100 pt-4 text-sm text-gray-600">
          <MapPin size={15} className="mt-0.5 text-primary-600" />
          <span>{order.address.street ? `${order.address.street}, ` : ''}{order.address.municipality}, Ward {order.address.ward}, {order.address.district}, {order.address.province}</span>
        </div>
      </div>
    </div>
  );
}
