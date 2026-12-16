import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Product, } from '@/types';
import { CATEGORIES } from '@/data/categories';
import { productApi } from '@/services/api';
import ProductCard from '@/components/product/ProductCard';
import { SectionHeading, Spinner } from '@/components/ui/Shared';
import { ArrowRight } from 'lucide-react';

const CATEGORY_EMOJI: Record<string, string> = {
  vegetables: '🥬', fruits: '🍎', grains: '🌾', pulses: '🫘', dairy: '🥛', meat: '🍗',
  fish: '🐟', spices: '🌿', organic: '🌱', seeds: '🪴', honey: '🍯', supplies: '🛠️',
};

export default function Categories() {
  const [products, setProducts] = useState<Product[] | null>(null);
  useEffect(() => { let a = true; productApi.list().then((p) => a && setProducts(p)); return () => { a = false; }; }, []);

  return (
    <div className="container-app py-10">
      <SectionHeading eyebrow="Browse" title="Product categories"
        subtitle="Everything a Nepali kitchen and farm needs, sourced directly from growers." />
      {!products ? <Spinner /> : (
        <div className="space-y-14">
          {CATEGORIES.map((c) => {
            const items = products.filter((p) => p.category === c.id);
            if (items.length === 0) return null;
            return (
              <section key={c.id}>
                <div className="mb-5 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="text-3xl">{CATEGORY_EMOJI[c.id]}</span>
                    <div>
                      <h2 className="font-display text-2xl font-bold text-primary-900">{c.name}</h2>
                      <p className="text-sm text-gray-500">{c.description}</p>
                    </div>
                  </div>
                  <Link to={`/shop?category=${c.id}`} className="btn-secondary !py-2 text-sm">
                    View all ({items.length}) <ArrowRight size={14} />
                  </Link>
                </div>
                <div className="grid grid-cols-2 gap-5 md:grid-cols-4">
                  {items.slice(0, 4).map((p) => <ProductCard key={p.id} product={p} compact />)}
                </div>
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
}
