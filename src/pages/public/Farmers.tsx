import { useEffect, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { MapPin, BadgeCheck, Search, Star } from 'lucide-react';
import { farmerApi } from '@/services/api';
import type { FarmerProfile } from '@/types';
import { PROVINCES } from '@/data/nepalLocations';
import { RatingStars, SectionHeading, Spinner } from '@/components/ui/Shared';

export default function Farmers() {
  const [farmers, setFarmers] = useState<FarmerProfile[] | null>(null);
  const [params, setParams] = useSearchParams();
  const navigate = useNavigate();
  const province = params.get('province') ?? '';
  const q = params.get('q') ?? '';

  useEffect(() => {
    let alive = true;
    farmerApi.list().then((f) => alive && setFarmers(f));
    return () => { alive = false; };
  }, []);

  const filtered = (farmers ?? []).filter((f) =>
    (!province || f.province === province) &&
    (!q || [f.name, f.farmName, f.district].some((x) => x.toLowerCase().includes(q.toLowerCase())))
  );

  return (
    <div className="container-app py-10">
      <SectionHeading eyebrow="Nearby Farmers" title="Meet Nepal's verified farmers"
        subtitle="Every farm on FarmConnect is visited and verified before selling. Buy straight from the source." />

      <div className="mb-8 flex flex-wrap items-center gap-3">
        <form onSubmit={(e) => { e.preventDefault(); setParams(params); }} className="flex flex-1 items-center gap-2">
          <div className="relative flex-1 max-w-md">
            <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
            <input value={q} onChange={(e) => setParams(new URLSearchParams({ ...Object.fromEntries(params), q: e.target.value }))}
              placeholder="Search farm, farmer or district…" className="input !pl-10" />
          </div>
        </form>
        <select value={province} onChange={(e) => {
          const next = new URLSearchParams(params);
          if (e.target.value) next.set('province', e.target.value); else next.delete('province');
          setParams(next);
        }} className="input !w-auto">
          <option value="">All provinces</option>
          {PROVINCES.map((p) => <option key={p} value={p}>{p}</option>)}
        </select>
      </div>

      {!farmers ? <Spinner /> : filtered.length === 0 ? (
        <p className="card p-10 text-center text-gray-500">No farms match your search yet. Try another province.</p>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((f) => (
            <div key={f.id} className="card overflow-hidden transition hover:-translate-y-1 hover:shadow-card-hover">
              <button onClick={() => navigate(`/farmer/${f.id}`)} className="block w-full text-left">
                <div className="aspect-[16/9] overflow-hidden bg-primary-50">
                  <img src={f.avatarUrl} alt={f.farmName} loading="lazy" className="h-full w-full object-cover" />
                </div>
                <div className="p-5">
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold text-gray-900">{f.farmName}</h3>
                    <BadgeCheck size={18} className="shrink-0 text-primary-600" />
                  </div>
                  <p className="text-sm text-gray-500">{f.name}</p>
                  <p className="mt-2 flex items-center gap-1.5 text-xs text-gray-500">
                    <MapPin size={12} /> {f.municipality}, {f.district}, {f.province}
                  </p>
                  <p className="mt-3 line-clamp-2 text-sm text-gray-600">{f.farmDescription}</p>
                  <div className="mt-4 flex items-center justify-between">
                    <span className="flex items-center gap-1.5">
                      <RatingStars rating={f.rating} size={13} showValue />
                      <span className="text-xs text-gray-400">({f.reviewCount})</span>
                    </span>
                    <Star size={0} className="hidden" />
                  </div>
                </div>
              </button>
              <div className="border-t border-primary-50 p-4">
                <Link to={`/farmer/${f.id}`} className="btn-secondary w-full !py-2 text-sm">Visit farm page</Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
