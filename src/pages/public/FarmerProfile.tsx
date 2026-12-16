import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { MapPin, BadgeCheck, MessageCircle, Package, CalendarDays } from 'lucide-react';
import { farmerApi, productApi, miscApi } from '@/services/api';
import type { FarmerProfile, Product, Review } from '@/types';
import ProductCard from '@/components/product/ProductCard';
import { RatingStars, Spinner, EmptyState, SectionHeading } from '@/components/ui/Shared';
import { fmtDate } from '@/utils/format';

export default function FarmerProfilePage() {
  const { id } = useParams();
  const [farmer, setFarmer] = useState<FarmerProfile | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [reviews, setReviews] = useState<Review[]>([]);

  useEffect(() => {
    let alive = true;
    farmerApi.byId(id ?? '').then(async (f) => {
      if (!alive) return;
      setFarmer(f ?? null);
      if (f) {
        const [p, allReviews] = await Promise.all([productApi.list(), miscApi.reviews()]);
        if (!alive) return;
        setProducts(p.filter((x) => x.farmerId === f.id));
        const productIds = new Set(p.filter((x) => x.farmerId === f.id).map((x) => x.id));
        setReviews(allReviews.filter((r) => productIds.has(r.productId)));
      }
    });
    return () => { alive = false; };
  }, [id]);

  if (!farmer) return <div className="container-app py-10"><Spinner label="Loading farm…" /></div>;

  return (
    <div className="pb-10">
      <div className="relative h-56 overflow-hidden bg-primary-800 sm:h-72">
        <img src={farmer.avatarUrl} alt={farmer.farmName} className="h-full w-full object-cover opacity-60" />
        <div className="absolute inset-0 bg-gradient-to-t from-primary-950/90 to-transparent" />
        <div className="container-app absolute bottom-0 left-0 right-0 pb-6">
          <div className="flex items-end gap-5">
            <img src={farmer.avatarUrl} alt={farmer.name}
              className="hidden h-24 w-24 rounded-2xl border-4 border-white object-cover sm:block" />
            <div>
              <h1 className="font-display text-3xl font-bold text-white">{farmer.farmName}</h1>
              <p className="flex flex-wrap items-center gap-2 text-sm text-primary-100">
                <BadgeCheck size={15} className="text-accent" /> Verified farmer · {farmer.name}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="container-app grid gap-8 pt-8 lg:grid-cols-3">
        <div className="space-y-6">
          <div className="card p-6">
            <h2 className="font-semibold text-gray-900">About the farm</h2>
            <p className="mt-3 text-sm leading-relaxed text-gray-600">{farmer.farmDescription}</p>
            <dl className="mt-5 space-y-3 text-sm">
              <div className="flex items-start gap-2.5">
                <MapPin size={16} className="mt-0.5 text-primary-600" />
                <span className="text-gray-600">{farmer.municipality}{farmer.ward ? `, Ward ${farmer.ward}` : ''}, {farmer.district}, {farmer.province}</span>
              </div>
              <div className="flex items-start gap-2.5">
                <CalendarDays size={16} className="mt-0.5 text-primary-600" />
                <span className="text-gray-600">On FarmConnect since {fmtDate(farmer.joinedAt)}</span>
              </div>
              <div className="flex items-start gap-2.5">
                <Package size={16} className="mt-0.5 text-primary-600" />
                <span className="text-gray-600">{products.length} products listed · {Math.round(farmer.totalSales / 1000)}k total sales (Rs.)</span>
              </div>
            </dl>
            <button className="btn-primary mt-5 w-full"><MessageCircle size={16} /> Contact Farmer</button>
            <p className="mt-2 text-center text-xs text-gray-400">Messaging opens after your first order with this farm.</p>
          </div>
          <div className="card p-6 text-center">
            <p className="text-4xl font-bold text-primary-800">{farmer.rating.toFixed(1)}</p>
            <div className="mt-1 flex justify-center"><RatingStars rating={farmer.rating} size={16} /></div>
            <p className="mt-1 text-sm text-gray-500">{farmer.reviewCount} reviews across all products</p>
          </div>
        </div>

        <div className="lg:col-span-2">
          <SectionHeading title="Products from this farm" subtitle={`${products.length} items available right now`} />
          {products.length === 0 ? (
            <EmptyState icon={<Package size={26} />} title="No products listed yet" body="This farmer has not listed any products. Check back soon." />
          ) : (
            <div className="grid grid-cols-2 gap-5 md:grid-cols-3">
              {products.map((p) => <ProductCard key={p.id} product={p} />)}
            </div>
          )}

          <SectionHeading title="Recent reviews" />
          {reviews.length === 0 ? (
            <EmptyState icon={<MessageCircle size={26} />} title="No reviews yet" body="Reviews appear here after customers receive deliveries." />
          ) : (
            <div className="space-y-4">
              {reviews.map((r) => (
                <div key={r.id} className="card p-5">
                  <div className="flex items-center justify-between">
                    <p className="font-semibold text-gray-800">{r.customerName}</p>
                    <span className="text-xs text-gray-400">{fmtDate(r.createdAt)}</span>
                  </div>
                  <RatingStars rating={r.rating} size={13} />
                  <p className="mt-2 text-sm text-gray-600">{r.comment}</p>
                  <Link to={`/product/${r.productId}`} className="mt-1 inline-block text-xs font-medium text-primary-700 hover:underline">
                    on {r.productName}
                  </Link>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
