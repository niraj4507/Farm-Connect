import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Package, Clock, CheckCircle2, Heart, ChevronRight, Sparkles } from 'lucide-react';
import { orderApi, productApi } from '@/services/api';
import type { Order, Product } from '@/types';
import { useAuth } from '@/context/AuthContext';
import { useCart } from '@/context/CartContext';
import { StatCard, SectionHeading, Badge } from '@/components/ui/Shared';
import { fmtNpr, fmtDate } from '@/utils/format';
import ProductCard from '@/components/product/ProductCard';

export default function CustomerDashboard() {
  const { user } = useAuth();
  const { wishlist } = useCart();
  const [orders, setOrders] = useState<Order[] | null>(null);
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    orderApi.listMine().then(setOrders);
    productApi.list().then((p) => setProducts(p.filter((x) => x.organic || x.featured).slice(0, 4)));
  }, []);

  const active = (orders ?? []).filter((o) => !['delivered', 'cancelled', 'rejected', 'refunded'].includes(o.status));
  const completed = (orders ?? []).filter((o) => o.status === 'delivered');
  const recent = (orders ?? []).slice(0, 4);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display text-2xl font-bold text-primary-900">Namaste, {user?.name.split(' ')[0]}!</h1>
        <p className="text-sm text-gray-500">Here's what's happening with your orders and fresh finds.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard icon={<Package size={22} />} label="Total orders" value={orders?.length ?? '–'} />
        <StatCard icon={<Clock size={22} />} label="Active orders" value={orders ? active.length : '–'} tone="bg-amber-50 text-amber-700" />
        <StatCard icon={<CheckCircle2 size={22} />} label="Completed" value={orders ? completed.length : '–'} tone="bg-primary-50 text-primary-700" />
        <StatCard icon={<Heart size={22} />} label="Wishlist items" value={wishlist.length} tone="bg-red-50 text-red-600" />
      </div>

      <section>
        <SectionHeading title="Recent orders" action={<Link to="/customer/orders" className="btn-secondary !py-2 text-sm">All orders <ChevronRight size={14} /></Link>} />
        {!orders ? (
          <div className="card p-10 text-center text-gray-400">Loading orders…</div>
        ) : recent.length === 0 ? (
          <div className="card p-10 text-center">
            <p className="text-gray-500">You haven't ordered yet.</p>
            <Link to="/shop" className="btn-primary mt-4">Browse fresh produce</Link>
          </div>
        ) : (
          <div className="card divide-y divide-gray-100">
            {recent.map((o) => (
              <Link key={o.id} to={`/customer/orders/${o.id}`} className="flex items-center gap-4 p-4 transition hover:bg-primary-50/40 sm:p-5">
                <div className="flex -space-x-3">
                  {o.items.slice(0, 3).map((i) => (
                    <img key={i.productId} src={i.image} alt="" className="h-11 w-11 rounded-lg border-2 border-white object-cover" />
                  ))}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold text-gray-900">{o.code}</p>
                  <p className="text-xs text-gray-500">{o.items.length} item(s) · {fmtDate(o.createdAt)}</p>
                </div>
                <Badge status={o.status} />
                <p className="hidden font-display font-bold text-primary-800 sm:block">{fmtNpr(o.total)}</p>
                <ChevronRight size={16} className="text-gray-300" />
              </Link>
            ))}
          </div>
        )}
      </section>

      <section>
        <SectionHeading eyebrow="Fresh finds" title="Recommended for you"
          action={<Link to="/shop" className="btn-secondary !py-2 text-sm">Shop all <ChevronRight size={14} /></Link>} />
        <div className="grid grid-cols-2 gap-5 md:grid-cols-4">
          {products.map((p) => <ProductCard key={p.id} product={p} compact />)}
        </div>
      </section>

      <section className="card flex flex-col items-start gap-4 bg-gradient-to-r from-primary-800 to-primary-600 p-6 text-white sm:flex-row sm:items-center">
        <Sparkles size={26} className="text-accent" />
        <div className="flex-1">
          <h3 className="font-semibold">Try Local Harvest Rescue</h3>
          <p className="text-sm text-primary-100">Surplus produce at up to 40% off – fresh food saved from waste.</p>
        </div>
        <Link to="/harvest-rescue" className="btn-accent !py-2 text-sm">Browse deals</Link>
      </section>
    </div>
  );
}
