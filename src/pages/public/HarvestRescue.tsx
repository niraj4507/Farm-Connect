import { useEffect, useState } from 'react';
import { Flame, MapPin, Clock, Truck, ShoppingBasket, Store } from 'lucide-react';
import { surplusApi } from '@/services/api';
import type { SurplusListing } from '@/types';
import { useCart } from '@/context/CartContext';
import { fmtNpr, timeLeft } from '@/utils/format';
import { Spinner, SectionHeading, EmptyState } from '@/components/ui/Shared';

function discountPct(s: SurplusListing) {
  return Math.round((1 - s.discountedPrice / s.originalPrice) * 100);
}

export default function HarvestRescue() {
  const [listings, setListings] = useState<SurplusListing[] | null>(null);
  const { addSurplus } = useCart();
  const [added, setAdded] = useState<string | null>(null);

  useEffect(() => {
    let alive = true;
    surplusApi.list().then((s) => alive && setListings(s));
    return () => { alive = false; };
  }, []);

  const active = (listings ?? []).filter((s) => s.status === 'active' && new Date(s.deadline).getTime() > Date.now());

  return (
    <div className="container-app py-10">
      <div className="mb-10 overflow-hidden rounded-3xl bg-gradient-to-br from-primary-800 to-primary-600 p-8 sm:p-12">
        <span className="badge bg-accent text-gray-900"><Flame size={13} /> Local Harvest Rescue</span>
        <h1 className="mt-4 max-w-2xl font-display text-3xl font-bold text-white sm:text-4xl">
          Smart surplus marketplace – good food rescued, not wasted
        </h1>
        <p className="mt-3 max-w-2xl text-primary-100">
          When harvests exceed market demand, farmers list the surplus here at honest discounts before it spoils.
          Bigger discounts apply as the deadline approaches. Every rescue basket supports farms across Nepal and keeps
          fresh produce out of the waste heap.
        </p>
        <div className="mt-6 grid max-w-2xl gap-3 sm:grid-cols-3">
          {[
            ['Deadline-driven discounts', 'Suggested by time remaining – farmers set the final price.'],
            ['Separate seller groups', 'Items from different farms are grouped and delivered per farm.'],
            ['Traceable outcomes', 'Unsold quantities stay traceable; expired listings stop selling.'],
          ].map(([t, b]) => (
            <div key={t} className="rescue-metric rounded-xl bg-white/10 p-4 backdrop-blur">
              <p className="text-sm font-semibold text-white">{t}</p>
              <p className="mt-1 text-xs text-primary-100">{b}</p>
            </div>
          ))}
        </div>
      </div>

      <SectionHeading eyebrow="Available now" title="Surplus deals ending soon"
        subtitle={`${active.length} active listing${active.length === 1 ? '' : 's'} from farms across Nepal`} />

      {!listings ? <Spinner /> : active.length === 0 ? (
        <EmptyState icon={<Flame size={26} />} title="No rescue deals right now"
          body="All surplus has been rescued! Check back soon – new surplus listings appear at harvest peaks." />
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {active.map((s) => {
            const pct = discountPct(s);
            return (
              <div key={s.id} className="card flex flex-col overflow-hidden transition hover:-translate-y-1 hover:shadow-card-hover">
                <div className="relative aspect-[4/3] bg-primary-50">
                  <img src={s.images[0]} alt={s.productName} loading="lazy" className="h-full w-full object-cover" />
                  <span className="badge absolute left-3 top-3 bg-red-600 text-white">-{pct}% rescue</span>
                  <span className="badge absolute right-3 top-3 bg-white/90 text-gray-800">
                    <Clock size={11} /> {timeLeft(s.deadline)}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="font-semibold text-gray-900">{s.productName}</h3>
                  <p className="mt-0.5 flex items-center gap-1 text-xs text-gray-500">
                    <Store size={11} /> {s.farmName} · <MapPin size={11} /> {s.district}
                  </p>
                  <p className="mt-2 line-clamp-2 text-sm text-gray-600">{s.description}</p>
                  <div className="mt-3 flex items-baseline gap-2">
                    <p className="font-display text-2xl font-bold text-primary-800">{fmtNpr(s.discountedPrice)}</p>
                    <p className="text-sm text-gray-400 line-through">{fmtNpr(s.originalPrice)}</p>
                    <span className="text-xs text-gray-500">/ {s.unit}</span>
                  </div>
                  <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-primary-100">
                    <div className="h-full rounded-full bg-accent"
                      style={{ width: `${Math.max(8, 100 - (s.quantity / (s.quantity + 40)) * 100)}%` }} />
                  </div>
                  <p className="mt-1.5 text-xs text-gray-500">{s.quantity} {s.unit}s remaining · ends {timeLeft(s.deadline)}</p>
                  <div className="mt-3 flex flex-wrap gap-1.5 text-[11px] text-gray-500">
                    {s.pickupAvailable && <span className="badge bg-primary-50 text-primary-700">Pickup available</span>}
                    {s.deliveryAvailable && <span className="badge bg-primary-50 text-primary-700">Delivery available</span>}
                    {s.rescueBasketEligible && <span className="badge bg-accent/20 text-yellow-800">Rescue basket</span>}
                  </div>
                  <div className="mt-auto flex gap-2 pt-4">
                    <button
                      onClick={() => { addSurplus(s); setAdded(s.id); setTimeout(() => setAdded(null), 1500); }}
                      className="btn-primary flex-1 !py-2 text-sm">
                      <ShoppingBasket size={15} /> {added === s.id ? 'Added!' : 'Add to Cart'}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <div className="mt-12 card flex flex-col items-start gap-4 p-6 sm:flex-row sm:items-center">
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-accent/20 text-yellow-700">
          <Truck size={22} />
        </span>
        <div>
          <h3 className="font-semibold text-gray-900">How rescue delivery works</h3>
          <p className="mt-1 text-sm text-gray-600">
            Surplus items from different farms are packed and delivered separately by each farm's delivery group –
            you will see one delivery charge per farm at checkout, never a false "single package" promise.
          </p>
        </div>
      </div>
    </div>
  );
}
