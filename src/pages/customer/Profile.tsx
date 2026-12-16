import { useState, type FormEvent } from 'react';
import { UserRound, MapPin, Plus, Trash2, Star } from 'lucide-react';
import { miscApi } from '@/services/api';
import { useAuth } from '@/context/AuthContext';
import type { Address } from '@/types';
import { PROVINCES, getDistricts, getMunicipalities } from '@/data/nepalLocations';
import { SectionHeading } from '@/components/ui/Shared';

export default function Profile() {
  const { user } = useAuth();
  const [addresses, setAddresses] = useState<Address[]>(() => {
    try { return JSON.parse(localStorage.getItem('farmconnect.addresses') ?? '[]'); } catch { return []; }
  });
  const [adding, setAdding] = useState(false);
  const [draft, setDraft] = useState({ label: 'Home', fullName: '', phone: '', province: '', district: '', municipality: '', ward: 1, street: '' });
  const [saved, setSaved] = useState(false);

  const persist = (next: Address[]) => {
    setAddresses(next);
    try { localStorage.setItem('farmconnect.addresses', JSON.stringify(next)); } catch { /* ignore */ }
  };

  const addAddress = (e: FormEvent) => {
    e.preventDefault();
    const created = { ...draft, id: `a${Date.now()}`, isDefault: addresses.length === 0 };
    persist([...addresses, created]);
    miscApi.saveAddress(created).catch(() => { /* demo mode: local only */ });
    setAdding(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 1500);
  };

  const makeDefault = (id: string) => persist(addresses.map((a) => ({ ...a, isDefault: a.id === id })));
  const remove = (id: string) => {
    const next = addresses.filter((a) => a.id !== id);
    persist(next.length ? next.map((a, i) => ({ ...a, isDefault: i === 0 })) : next);
  };

  return (
    <div className="space-y-8">
      <SectionHeading title="Profile & Addresses" />

      <section className="card profile-panel--mint p-6">
        <h2 className="flex items-center gap-3 font-semibold text-gray-900">
          <span className="profile-section-icon"><UserRound size={18} /></span> Personal details
        </h2>
        <div className="profile-details-grid mt-4 sm:grid-cols-3 text-sm">
          <div className="profile-detail-card profile-detail-card--mint"><p className="text-xs font-semibold uppercase tracking-wide text-primary-700">Name</p><p className="mt-1 truncate font-semibold text-gray-800">{user?.name}</p></div>
          <div className="profile-detail-card profile-detail-card--peach"><p className="text-xs font-semibold uppercase tracking-wide text-amber-800">Email</p><p className="mt-1 break-all font-semibold text-gray-800">{user?.email}</p></div>
          <div className="profile-detail-card profile-detail-card--blue"><p className="text-xs font-semibold uppercase tracking-wide text-sky-800">Phone</p><p className="mt-1 font-semibold text-gray-800">{user?.phone || 'Not set'}</p></div>
        </div>
        <form
          onSubmit={(e) => { e.preventDefault(); setSaved(true); setTimeout(() => setSaved(false), 1500); }}
          className="mt-5 flex flex-wrap items-end gap-3 border-t border-gray-100 pt-5"
        >
          <div>
            <label className="label" htmlFor="pname">Display name</label>
            <input id="pname" className="input !w-56" defaultValue={user?.name} />
          </div>
          <div>
            <label className="label" htmlFor="pphone">Phone</label>
            <input id="pphone" className="input !w-48" pattern="98[0-9]{8}|[0-9]{10}" defaultValue={user?.phone} placeholder="98XXXXXXXX" />
          </div>
          <button className="btn-primary !py-2 text-sm">Save changes</button>
          {saved && <p className="text-sm font-medium text-primary-700">Saved!</p>}
        </form>
      </section>

      <section className="card profile-panel--blue p-6">
        <div className="flex items-center justify-between">
          <h2 className="flex items-center gap-3 font-semibold text-gray-900">
            <span className="profile-section-icon"><MapPin size={18} /></span> Saved addresses
          </h2>
          <button onClick={() => setAdding((s) => !s)} aria-expanded={adding}
            aria-controls={adding ? 'profile-address-form' : undefined}
            className="btn-secondary !py-2 text-sm"><Plus size={14} /> {adding ? 'Cancel' : 'Add address'}</button>
        </div>

        <div className="mt-4 space-y-3">
          {addresses.map((a) => (
            <div key={a.id} className={`profile-address-card flex items-start justify-between gap-3 p-4 ${a.isDefault ? 'profile-address-card--default' : ''}`}>
              <div className="text-sm">
                <p className="font-semibold text-gray-900">{a.label} · {a.fullName} {a.isDefault && <span className="badge ml-1 bg-primary-100 text-primary-800"><Star size={10} /> Default</span>}</p>
                <p className="text-gray-600">{a.street ? `${a.street}, ` : ''}{a.municipality}, Ward {a.ward}, {a.district}, {a.province}</p>
                <p className="text-gray-400">Phone: {a.phone}</p>
              </div>
              <div className="flex shrink-0 gap-2">
                {!a.isDefault && <button onClick={() => makeDefault(a.id)}
                  className="rounded-full border border-primary-200 bg-white px-3 py-1.5 text-xs font-semibold text-primary-700 hover:border-primary-400 hover:bg-primary-50">Make default</button>}
                <button onClick={() => remove(a.id)} aria-label={`Delete ${a.label} address`}
                  className="profile-delete-button"><Trash2 size={15} /></button>
              </div>
            </div>
          ))}
          {addresses.length === 0 && !adding && <p className="text-sm text-gray-500">No addresses saved yet.</p>}
        </div>

        {adding && (
          <form onSubmit={addAddress} id="profile-address-form" className="profile-address-form mt-4 space-y-4 p-4">
            <div className="grid gap-4 sm:grid-cols-4">
              <div><label className="label" htmlFor="nal">Label</label><input id="nal" className="input" value={draft.label} onChange={(e) => setDraft({ ...draft, label: e.target.value })} /></div>
              <div><label className="label" htmlFor="nan">Full name</label><input id="nan" required className="input" value={draft.fullName} onChange={(e) => setDraft({ ...draft, fullName: e.target.value })} /></div>
              <div><label className="label" htmlFor="nap">Phone</label><input id="nap" required pattern="98[0-9]{8}|[0-9]{10}" className="input" value={draft.phone} onChange={(e) => setDraft({ ...draft, phone: e.target.value })} /></div>
              <div><label className="label" htmlFor="naw">Ward</label><input id="naw" type="number" min={1} max={35} required className="input" value={draft.ward} onChange={(e) => setDraft({ ...draft, ward: Number(e.target.value) })} /></div>
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              <div>
                <label className="label" htmlFor="napv">Province</label>
                <select id="napv" required className="input" value={draft.province} onChange={(e) => setDraft({ ...draft, province: e.target.value, district: '', municipality: '' })}>
                  <option value="">Select</option>{PROVINCES.map((p) => <option key={p} value={p}>{p}</option>)}
                </select>
              </div>
              <div>
                <label className="label" htmlFor="nad">District</label>
                <select id="nad" required className="input" value={draft.district} disabled={!draft.province} onChange={(e) => setDraft({ ...draft, district: e.target.value, municipality: '' })}>
                  <option value="">Select</option>{getDistricts(draft.province).map((d) => <option key={d} value={d}>{d}</option>)}
                </select>
              </div>
              <div>
                <label className="label" htmlFor="nam">Municipality</label>
                <select id="nam" required className="input" value={draft.municipality} disabled={!draft.district} onChange={(e) => setDraft({ ...draft, municipality: e.target.value })}>
                  <option value="">Select</option>{getMunicipalities(draft.province, draft.district).map((m) => <option key={m} value={m}>{m}</option>)}
                </select>
              </div>
            </div>
            <div><label className="label" htmlFor="nas">Street / landmark</label><input id="nas" className="input" value={draft.street} onChange={(e) => setDraft({ ...draft, street: e.target.value })} /></div>
            <button className="btn-primary !py-2 text-sm">Save address</button>
          </form>
        )}
      </section>
    </div>
  );
}
