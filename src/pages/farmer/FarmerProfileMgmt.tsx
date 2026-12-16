import { useState, type FormEvent } from 'react';
import { Save, BadgeCheck } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { PROVINCES, getDistricts, getMunicipalities } from '@/data/nepalLocations';
import { SectionHeading } from '@/components/ui/Shared';

export default function FarmerProfileMgmt() {
  const { user } = useAuth();
  const [form, setForm] = useState({
    farmName: 'Green Valley Farms', description: 'Family-run vegetable farm in the hills of Kakani.',
    province: 'Bagmati Province', district: 'Nuwakot', municipality: 'Kakani Municipality',
    name: user?.name ?? '', phone: user?.phone ?? '',
  });
  const [saved, setSaved] = useState(false);

  const submit = (e: FormEvent) => { e.preventDefault(); setSaved(true); setTimeout(() => setSaved(false), 2000); };

  return (
    <div className="max-w-2xl">
      <SectionHeading title="Farm Profile" subtitle="This information is shown to customers on your farm page." />
      <form onSubmit={submit} className="card profile-farm-card space-y-4 p-6">
        <p className="profile-verified-callout flex items-center gap-2 rounded-xl px-4 py-3 text-sm">
          <BadgeCheck size={15} /> Farm verified – customers see the verified badge.
        </p>
        <div className="grid gap-4 sm:grid-cols-2">
          <div><label className="label" htmlFor="pr-name">Your name</label>
            <input id="pr-name" className="input" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></div>
          <div><label className="label" htmlFor="pr-phone">Phone</label>
            <input id="pr-phone" className="input" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} /></div>
        </div>
        <div><label className="label" htmlFor="pr-farm">Farm name</label>
          <input id="pr-farm" required className="input" value={form.farmName} onChange={(e) => setForm({ ...form, farmName: e.target.value })} /></div>
        <div><label className="label" htmlFor="pr-desc">Farm description</label>
          <textarea id="pr-desc" rows={4} className="input resize-none" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} /></div>
        <div className="grid gap-4 sm:grid-cols-3">
          <div><label className="label" htmlFor="pr-p">Province</label>
            <select id="pr-p" className="input" value={form.province} onChange={(e) => setForm({ ...form, province: e.target.value, district: '', municipality: '' })}>
              {PROVINCES.map((p) => <option key={p} value={p}>{p}</option>)}
            </select></div>
          <div><label className="label" htmlFor="pr-d">District</label>
            <select id="pr-d" className="input" value={form.district} onChange={(e) => setForm({ ...form, district: e.target.value, municipality: '' })}>
              {getDistricts(form.province).map((d) => <option key={d} value={d}>{d}</option>)}
            </select></div>
          <div><label className="label" htmlFor="pr-m">Municipality</label>
            <select id="pr-m" className="input" value={form.municipality} onChange={(e) => setForm({ ...form, municipality: e.target.value })}>
              {getMunicipalities(form.province, form.district).map((m) => <option key={m} value={m}>{m}</option>)}
            </select></div>
        </div>
        <div className="flex items-center gap-3">
          <button className="btn-primary"><Save size={15} /> Save profile</button>
          {saved && <span className="text-sm font-medium text-primary-700">Saved!</span>}
        </div>
      </form>
    </div>
  );
}
