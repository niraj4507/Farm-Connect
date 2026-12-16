import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Search, ArrowRight, Leaf, Truck, HandHeart, ShieldCheck, MapPin, type LucideIcon,
  BadgeCheck, Quote, Flame, Users, Store, ArrowUpRight,
} from 'lucide-react';
import ProductCard from '@/components/product/ProductCard';
import { SectionHeading, RatingStars } from '@/components/ui/Shared';
import { productApi, farmerApi, surplusApi } from '@/services/api';
import type { Product, FarmerProfile, SurplusListing } from '@/types';
import { CATEGORIES } from '@/data/categories';
import { HERO_IMAGES, PRODUCTS } from '@/data/seed';
import { fmtNpr, timeLeft } from '@/utils/format';

const HOW_IT_WORKS: [LucideIcon, string, string][] = [
  [Search, 'Browse & choose', 'Explore products from verified farmers across all 7 provinces.'],
  [Store, 'Order directly', 'Your order goes straight to the farmer – no middlemen, fairer prices.'],
  [Truck, 'Farmer prepares', 'The farmer harvests, packs and hands it to a delivery partner.'],
  [HandHeart, 'Enjoy fresh', 'Track your delivery until it reaches your doorstep.'],
];

const WHY_FARMCONNECT: [LucideIcon, string, string][] = [
  [MapPin, 'Know your source', 'Every listing connects a product to a named farm and its growing region.'],
  [Leaf, 'Shop with the seasons', 'Discover what is being harvested now, alongside pantry staples from local producers.'],
  [ShieldCheck, 'A considered marketplace', 'Farmer and product listings are reviewed before they are shown to shoppers.'],
  [Truck, 'From farms across Nepal', 'Explore growers and regional produce from all seven provinces.'],
];

const HERO_PROMISES: [LucideIcon, string, string][] = [
  [MapPin, 'A named farm behind every listing', 'See the grower and region before you choose.'],
  [Leaf, 'Seasonal by nature', 'Browse produce that reflects the harvest right now.'],
  [ShieldCheck, 'Carefully reviewed listings', 'A more considered place to discover local food.'],
];

