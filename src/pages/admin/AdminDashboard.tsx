import { Users, Package, ShoppingCart, BadgeCheck, TrendingUp, ShieldAlert, IndianRupee } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, LineChart, Line } from 'recharts';
import { FARMERS, DELIVERY_PARTNERS, PRODUCTS, MONTHLY_SALES } from '@/data/seed';
import { StatCard, SectionHeading } from '@/components/ui/Shared';
import { fmtNpr } from '@/utils/format';
import { Link } from 'react-router-dom';

export default function AdminDashboard() {
  const pendingFarmers = FARMERS.filter((f) => !f.verified);
  const pendingProducts = PRODUCTS.filter((p) => p.status === 'pending');
  const pendingDelivery = DELIVERY_PARTNERS.filter((d) => !d.verified);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display text-2xl font-bold text-primary-900">Admin Dashboard</h1>
        <p className="text-sm text-gray-500">Platform overview · FarmConnect Nepal</p>
      </div>

      {(pendingFarmers.length > 0 || pendingProducts.length > 0 || pendingDelivery.length > 0) && (
        <div className="card flex flex-wrap items-center gap-4 border-amber-200 bg-amber-50 p-5">
          <ShieldAlert size={20} className="text-amber-600" />
          <p className="flex-1 text-sm text-amber-900">
            {pendingFarmers.length} farmer verification(s), {pendingDelivery.length} delivery application(s) and{' '}
            {pendingProducts.length} product approval(s) waiting for review.
          </p>
          <Link to="/admin/verification" className="btn-primary !py-2 text-sm">Review now</Link>
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard icon={<Users size={22} />} label="Customers" value={1284} />
        <StatCard icon={<BadgeCheck size={22} />} label="Verified farmers" value={FARMERS.length - pendingFarmers.length} tone="bg-primary-50 text-primary-700" />
        <StatCard icon={<Package size={22} />} label="Products listed" value={PRODUCTS.length} />
        <StatCard icon={<ShoppingCart size={22} />} label="Total orders" value={1045} tone="bg-blue-50 text-blue-700" />
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard icon={<IndianRupee size={22} />} label="Gross merchandise value" value={fmtNpr(8420000)} />
        <StatCard icon={<TrendingUp size={22} />} label="Platform revenue (10%)" value={fmtNpr(842000)} tone="bg-primary-50 text-primary-700" />
        <StatCard icon={<Users size={22} />} label="Delivery partners" value={`${DELIVERY_PARTNERS.length - pendingDelivery.length} active`} />
        <StatCard icon={<ShoppingCart size={22} />} label="Completed orders" value={986} tone="bg-green-50 text-green-700" />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <section className="card p-6">
          <h2 className="font-semibold text-gray-900">Monthly platform sales</h2>
          <div className="mt-4 h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={MONTHLY_SALES}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E7F0E7" />
                <XAxis dataKey="month" fontSize={12} />
                <YAxis fontSize={12} tickFormatter={(v) => `${v / 1000}k`} />
                <Tooltip formatter={(v) => fmtNpr(Number(v))} />
                <Bar dataKey="sales" fill="#16A34A" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>
        <section className="card p-6">
          <h2 className="font-semibold text-gray-900">Orders per month</h2>
          <div className="mt-4 h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={MONTHLY_SALES.map((m, i) => ({ ...m, orders: 120 + i * 45 + (i % 2) * 30 }))}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E7F0E7" />
                <XAxis dataKey="month" fontSize={12} />
                <YAxis fontSize={12} />
                <Tooltip />
                <Line type="monotone" dataKey="orders" stroke="#15803D" strokeWidth={2.5} dot={{ r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </section>
      </div>

      <section>
        <SectionHeading title="Farmer verification queue" action={<Link to="/admin/verification" className="btn-secondary !py-2 text-sm">Open queue</Link>} />
        <div className="card divide-y divide-gray-100">
          {FARMERS.slice(0, 5).map((f) => (
            <div key={f.id} className="flex flex-wrap items-center gap-3 p-4">
              <img src={f.avatarUrl} alt="" className="h-10 w-10 rounded-lg object-cover" />
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-gray-900">{f.farmName}</p>
                <p className="text-xs text-gray-500">{f.name} · {f.district}, {f.province}</p>
              </div>
              <span className={`badge ${f.verified ? 'bg-primary-100 text-primary-800' : 'bg-amber-100 text-amber-800'}`}>
                {f.verified ? 'Verified' : 'Pending review'}
              </span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
