import { useState } from 'react';
import { ORDERS } from '@/data/seed';
import { SectionHeading, Badge, EmptyState } from '@/components/ui/Shared';
import { Search } from 'lucide-react';
import { fmtNpr, fmtDate } from '@/utils/format';

export default function AdminOrders() {
  const [q, setQ] = useState('');
  const visible = ORDERS.filter((o) => !q || o.code.toLowerCase().includes(q.toLowerCase()) || o.customerName.toLowerCase().includes(q.toLowerCase()));

  return (
    <div>
      <SectionHeading title="Order Management" subtitle="Monitor every order flowing through the platform." />
      <div className="relative mb-4 max-w-sm">
        <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search order code or customer…" className="input !py-2 !pl-9 text-sm" />
      </div>
      {visible.length === 0 ? (
        <EmptyState icon={<Search size={24} />} title="No orders match" body="Try a different order code or customer name." />
      ) : (
        <div className="card overflow-x-auto">
          <table className="w-full min-w-[720px] text-sm">
            <thead>
              <tr className="border-b border-gray-100 text-left text-xs uppercase tracking-wide text-gray-400">
                <th className="p-4">Order</th><th className="p-4">Customer</th><th className="p-4">Items</th>
                <th className="p-4">Payment</th><th className="p-4">Total</th><th className="p-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {visible.map((o) => (
                <tr key={o.id}>
                  <td className="p-4"><p className="font-semibold text-gray-800">{o.code}</p><p className="text-xs text-gray-400">{fmtDate(o.createdAt)}</p></td>
                  <td className="p-4 text-gray-600">{o.customerName}</td>
                  <td className="p-4 text-gray-600">{o.items.length} item(s)</td>
                  <td className="p-4">
                    <span className="text-xs uppercase text-gray-500">{o.paymentMethod}</span>
                    <span className={`badge ml-2 ${o.paymentStatus === 'paid' ? 'bg-primary-100 text-primary-800' : 'bg-amber-100 text-amber-800'}`}>{o.paymentStatus}</span>
                  </td>
                  <td className="p-4 font-semibold text-primary-800">{fmtNpr(o.total)}</td>
                  <td className="p-4"><Badge status={o.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
