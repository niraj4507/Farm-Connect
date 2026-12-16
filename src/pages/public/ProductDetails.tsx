import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { MapPin, ShieldCheck, Minus, Plus, ShoppingCart, Zap, Heart, Truck, Leaf, ChevronRight, Star } from 'lucide-react';
import { productApi, farmerApi, miscApi } from '@/services/api';
import type { Product, FarmerProfile, Review } from '@/types';
import { useCart } from '@/context/CartContext';
import { fmtNpr, fmtDate } from '@/utils/format';
import { Spinner, EmptyState, RatingStars, SectionHeading } from '@/components/ui/Shared';
import ProductCard from '@/components/product/ProductCard';

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart, toggleWishlist, wishlist } = useCart();
  const [product, setProduct] = useState<Product | null>(null);
  const [farmer, setFarmer] = useState<FarmerProfile | null>(null);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [related, setRelated] = useState<Product[]>([]);
  const [qty, setQty] = useState(1);
  const [activeImg, setActiveImg] = useState(0);

  useEffect(() => {
    let alive = true;
    setProduct(null); setQty(1); setActiveImg(0);
    productApi.byId(id ?? '').then(async (p) => {
      if (!alive) return;
      setProduct(p ?? null);
      if (p) {
        const [f, r, all] = await Promise.all([farmerApi.byId(p.farmerId), miscApi.reviews(p.id), productApi.list()]);
        if (!alive) return;
        setFarmer(f ?? null);
        setReviews(r);
        setRelated(all.filter((x) => x.category === p.category && x.id !== p.id).slice(0, 4));
      }
    });
    return () => { alive = false; };
  }, [id]);

  if (!product) {
    return <div className="container-app py-10"><Spinner label="Loading product…" /></div>;
  }

  const wished = wishlist.includes(product.id);
  const outOfStock = product.stock <= 0;

  return (
    <div className="container-app py-8">
      <nav className="mb-6 flex items-center gap-1.5 text-sm text-gray-500">
        <Link to="/" className="hover:text-primary-700">Home</Link>
        <ChevronRight size={14} />
        <Link to={`/shop?category=${product.category}`} className="hover:text-primary-700">{product.category}</Link>
        <ChevronRight size={14} />
        <span className="text-gray-800">{product.name}</span>
      </nav>

      <div className="grid gap-10 lg:grid-cols-2">
        {/* Gallery */}
        <div>
          <div className="card aspect-[4/3] overflow-hidden">
            <img src={product.images[activeImg]} alt={product.name} className="h-full w-full object-cover" />
          </div>
          {product.images.length > 1 && (
            <div className="mt-3 flex gap-3">
              {product.images.map((img, i) => (
                <button key={i} onClick={() => setActiveImg(i)}
                  className={`h-20 w-24 overflow-hidden rounded-xl border-2 transition ${
                    i === activeImg ? 'border-primary-700' : 'border-transparent opacity-70 hover:opacity-100'
                  }`}>
                  <img src={img} alt="" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Info */}
        <div>
          <div className="flex flex-wrap gap-2">
            {product.bestseller && <span className="badge bg-accent text-gray-900">Bestseller</span>}
            {product.organic && <span className="badge bg-primary-100 text-primary-800"><Leaf size={12} /> Organic</span>}
            {outOfStock && <span className="badge bg-red-100 text-red-700">Out of stock</span>}
          </div>
          <h1 className="mt-3 font-display text-3xl font-bold text-primary-900">{product.name}</h1>
          <div className="mt-2 flex items-center gap-2">
            <RatingStars rating={product.rating} showValue />
            <span className="text-sm text-gray-400">({product.reviewCount} reviews)</span>
          </div>
          <p className="mt-4 font-display text-3xl font-bold text-primary-800">
            {fmtNpr(product.price)} <span className="text-base font-normal text-gray-400">per {product.unit}</span>
          </p>
          <p className="mt-4 leading-relaxed text-gray-600">{product.description}</p>

          <dl className="mt-6 grid grid-cols-2 gap-4 rounded-2xl bg-white p-5 shadow-card sm:grid-cols-2">
            {[
              ['Available', `${product.stock.toLocaleString('en-IN')} ${product.unit}${product.stock === 1 ? '' : 's'}`],
              ['Category', product.category.charAt(0).toUpperCase() + product.category.slice(1)],
              ...(product.harvestDate ? [['Harvested', fmtDate(product.harvestDate)]] : []),
              ['Delivery estimate', '1–3 days within province · 2–5 days nationwide'],
            ].map(([k, v]) => (
              <div key={k as string}>
                <dt className="text-xs uppercase tracking-wide text-gray-400">{k}</dt>
                <dd className="text-sm font-medium text-gray-800">{v}</dd>
              </div>
            ))}
          </dl>

          {/* Farmer card */}
          {farmer && (
            <Link to={`/farmer/${farmer.id}`} className="card mt-5 flex items-center gap-4 p-4 transition hover:shadow-card-hover">
              <img src={farmer.avatarUrl} alt={farmer.name} className="h-14 w-14 rounded-xl object-cover" />
              <div className="min-w-0 flex-1">
                <p className="flex items-center gap-1.5 font-semibold text-gray-900">
                  {farmer.farmName} <ShieldCheck size={15} className="text-primary-600" />
                </p>
                <p className="flex items-center gap-1 text-xs text-gray-500">
                  <MapPin size={11} /> {farmer.municipality}, {farmer.district} · {farmer.province}
                </p>
              </div>
              <RatingStars rating={farmer.rating} size={13} />
            </Link>
          )}

          {/* Actions */}
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <div className="flex items-center rounded-xl border border-gray-300 bg-white">
              <button onClick={() => setQty((v) => Math.max(1, v - 1))} aria-label="Decrease quantity"
                className="p-3 text-gray-600 hover:text-primary-700"><Minus size={16} /></button>
              <span className="w-10 text-center font-semibold">{qty}</span>
              <button onClick={() => setQty((v) => Math.min(product.stock, v + 1))} aria-label="Increase quantity"
                className="p-3 text-gray-600 hover:text-primary-700"><Plus size={16} /></button>
            </div>
            <button disabled={outOfStock} onClick={() => addToCart(product, qty)} className="btn-primary flex-1">
              <ShoppingCart size={17} /> Add to Cart
            </button>
            <button disabled={outOfStock}
              onClick={() => { addToCart(product, qty); navigate('/checkout'); }}
              className="btn-accent flex-1"><Zap size={16} /> Buy Now</button>
            <button onClick={() => toggleWishlist(product.id)} aria-label="Toggle wishlist"
              className="rounded-xl border border-gray-300 bg-white p-3 hover:border-red-300">
              <Heart size={18} className={wished ? 'fill-red-500 text-red-500' : 'text-gray-500'} />
            </button>
          </div>
          <p className="mt-3 flex items-center gap-1.5 text-xs text-gray-400">
            <Truck size={13} /> Delivery charges calculated at checkout. COD, eSewa, Khalti and bank transfer supported.
          </p>
        </div>
      </div>

      {/* Reviews */}
      <section className="mt-14">
        <SectionHeading title="Customer reviews" subtitle={`${reviews.length} review${reviews.length === 1 ? '' : 's'} for this product`} />
        {reviews.length === 0 ? (
          <EmptyState icon={<Star size={26} />} title="No reviews yet"
            body="Be the first to review this product after your first delivery." />
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            {reviews.map((r) => (
              <div key={r.id} className="card p-5">
                <div className="flex items-center justify-between">
                  <p className="font-semibold text-gray-800">{r.customerName}</p>
                  <span className="text-xs text-gray-400">{fmtDate(r.createdAt)}</span>
                </div>
                <div className="mt-1"><RatingStars rating={r.rating} size={14} /></div>
                <p className="mt-2.5 text-sm text-gray-600">{r.comment}</p>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Related */}
      {related.length > 0 && (
        <section className="mt-14">
          <SectionHeading title="You may also like" />
          <div className="grid grid-cols-2 gap-5 md:grid-cols-4">
            {related.map((p) => <ProductCard key={p.id} product={p} compact />)}
          </div>
        </section>
      )}
    </div>
  );
}