const CATEGORY_CARD_TONE: Record<string, string> = {
  vegetables: 'category-showcase-card--green',
  fruits: 'category-showcase-card--peach',
  grains: 'category-showcase-card--gold',
  pulses: 'category-showcase-card--lavender',
  dairy: 'category-showcase-card--blue',
  meat: 'category-showcase-card--rose',
};

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const [farmers, setFarmers] = useState<FarmerProfile[]>([]);
  const [rescue, setRescue] = useState<SurplusListing[]>([]);
  const [productsLoaded, setProductsLoaded] = useState(false);
  const [farmersLoaded, setFarmersLoaded] = useState(false);

  useEffect(() => {
    let alive = true;
    productApi.list().then((p) => {
      if (!alive) return;
      setProducts(p);
      setProductsLoaded(true);
    });
    farmerApi.list().then((f) => {
      if (!alive) return;
      setFarmers(f);
      setFarmersLoaded(true);
    });
    surplusApi.list().then((s) => alive && setRescue(s.filter((x) => x.status === 'active').slice(0, 3)));
    return () => { alive = false; };
  }, []);

  const approvedProducts = products.filter((p) => p.status === 'approved');
  const featured = approvedProducts.filter((p) => p.featured).slice(0, 8);
  const best = approvedProducts.filter((p) => p.bestseller).slice(0, 8);

  return (
    <div className="home-page">
      {/* Hero */}
      <section className="home-hero relative overflow-hidden">
        <div className="home-hero-backdrop absolute inset-0">
          <img src={HERO_IMAGES.hero} alt="Rice terraces of Nepal" className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-primary-900/95 via-primary-900/85 to-primary-800/55" />
        </div>
        <div className="container-app relative grid items-center gap-10 py-14 sm:py-20 lg:min-h-[660px] lg:grid-cols-[1.05fr_0.95fr] lg:gap-4 lg:py-20">
          <div className="relative z-10 max-w-2xl">
            <span className="hero-kicker">
              <Leaf size={14} /> Nepal’s local harvest, closer to home
            </span>
            <h1 className="mt-6 max-w-[13ch] font-display text-5xl font-extrabold leading-[1.02] tracking-tight text-white sm:text-6xl lg:text-7xl">
              Grown with care. <span className="text-accent">Shared with you.</span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-7 text-primary-100 sm:text-lg sm:leading-8">
              Meet the people behind your everyday food. Discover seasonal produce, pantry staples
              and honest harvests from farms across Nepal.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/shop" className="btn-accent">Explore the harvest <ArrowRight size={16} /></Link>
              <Link to="/farmers" className="hero-secondary-link">
                Meet our farmers
              </Link>
            </div>
            <div className="mt-12 flex flex-wrap gap-x-9 gap-y-4 text-white">
              {[
                [productsLoaded ? `${approvedProducts.length}` : '—', 'Farm-fresh listings'],
                [farmersLoaded ? `${farmers.length}` : '—', 'Verified farms'],
                ['7', 'Provinces covered'],
              ].map(([v, l]) => (
                <div key={l} className="hero-stat">
                  <p className="font-display text-2xl font-extrabold">{v}</p>
                  <p className="mt-0.5 text-xs text-primary-200 sm:text-sm">{l}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="hero-visual mx-auto w-full max-w-[500px]" aria-hidden="true">
            <div className="hero-image-shell">
              <img src={HERO_IMAGES.terrace} alt="" className="hero-image" />
              <div className="hero-image-shine" />
              <div className="hero-image-caption">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-accent text-primary-900">
                  <Leaf size={18} />
                </span>
                <span>
                  <span className="block text-xs text-white/70">A little closer to the source</span>
                  <span className="block text-sm font-semibold text-white">Grown across Nepal</span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="container-app relative z-10 -mt-6 pb-2">
        <div className="grid gap-3 rounded-3xl border border-primary-100 bg-white/95 p-3 shadow-card backdrop-blur sm:grid-cols-3 sm:p-4">
          {HERO_PROMISES.map(([Icon, title, body]) => (
            <div key={title} className="flex items-start gap-3 rounded-2xl p-3 transition hover:bg-primary-50">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary-50 text-primary-700">
                <Icon size={19} />
              </span>
              <span>
                <span className="block text-sm font-semibold text-primary-950">{title}</span>
                <span className="mt-1 block text-xs leading-relaxed text-gray-500">{body}</span>
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className="container-app py-14">
        <SectionHeading eyebrow="Explore the marketplace" title="A good place to start"
          action={<Link to="/categories" className="btn-secondary !py-2 text-sm">All categories <ArrowRight size={14} /></Link>} />
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {CATEGORIES.slice(0, 6).map((c) => {
            const categoryProducts = approvedProducts.filter((p) => p.category === c.id);
            const image = categoryProducts[0]?.images[0]
              ?? PRODUCTS.find((p) => p.category === c.id && p.status === 'approved')?.images[0]
              ?? HERO_IMAGES.terrace;
            return (
              <Link
                key={c.id}
                to={`/shop?category=${c.id}`}
                className={`category-showcase-card ${CATEGORY_CARD_TONE[c.id] ?? 'category-showcase-card--green'} group`}
                aria-label={`Browse ${c.name}${categoryProducts.length ? `, ${categoryProducts.length} products` : ''}`}
              >
                <span className="category-showcase-art">
                  <span className="category-showcase-orbit" />
                  <img src={image} alt="" loading="lazy" className="category-showcase-image" />
                  <span className="category-showcase-arrow"><ArrowUpRight size={20} /></span>
                </span>
                <span className="category-showcase-copy">
                  <span className="category-showcase-kicker">From Nepal’s farms</span>
                  <span className="category-showcase-title">{c.name}</span>
                  <span className="category-showcase-description">{c.description}</span>
                  <span className="category-showcase-footer">
                    <span>{categoryProducts.length ? `${categoryProducts.length} PRODUCTS` : 'EXPLORE CATEGORY'}</span>
                    <span className="category-showcase-dots" aria-hidden="true"><i /><i /><i /></span>
                  </span>
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Featured */}
      <section className="bg-white py-14">
        <div className="container-app">
          <SectionHeading eyebrow="Picked for your table" title="A few favourites from the farms"
            action={<Link to="/shop" className="btn-secondary !py-2 text-sm">View all <ArrowRight size={14} /></Link>} />
          <div className="grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-4">
            {featured.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        </div>
      </section>

      {/* Harvest Rescue strip */}
      {rescue.length > 0 && (
        <section className="container-app py-14">
          <div className="overflow-hidden rounded-3xl bg-gradient-to-br from-primary-800 to-primary-600">
            <div className="grid items-center gap-8 p-8 sm:p-12 lg:grid-cols-2">
              <div>
                <span className="badge bg-accent text-gray-900"><Flame size={13} /> Local Harvest Rescue</span>
                <h2 className="mt-4 font-display text-3xl font-bold text-white">Save surplus produce before it goes to waste</h2>
                <p className="mt-3 text-primary-100">
                  Farmers list excess or perishable produce at big discounts. You pay less, farmers recover value,
                  and good food stays out of the waste heap.
                </p>
                <Link to="/harvest-rescue" className="btn-accent mt-6">Browse Rescue Deals <ArrowRight size={16} /></Link>
              </div>
              <div className="space-y-3">
                {rescue.map((s) => {
                  const pct = Math.round((1 - s.discountedPrice / s.originalPrice) * 100);
                  return (
                    <Link key={s.id} to="/harvest-rescue"
                      className="flex items-center gap-4 rounded-2xl bg-white/10 p-3 backdrop-blur transition hover:bg-white/20">
                      <img src={s.images[0]} alt={s.productName} className="h-14 w-14 rounded-xl object-cover" />
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-semibold text-white">{s.productName}</p>
                        <p className="text-xs text-primary-100">{s.farmName} · {timeLeft(s.deadline)}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-bold text-accent">{fmtNpr(s.discountedPrice)}</p>
                        <p className="text-xs text-primary-200 line-through">{fmtNpr(s.originalPrice)}</p>
                      </div>
                      <span className="badge bg-accent text-gray-900">-{pct}%</span>
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Fresh arrivals + bestsellers */}
      <section className="container-app pb-14">
        <SectionHeading eyebrow="Customer favourites" title="Good things worth coming back for" />
        <div className="grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-4">
          {best.map((p) => <ProductCard key={p.id} product={p} compact />)}
        </div>
      </section>

      {/* Farmers */}
      <section className="bg-white py-14">
        <div className="container-app">
          <SectionHeading eyebrow="Featured Farmers" title="Meet the people who grow your food"
            action={<Link to="/farmers" className="btn-secondary !py-2 text-sm">All farmers <ArrowRight size={14} /></Link>} />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {farmers.slice(0, 4).map((f) => (
              <Link key={f.id} to={`/farmer/${f.id}`} className="card group overflow-hidden transition hover:-translate-y-1 hover:shadow-card-hover">
                <div className="aspect-[4/3] overflow-hidden bg-primary-50">
                  <img src={f.avatarUrl} alt={f.farmName} loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                </div>
                <div className="p-4">
                  <div className="flex items-center justify-between">
                    <p className="font-semibold text-gray-900">{f.farmName}</p>
                    <BadgeCheck size={18} className="shrink-0 text-primary-600" />
                  </div>
                  <p className="text-sm text-gray-500">{f.name}</p>
                  <p className="mt-1 flex items-center gap-1 text-xs text-gray-400"><MapPin size={11} /> {f.district}, {f.province}</p>
                  <div className="mt-2 flex items-center gap-2">
                    <RatingStars rating={f.rating} size={13} />
                    <span className="text-xs text-gray-400">({f.reviewCount})</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="container-app py-14">
        <SectionHeading eyebrow="How FarmConnect Works" title="From the farm to your kitchen in four steps" />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {HOW_IT_WORKS.map(([Icon, title, body], i) => (
            <div key={i} className="card relative p-6">
              <span className="absolute right-5 top-4 font-display text-4xl font-bold text-primary-100">{i + 1}</span>
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-700 text-white"><Icon size={22} /></span>
              <h3 className="mt-4 font-semibold text-gray-900">{title}</h3>
              <p className="mt-1.5 text-sm text-gray-500">{body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Why us */}
      <section className="bg-primary-900 py-14 text-white">
        <div className="container-app">
          <div className="mb-10 max-w-2xl">
            <p className="mb-1.5 text-sm font-semibold uppercase tracking-wider text-accent">Why FarmConnect?</p>
            <h2 className="font-display text-3xl font-bold">Fairer for farmers. Fresher for you.</h2>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_FARMCONNECT.map(([Icon, title, body]) => (
              <div key={title} className="rounded-2xl bg-white/5 p-6 backdrop-blur">
                <Icon size={26} className="text-accent" />
                <h3 className="mt-3 font-semibold">{title}</h3>
                <p className="mt-1.5 text-sm text-primary-200">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="container-app py-14">
        <SectionHeading eyebrow="Testimonials" title="What our customers say" />
        <div className="grid gap-5 md:grid-cols-3">
          {[
            ['Anjali K.', 'Kathmandu', 'The tomatoes actually taste like tomatoes again. I love seeing exactly which farm my food comes from.'],
            ['Bikash S.', 'Lalitpur', 'Ordered Mustang apples for Dashain – they arrived crisp and perfect. FarmConnect is my default grocery stop now.'],
            ['Pratima R.', 'Bhaktapur', 'The Harvest Rescue deals are genius. I get bulk vegetables at half price and farmers do not have to dump their surplus.'],
          ].map(([name, loc, quote]) => (
            <div key={name} className="card p-6">
              <Quote size={24} className="text-primary-200" />
              <p className="mt-3 text-sm leading-relaxed text-gray-600">"{quote}"</p>
              <div className="mt-4 flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold text-gray-800">{name}</p>
                  <p className="text-xs text-gray-400">{loc}</p>
                </div>
                <RatingStars rating={5} size={14} />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Farmer CTA */}
      <section className="container-app pb-14">
        <div className="grid items-center gap-8 overflow-hidden rounded-3xl bg-white shadow-card lg:grid-cols-2">
          <img src={HERO_IMAGES.cta} alt="Nepali farmer planting rice" className="h-full max-h-80 w-full object-cover" />
          <div className="p-8 sm:p-12">
            <span className="badge bg-primary-100 text-primary-800"><Users size={13} /> For Farmers</span>
            <h2 className="mt-4 font-display text-3xl font-bold text-primary-900">Grow more. Sell direct. Earn fair.</h2>
            <p className="mt-3 text-gray-500">
              List your harvest on FarmConnect and reach thousands of customers directly. Free to join,
              low commission, payments settled straight to your bank or e-wallet.
            </p>
            <Link to="/register?role=farmer" className="btn-primary mt-6">Become a Farmer <ArrowRight size={16} /></Link>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="bg-primary-50 py-14">
        <div className="container-app max-w-2xl text-center">
          <h2 className="font-display text-3xl font-bold text-primary-900">Fresh deals in your inbox</h2>
          <p className="mt-2 text-gray-500">Weekly seasonal updates and Harvest Rescue alerts. No spam – unsubscribe anytime.</p>
          <form onSubmit={(e) => { e.preventDefault(); (e.target as HTMLFormElement).reset(); alert('Thank you! You are subscribed to FarmConnect updates.'); }}
            className="mx-auto mt-6 flex max-w-md gap-2">
            <input required type="email" placeholder="your@email.com" className="input" />
            <button className="btn-primary shrink-0">Subscribe</button>
          </form>
        </div>
      </section>
    </div>
  );
}
