import { useState } from 'react';
import { FARMERS, DELIVERY_PARTNERS } from '@/data/seed';
import { SectionHeading, Badge, EmptyState } from '@/components/ui/Shared';
import { BadgeCheck, ShieldCheck } from 'lucide-react';

export default function AdminVerification() {
  const [farmers, setFarmers] = useState(FARMERS);
  const [partners] = useState(DELIVERY_PARTNERS);

  const verify = (id: string, ok: boolean) => {
    setFarmers((prev) => prev.map((f) => f.id === id ? { ...f, verified: ok, status: ok ? 'active' : 'pending' } : f));
  };

  const queue = farmers.filter((f) => !f.verified);

  return (
    <div className="space-y-8">
      <SectionHeading title="Verification Queue" subtitle="Review farmer and delivery partner applications before activation." />

      <section>
        <h2 className="mb-3 flex items-center gap-2 font-semibold text-gray-900"><BadgeCheck size={17} className="text-primary-700" /> Farmer applications</h2>
        {queue.length === 0 ? (
          <EmptyState icon={<ShieldCheck size={24} />} title="Queue clear" body="No pending farmer verifications." />
        ) : (
          <div className="space-y-4">
            {queue.map((f) => (
              <div key={f.id} className="card flex flex-wrap items-center gap-4 p-5">
                <img src={f.avatarUrl} alt="" className="h-14 w-14 rounded-xl object-cover" />
                <div className="min-w-0 flex-1">
                  <p className="font-semibold text-gray-900">{f.farmName}</p>
                  <p className="text-sm text-gray-600">{f.name} · {f.phone} · {f.email}</p>
                  <p className="text-xs text-gray-500">{f.municipality}, {f.district}, {f.province}</p>
                  <p className="mt-1 text-xs text-gray-500">Document on file: <strong>{f.idDocument ?? 'citizenship scan'}</strong></p>
                </div>
                <Badge status="preparing" />
                <div className="flex gap-2">
                  <button onClick={() => verify(f.id, true)} className="btn-primary !py-1.5 text-xs">Approve farm</button>
                  <button onClick={() => verify(f.id, false)} className="btn-secondary !py-1.5 text-xs !text-red-600">Reject</button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      <section>
        <h2 className="mb-3 flex items-center gap-2 font-semibold text-gray-900"><ShieldCheck size={17} className="text-primary-700" /> Delivery partner applications</h2>
        <div className="card divide-y divide-gray-100">
          {partners.map((d) => (
            <div key={d.id} className="flex flex-wrap items-center gap-3 p-4">
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-gray-900">{d.name}</p>
                <p className="text-xs text-gray-500">{d.vehicleType} · {d.vehicleNumber} · {d.district}</p>
              </div>
              <span className={`badge ${d.verified ? 'bg-primary-100 text-primary-800' : 'bg-amber-100 text-amber-800'}`}>
                {d.verified ? 'Verified' : 'Pending review'}
              </span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
