import { Banknote, CheckCircle2, TrendingUp } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { StatCard, SectionHeading } from '@/components/ui/Shared';
import { fmtNpr } from '@/utils/format';

const WEEK = [
  { day: 'Sun', earned: 980 }, { day: 'Mon', earned: 1240 }, { day: 'Tue', earned: 860 },
  { day: 'Wed', earned: 1520 }, { day: 'Thu', earned: 1180 }, { day: 'Fri', earned: 1690 }, { day: 'Sat', earned: 1360 },
];

export default function DeliveryEarnings() {
  const weekTotal = WEEK.reduce((s, w) => s + w.earned, 0);
  return (
    <div className="space-y-8">
      <SectionHeading title="Delivery Earnings" subtitle="Per-delivery fees paid weekly to your bank or e-wallet." />
      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard icon={<Banknote size={22} />} label="This week" value={fmtNpr(weekTotal)} />
        <StatCard icon={<CheckCircle2 size={22} />} label="Deliveries completed" value={342} tone="bg-primary-50 text-primary-700" />
        <StatCard icon={<TrendingUp size={22} />} label="Lifetime earnings" value={fmtNpr(128400)} tone="bg-blue-50 text-blue-700" />
      </div>
      <section className="card p-6">
        <h2 className="font-semibold text-gray-900">This week</h2>
        <div className="mt-4 h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={WEEK}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E7F0E7" />
              <XAxis dataKey="day" fontSize={12} />
              <YAxis fontSize={12} />
              <Tooltip formatter={(v) => fmtNpr(Number(v))} />
              <Bar dataKey="earned" fill="#16A34A" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </section>
    </div>
  );
}
