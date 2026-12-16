import { useState, type FormEvent } from 'react';
import { SectionHeading } from '@/components/ui/Shared';
import { Settings, Save, Percent } from 'lucide-react';

export default function AdminSettings() {
  const [settings, setSettings] = useState({
    commission: 10, codEnabled: true, minOrder: 200, rescueNotifications: true,
    supportPhone: '9801-000-000', supportEmail: 'namaste@farmconnect.com.np',
  });
  const [saved, setSaved] = useState(false);

  const submit = (e: FormEvent) => { e.preventDefault(); setSaved(true); setTimeout(() => setSaved(false), 2000); };

  return (
    <div className="max-w-2xl">
      <SectionHeading title="Platform Settings" subtitle="Commission, payment options and support contacts." />
      <form onSubmit={submit} className="card space-y-5 p-6">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="label" htmlFor="st-com"><Percent size={12} className="mr-1 inline" /> Commission (%)</label>
            <input id="st-com" type="number" min={0} max={30} className="input" value={settings.commission}
              onChange={(e) => setSettings({ ...settings, commission: Number(e.target.value) })} />
          </div>
          <div>
            <label className="label" htmlFor="st-min">Minimum order (Rs.)</label>
            <input id="st-min" type="number" min={0} className="input" value={settings.minOrder}
              onChange={(e) => setSettings({ ...settings, minOrder: Number(e.target.value) })} />
          </div>
        </div>
        <label className="flex items-center gap-3 text-sm text-gray-700">
          <input type="checkbox" checked={settings.codEnabled} className="h-4 w-4 rounded border-gray-300 text-primary-700"
            onChange={(e) => setSettings({ ...settings, codEnabled: e.target.checked })} />
          Enable Cash on Delivery
        </label>
        <label className="flex items-center gap-3 text-sm text-gray-700">
          <input type="checkbox" checked={settings.rescueNotifications} className="h-4 w-4 rounded border-gray-300 text-primary-700"
            onChange={(e) => setSettings({ ...settings, rescueNotifications: e.target.checked })} />
          Notify customers about nearby Harvest Rescue deals
        </label>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="label" htmlFor="st-ph">Support phone</label>
            <input id="st-ph" className="input" value={settings.supportPhone} onChange={(e) => setSettings({ ...settings, supportPhone: e.target.value })} />
          </div>
          <div>
            <label className="label" htmlFor="st-em">Support email</label>
            <input id="st-em" type="email" className="input" value={settings.supportEmail} onChange={(e) => setSettings({ ...settings, supportEmail: e.target.value })} />
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button className="btn-primary"><Save size={15} /> Save settings</button>
          {saved && <span className="text-sm font-medium text-primary-700">Saved! (demo)</span>}
        </div>
        <p className="flex items-center gap-1.5 border-t border-gray-100 pt-4 text-xs text-gray-400">
          <Settings size={12} /> Settings persist in memory in this demo and will move to the backend later.
        </p>
      </form>
    </div>
  );
}
