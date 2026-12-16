import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Package, ChevronRight, Search } from 'lucide-react';
import { orderApi } from '@/services/api';
import type { Order } from '@/types';
import { fmtNpr, fmtDate } from '@/utils/format';
import { Badge, EmptyState, SectionHeading } from '@/components/ui/Shared';

const FILTERS: { id: string; label: string; test: (o: Order) => boolean }[] = [
  { id: 'all', label: 'All', test: () => true },
  { id: 'active', label: 'Active', test: (o) => !['delivered', 'cancelled', 'rejected', 'refunded'].includes(o.status) },
  { id: 'delivered', label: 'Delivered', test: (o) => o.status === 'delivered' },
  { id: 'cancelled', label: 'Cancelled', test: (o) => ['cancelled', 'rejected'].includes(o.status) },
];

export default function CustomerOrders() {
  const [orders, setOrders] = useState<Order[] | null>(null);
  const [filter, setFilter] = useState('all');
  const [q, setQ] = useState('');

  useEffect(() => { orderApi.listMine().then(setOrders); }, []);

  const visible = useMemo(() => {
    let list = orders ?? [];
    const f = FILTERS.find((x) => x.id === filter)!;
    list = list.filter(f.test);
    if (q) list = list.filter((o) => o.code.toLowerCase().includes(q.toLowerCase()) || o.items.some((i) => i.name.toLowerCase().includes(q.toLowerCase())));
    return list;
  }, [orders, filter, q]);

  const canCancel = (o: Order) => ['confirmed', 'pending_payment'].includes(o.status);

  return (
    <div className="space-y-6">
      <SectionHeading title="My Orders" subtitle="Track deliveries, review purchases, and reorder favourites." />

      <div className="flex flex-wrap items-center gap-3">
        <div className="flex gap-1 rounded-xl bg-white p-1 shadow-card">
          {FILTERS.map((f) => (
            <button key={f.id} onClick={() => setFilter(f.id)}
              className={`rounded-lg px-4 py-1.5 text-sm font-medium transition ${
                filter === f.id ? 'bg-primary-700 text-white' : 'text-gray-600 hover:bg-primary-50'
              }`}>
              {f.label}
            </button>
          ))}
        </div>
        <div className="relative ml-auto">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search order or product…" className="input !w-64 !py-2 !pl-9 text-sm" />
        </div>
      </div>

      {!orders ? (
        <div className="card p-10 text-center text-gray-400">Loading orders…</div>
      ) : visible.length === 0 ? (
        <EmptyState icon={<Package size={26} />} title="No orders here"
          body="Nothing matches this filter yet. Fresh produce awaits in the shop."
          action={<Link to="/shop" className="btn-primary">Shop now</Link>} />
      ) : (
        <div className="space-y-4">
          {visible.map((o) => (
            <div key={o.id} className="card p-5">
              <div className="flex flex-wrap items-center gap-3">
                <div className="flex -space-x-3">
                  {o.items.slice(0, 4).map((i) => (
                    <img key={i.productId} src={i.image} alt="" className="h-12 w-12 rounded-lg border-2 border-white object-cover" />
                  ))}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="font-semibold text-gray-900">{o.code}</p>
                  <p className="text-xs text-gray-500">
                    {fmtDate(o.createdAt)} · {o.items.map((i) => `${i.quantity} ${i.unit} ${i.name}`).join(', ')}
                  </p>
                </div>
                <Badge status={o.status} />
                <p className="font-display font-bold text-primary-800">{fmtNpr(o.total)}</p>
                <Link to={`/customer/orders/${o.id}`} className="btn-secondary !px-4 !py-2 text-sm">
                  Track <ChevronRight size={14} />
                </Link>
              </div>
              {canCancel(o) && (
                <p className="mt-3 border-t border-gray-100 pt-3 text-xs text-gray-400">
                  This order can still be cancelled free of charge before the farmer starts preparing.
                </p>
              )}
              {o.status === 'delivered' && (
                <p className="mt-3 border-t border-gray-100 pt-3 text-xs text-gray-400">
                  Delivered. <Link to={`/product/${o.items[0]?.productId}`} className="font-medium text-primary-700 hover:underline">Rate this product</Link>
                </p>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
