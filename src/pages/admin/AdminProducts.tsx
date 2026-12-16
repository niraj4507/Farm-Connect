import { useState } from 'react';
import { PRODUCTS } from '@/data/seed';
import { SectionHeading, Badge, EmptyState } from '@/components/ui/Shared';
import { PackageCheck, Check, X } from 'lucide-react';
import { fmtNpr } from '@/utils/format';

export default function AdminProducts() {
  const [products, setProducts] = useState(PRODUCTS);
  const [tab, setTab] = useState<'pending' | 'all'>('pending');

  const decide = (id: string, status: 'approved' | 'rejected') =>
    setProducts((prev) => prev.map((p) => (p.id === id ? { ...p, status } : p)));

  const queue = products.filter((p) => p.status === 'pending');
  const visible = tab === 'pending' ? queue : products;

  return (
    <div>
      <SectionHeading title="Product Approvals" subtitle="Review new listings before they go live on the marketplace." />
      <div className="mb-4 flex gap-1 rounded-xl bg-white p-1 shadow-card w-fit">
        {(['pending', 'all'] as const).map((t) => (
          <button key={t} onClick={() => setTab(t)}
            className={`rounded-lg px-4 py-1.5 text-sm font-medium capitalize transition ${
              tab === t ? 'bg-primary-700 text-white' : 'text-gray-600 hover:bg-primary-50'
            }`}>
            {t} {t === 'pending' && `(${queue.length})`}
          </button>
        ))}
      </div>

      {visible.length === 0 ? (
        <EmptyState icon={<PackageCheck size={24} />} title="Nothing to review" body="All product listings have been processed." />
      ) : (
        <div className="space-y-4">
          {visible.map((p) => (
            <div key={p.id} className="card flex flex-wrap items-center gap-4 p-5">
              <img src={p.images[0]} alt="" className="h-14 w-14 rounded-xl object-cover" />
              <div className="min-w-0 flex-1">
                <p className="font-semibold text-gray-900">{p.name}</p>
                <p className="text-sm text-gray-600">{p.farmName} · {p.district} · {fmtNpr(p.price)}/{p.unit} · {p.stock} in stock</p>
                <p className="mt-0.5 line-clamp-1 text-xs text-gray-400">{p.description}</p>
              </div>
              <Badge status={p.status === 'approved' ? 'delivered' : p.status === 'pending' ? 'preparing' : 'cancelled'} />
              {p.status === 'pending' && (
                <div className="flex gap-2">
                  <button onClick={() => decide(p.id, 'approved')} className="btn-primary !py-1.5 text-xs"><Check size={13} /> Approve</button>
                  <button onClick={() => decide(p.id, 'rejected')} className="btn-secondary !py-1.5 text-xs !text-red-600"><X size={13} /> Reject</button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
