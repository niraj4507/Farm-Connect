import { useState } from 'react';
import { Search, UserRound, Tractor, Truck, ShieldAlert } from 'lucide-react';
import { FARMERS, DELIVERY_PARTNERS, DEMO_CUSTOMER } from '@/data/seed';
import { SectionHeading } from '@/components/ui/Shared';
import { fmtDate } from '@/utils/format';
import type { User } from '@/types';

const TABS = [
  { id: 'customers', label: 'Customers', icon: UserRound, rows: [DEMO_CUSTOMER] },
  { id: 'farmers', label: 'Farmers', icon: Tractor, rows: FARMERS },
  { id: 'delivery', label: 'Delivery Partners', icon: Truck, rows: DELIVERY_PARTNERS },
] as const;

export default function AdminUsers() {
  const [tab, setTab] = useState<(typeof TABS)[number]['id']>('customers');
  const [q, setQ] = useState('');
  const active = TABS.find((t) => t.id === tab)!;
  const rows = (active.rows as readonly (User & { farmName?: string; district?: string })[])
    .filter((r) => !q || r.name.toLowerCase().includes(q.toLowerCase()));

  return (
    <div>
      <SectionHeading title="User Management" subtitle="Suspend, activate and monitor platform accounts." />
      <div className="mb-4 flex flex-wrap items-center gap-3">
        <div className="flex gap-1 rounded-xl bg-white p-1 shadow-card">
          {TABS.map((t) => (
            <button key={t.id} onClick={() => setTab(t.id)}
              className={`flex items-center gap-1.5 rounded-lg px-4 py-1.5 text-sm font-medium transition ${
                tab === t.id ? 'bg-primary-700 text-white' : 'text-gray-600 hover:bg-primary-50'
              }`}>
              <t.icon size={14} /> {t.label}
            </button>
          ))}
        </div>
        <div className="relative ml-auto">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search by name…" className="input !w-60 !py-2 !pl-9 text-sm" />
        </div>
      </div>

      <div className="card overflow-x-auto">
        <table className="w-full min-w-[640px] text-sm">
          <thead>
            <tr className="border-b border-gray-100 text-left text-xs uppercase tracking-wide text-gray-400">
              <th className="p-4">Name</th><th className="p-4">Contact</th><th className="p-4">Location</th>
              <th className="p-4">Joined</th><th className="p-4">Status</th><th className="p-4">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {rows.map((r) => (
              <tr key={r.id}>
                <td className="p-4">
                  <div className="flex items-center gap-3">
                    {r.avatarUrl ? <img src={r.avatarUrl} alt="" className="h-9 w-9 rounded-lg object-cover" /> : <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary-50 text-primary-700"><UserRound size={15} /></span>}
                    <div>
                      <p className="font-medium text-gray-800">{r.name}</p>
                      {r.farmName && <p className="text-xs text-gray-400">{r.farmName}</p>}
                    </div>
                  </div>
                </td>
                <td className="p-4 text-gray-600">{r.phone}<br /><span className="text-xs text-gray-400">{r.email}</span></td>
                <td className="p-4 text-gray-600">{r.district ?? '—'}</td>
                <td className="p-4 text-gray-500">{fmtDate(r.createdAt)}</td>
                <td className="p-4">
                  <span className={`badge ${r.status === 'active' ? 'bg-primary-100 text-primary-800' : r.status === 'pending' ? 'bg-amber-100 text-amber-800' : 'bg-red-100 text-red-700'}`}>
                    {r.status}
                  </span>
                </td>
                <td className="p-4">
                  <button className={`text-xs font-semibold ${r.status === 'suspended' ? 'text-primary-700 hover:underline' : 'text-red-600 hover:underline'}`}>
                    {r.status === 'suspended' ? 'Activate' : 'Suspend'}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {rows.length === 0 && (
          <p className="flex items-center justify-center gap-2 p-8 text-sm text-gray-400"><ShieldAlert size={15} /> No accounts match your search.</p>
        )}
      </div>
    </div>
  );
}
