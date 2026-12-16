import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Package, ShoppingCart, Banknote, Wheat, Star, Plus, BarChart3 } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { productApi } from '@/services/api';
import type { Product } from '@/types';
import { MONTHLY_SALES } from '@/data/seed';
import { useAuth } from '@/context/AuthContext';
import { StatCard, SectionHeading, Badge } from '@/components/ui/Shared';
import { fmtNpr } from '@/utils/format';

const FARMER_ID = 'f1';

export default function FarmerDashboard() {
  const { user } = useAuth();
  const [products, setProducts] = useState<Product[]>([]);
  useEffect(() => { productApi.list().then((p) => setProducts(p.filter((x) => x.farmerId === FARMER_ID))); }, []);

  const active = products.filter((p) => p.status === 'approved');
  const lowStock = products.filter((p) => p.stock < 100);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display text-2xl font-bold text-primary-900">Farm Dashboard</h1>
        <p className="text-sm text-gray-500">{user?.name} · Green Valley Farms, Kakani</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard icon={<Package size={22} />} label="Total products" value={products.length} sub={`${active.length} active`} />
        <StatCard icon={<ShoppingCart size={22} />} label="Pending orders" value={2} tone="bg-amber-50 text-amber-700" />
        <StatCard icon={<Banknote size={22} />} label="Monthly revenue" value={fmtNpr(545000)} tone="bg-primary-50 text-primary-700" />
        <StatCard icon={<Star size={22} />} label="Farm rating" value="4.8" sub="132 reviews" tone="bg-yellow-50 text-yellow-700" />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <section className="card p-6">
          <h2 className="flex items-center gap-2 font-semibold text-gray-900"><BarChart3 size={17} className="text-primary-700" /> Monthly sales</h2>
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
          <div className="flex items-center justify-between">
            <h2 className="flex items-center gap-2 font-semibold text-gray-900"><Wheat size={17} className="text-primary-700" /> Inventory</h2>
            <Link to="/farmer/products" className="btn-primary !px-4 !py-1.5 text-xs"><Plus size={13} /> Manage</Link>
          </div>
          <div className="mt-4 space-y-3">
            {products.slice(0, 5).map((p) => (
              <div key={p.id} className="flex items-center gap-3 text-sm">
                <img src={p.images[0]} alt="" className="h-10 w-10 rounded-lg object-cover" />
                <div className="min-w-0 flex-1">
                  <p className="truncate font-medium text-gray-800">{p.name}</p>
                  <p className="text-xs text-gray-500">{p.stock} {p.unit}s in stock</p>
                </div>
                {lowStock.includes(p) && <span className="badge bg-amber-100 text-amber-800">Low</span>}
                <span className="font-semibold">{fmtNpr(p.price)}</span>
              </div>
            ))}
          </div>
        </section>
      </div>

      <section>
        <SectionHeading title="Recent orders" action={<Link to="/farmer/orders" className="btn-secondary !py-2 text-sm">All orders</Link>} />
        <div className="card divide-y divide-gray-100">
          {([['FC-2026-1043', 'Anjali Karki', 'confirmed', 495], ['FC-2026-1042', 'Anjali Karki', 'delivered', 495], ['FC-2026-1039', 'Anjali Karki', 'delivered', 1000]] as [string, string, 'confirmed' | 'delivered', number][]).map(([code, cust, st, total]) => (
            <div key={code} className="flex items-center justify-between p-4 text-sm">
              <div><p className="font-semibold text-gray-900">{code}</p><p className="text-xs text-gray-500">{cust}</p></div>
              <Badge status={st} />
              <p className="font-semibold text-primary-800">{fmtNpr(total)}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
