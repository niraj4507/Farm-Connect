import { Flame, Clock, ShoppingBasket } from 'lucide-react';
import { surplusApi } from '@/services/api';
import type { SurplusListing } from '@/types';
import { timeLeft, fmtNpr, suggestedDiscount } from '@/utils/format';
import { SectionHeading, StatCard, EmptyState, Badge } from '@/components/ui/Shared';
import { useEffect, useState, type FormEvent } from 'react';

export default function FarmerRescue() {
  const [listings, setListings] = useState<SurplusListing[]>([]);
  const [adding, setAdding] = useState(false);
  const [form, setForm] = useState({ productName: '', quantity: '', originalPrice: '', deadline: '' });
  const [notice, setNotice] = useState('');

  useEffect(() => { surplusApi.list().then(setListings); }, []);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    const created = await surplusApi.create({
      productName: form.productName, quantity: Number(form.quantity), unit: 'kg',
      originalPrice: Number(form.originalPrice), discountedPrice: Math.round(Number(form.originalPrice) * 0.8),
      deadline: new Date(form.deadline).toISOString(), description: 'Surplus produce listed via farmer dashboard.',
    });
    setListings((prev) => [created, ...prev]);
    setAdding(false);
    setNotice('Surplus listing published (demo)');
    setTimeout(() => setNotice(''), 2500);
  };

  const suggestion = form.deadline ? suggestedDiscount(new Date(form.deadline).toISOString()) : null;

  return (
    <div className="space-y-8">
      <SectionHeading title="Local Harvest Rescue" subtitle="List surplus produce with a deadline-based discount."
        action={<button onClick={() => setAdding((s) => !s)} className="btn-primary !py-2 text-sm"><Flame size={15} /> {adding ? 'Cancel' : 'List Surplus Produce'}</button>} />

      {notice && <p className="rounded-xl bg-primary-50 px-4 py-3 text-sm text-primary-800">{notice}</p>}

      {adding && (
        <form onSubmit={submit} className="card space-y-4 p-6">
          <div className="grid gap-4 sm:grid-cols-2">
            <div><label className="label" htmlFor="sr-name">Product</label>
              <input id="sr-name" required className="input" value={form.productName} onChange={(e) => setForm({ ...form, productName: e.target.value })} placeholder="e.g. Tomatoes (Grade B)" /></div>
            <div><label className="label" htmlFor="sr-qty">Quantity (kg)</label>
              <input id="sr-qty" type="number" min={1} required className="input" value={form.quantity} onChange={(e) => setForm({ ...form, quantity: e.target.value })} /></div>
            <div><label className="label" htmlFor="sr-price">Normal price (Rs./kg)</label>
              <input id="sr-price" type="number" min={1} required className="input" value={form.originalPrice} onChange={(e) => setForm({ ...form, originalPrice: e.target.value })} /></div>
            <div><label className="label" htmlFor="sr-dl">Sale deadline</label>
              <input id="sr-dl" type="datetime-local" required className="input" value={form.deadline} onChange={(e) => setForm({ ...form, deadline: e.target.value })} /></div>
          </div>
          {suggestion && (
            <p className="rounded-xl bg-amber-50 px-4 py-3 text-sm text-amber-800">
              Suggested discount for this deadline: <strong>{suggestion.range}</strong>. The final price is always yours to approve.
            </p>
          )}
          <button className="btn-primary">Publish listing (20% demo discount applied)</button>
        </form>
      )}

      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard icon={<ShoppingBasket size={22} />} label="Surplus listed" value="690 kg" />
        <StatCard icon={<Flame size={22} />} label="Revenue recovered" value={fmtNpr(18400)} tone="bg-primary-50 text-primary-700" />
        <StatCard icon={<Clock size={22} />} label="Active listings" value={listings.length} tone="bg-amber-50 text-amber-700" />
      </div>

      <div className="card divide-y divide-gray-100">
        {listings.map((s) => {
          const expired = new Date(s.deadline).getTime() < Date.now();
          return (
            <div key={s.id} className="flex flex-wrap items-center gap-3 p-4">
              <img src={s.images[0]} alt="" className="h-12 w-12 rounded-lg object-cover" />
              <div className="min-w-0 flex-1">
                <p className="font-semibold text-gray-900">{s.productName}</p>
                <p className="text-xs text-gray-500">{s.quantity} {s.unit}s · {fmtNpr(s.originalPrice)} → {fmtNpr(s.discountedPrice)}</p>
              </div>
              <span className={`badge ${expired ? 'bg-gray-200 text-gray-600' : 'bg-accent/20 text-yellow-800'}`}>
                {expired ? 'Expired' : timeLeft(s.deadline)}
              </span>
              {s.status === 'active' && !expired && <Badge status="delivered" />}
            </div>
          );
        })}
        {listings.length === 0 && <EmptyState icon={<Flame size={24} />} title="No surplus listings" body="List excess produce to rescue revenue before it spoils." />}
      </div>
    </div>
  );
}
