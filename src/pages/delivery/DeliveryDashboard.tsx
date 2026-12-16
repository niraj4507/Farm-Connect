import { Package, CheckCircle2, Clock, Banknote, MapPin, Phone } from 'lucide-react';
import { DELIVERY_PARTNERS } from '@/data/seed';
import { StatCard } from '@/components/ui/Shared';
import { fmtNpr } from '@/utils/format';

export default function DeliveryDashboard() {
  const partner = DELIVERY_PARTNERS[0];
  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display text-2xl font-bold text-primary-900">Delivery Dashboard</h1>
        <p className="text-sm text-gray-500">{partner.name} · {partner.vehicleType} · {partner.vehicleNumber}</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard icon={<Package size={22} />} label="Assigned deliveries" value={3} />
        <StatCard icon={<Clock size={22} />} label="Pending pickup" value={1} tone="bg-amber-50 text-amber-700" />
        <StatCard icon={<CheckCircle2 size={22} />} label="Completed (month)" value={38} tone="bg-primary-50 text-primary-700" />
        <StatCard icon={<Banknote size={22} />} label="Earnings (month)" value={fmtNpr(11400)} tone="bg-blue-50 text-blue-700" />
      </div>
      <section className="card p-6">
        <h2 className="font-semibold text-gray-900">Today's plan</h2>
        <ul className="mt-4 space-y-3 text-sm text-gray-600">
          <li className="flex items-start gap-2.5"><MapPin size={15} className="mt-0.5 text-primary-600" /> Pickup: Green Valley Farms, Kakani, Nuwakot — 2 packages</li>
          <li className="flex items-start gap-2.5"><MapPin size={15} className="mt-0.5 text-primary-600" /> Drop 1: Baluwatar, Kathmandu Metropolitan City, Ward 10</li>
          <li className="flex items-start gap-2.5"><MapPin size={15} className="mt-0.5 text-primary-600" /> Drop 2: Pulchowk, Lalitpur Metropolitan City, Ward 3</li>
          <li className="flex items-start gap-2.5"><Phone size={15} className="mt-0.5 text-primary-600" /> Collect delivery OTP from each customer before marking delivered</li>
        </ul>
      </section>
    </div>
  );
}
