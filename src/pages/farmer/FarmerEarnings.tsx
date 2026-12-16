import { Banknote, TrendingUp, Landmark, Receipt } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { MONTHLY_SALES } from '@/data/seed';
import { fmtNpr } from '@/utils/format';
import { StatCard, SectionHeading } from '@/components/ui/Shared';

export default function FarmerEarnings() {
  const gross = 1284000, commission = Math.round(gross * 0.1), net = gross - commission;
  return (
    <div className="space-y-8">
      <SectionHeading title="Earnings" subtitle="Gross sales, platform commission and net payout." />
      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard icon={<Banknote size={22} />} label="Gross sales" value={fmtNpr(gross)} />
        <StatCard icon={<Landmark size={22} />} label="Platform commission (10%)" value={fmtNpr(commission)} tone="bg-amber-50 text-amber-700" />
        <StatCard icon={<TrendingUp size={22} />} label="Net earnings" value={fmtNpr(net)} tone="bg-primary-50 text-primary-700" />
      </div>
      <section className="card p-6">
        <h2 className="flex items-center gap-2 font-semibold text-gray-900"><Receipt size={17} className="text-primary-700" /> Monthly revenue</h2>
        <div className="mt-4 h-72">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={MONTHLY_SALES}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E7F0E7" />
              <XAxis dataKey="month" fontSize={12} />
              <YAxis fontSize={12} tickFormatter={(v) => `${v / 1000}k`} />
              <Tooltip formatter={(v) => fmtNpr(Number(v))} />
              <Bar dataKey="sales" fill="#15803D" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </section>
    </div>
  );
}
