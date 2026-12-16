import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SlidersHorizontal, SearchX } from 'lucide-react';
import ProductCard from '@/components/product/ProductCard';
import { Spinner, EmptyState, SectionHeading } from '@/components/ui/Shared';
import { productApi } from '@/services/api';
import type { Product } from '@/types';
import { CATEGORIES, CATEGORY_NAME } from '@/data/categories';
import { PROVINCES, NEPAL_LOCATIONS } from '@/data/nepalLocations';

const PAGE_SIZE = 12;

export default function Shop() {
  const [params, setParams] = useSearchParams();
  const [products, setProducts] = useState<Product[] | null>(null);
  const [showFilters, setShowFilters] = useState(false);
  const [page, setPage] = useState(1);

  const q = params.get('q') ?? '';
  const category = params.get('category') ?? '';
  const province = params.get('province') ?? '';
  const district = params.get('district') ?? '';
  const maxPrice = params.get('maxPrice') ?? '';
  const inStock = params.get('inStock') === '1';
  const sort = params.get('sort') ?? 'latest';

  useEffect(() => {
    let alive = true;
    productApi.list().then((p) => alive && setProducts(p));
    return () => { alive = false; };
  }, []);

  useEffect(() => { setPage(1); }, [params]);

  const districts = useMemo(() => {
    if (!province) return [];
    const p = NEPAL_LOCATIONS.find((x) => x.province === province);
    return p ? p.districts.map((d) => d.name) : [];
  }, [province]);

  const filtered = useMemo(() => {
    let list = products ?? [];
    if (q) {
      const needle = q.toLowerCase();
      list = list.filter((p) =>
        [p.name, p.farmName, p.farmerName, p.category, p.description].some((f) => f.toLowerCase().includes(needle))
      );
    }
    if (category) list = list.filter((p) => p.category === category);
    if (province) list = list.filter((p) => p.province === province);
    if (district) list = list.filter((p) => p.district === district);
    if (maxPrice) list = list.filter((p) => p.price <= Number(maxPrice));
    if (inStock) list = list.filter((p) => p.stock > 0);
    const sorted = [...list];
    if (sort === 'price_asc') sorted.sort((a, b) => a.price - b.price);
    if (sort === 'price_desc') sorted.sort((a, b) => b.price - a.price);
    if (sort === 'rating') sorted.sort((a, b) => b.rating - a.rating);
    if (sort === 'popular') sorted.sort((a, b) => b.reviewCount - a.reviewCount);
    if (sort === 'latest') sorted.sort((a, b) => +new Date(b.createdAt) - +new Date(a.createdAt));
    return sorted;
  }, [products, q, category, province, district, maxPrice, inStock, sort]);

  const set = (key: string, value: string) => {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value); else next.delete(key);
    if (key === 'province') next.delete('district');
    setParams(next);
  };

  const pages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const pageItems = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const filterPanel = (
    <div className="space-y-6">
      <div>
        <p className="label">Category</p>
        <select value={category} onChange={(e) => set('category', e.target.value)} className="input">
          <option value="">All categories</option>
          {CATEGORIES.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
        </select>
      </div>
      <div>
        <p className="label">Province</p>
        <select value={province} onChange={(e) => set('province', e.target.value)} className="input">
          <option value="">All provinces</option>
          {PROVINCES.map((p) => <option key={p} value={p}>{p}</option>)}
        </select>
      </div>
      <div>
        <p className="label">District</p>
        <select value={district} onChange={(e) => set('district', e.target.value)} className="input" disabled={!province}>
          <option value="">{province ? 'All districts' : 'Select province first'}</option>
          {districts.map((d) => <option key={d} value={d}>{d}</option>)}
        </select>
      </div>
      <div>
        <p className="label">Max price (Rs.)</p>
        <input type="number" min={0} value={maxPrice} onChange={(e) => set('maxPrice', e.target.value)}
          placeholder="Any price" className="input" />
      </div>
      <label className="flex items-center gap-2.5 text-sm text-gray-700">
        <input type="checkbox" checked={inStock} onChange={(e) => set('inStock', e.target.checked ? '1' : '')}
          className="h-4 w-4 rounded border-gray-300 text-primary-700" />
        In stock only
      </label>
      <button onClick={() => setParams(new URLSearchParams())} className="btn-secondary w-full !py-2 text-sm">
        Clear all filters
      </button>
    </div>
  );

  return (
    <div className="container-app py-10">
      <SectionHeading
        eyebrow="Marketplace"
        title={category ? CATEGORY_NAME[category] : 'Shop fresh from Nepali farms'}
        subtitle={`${filtered.length} product${filtered.length === 1 ? '' : 's'} found${q ? ` for "${q}"` : ''}`}
      />
      <div className="flex gap-8">
        <aside className="hidden w-64 shrink-0 lg:block">
          <div className="card sticky top-24 p-5">
            <p className="mb-4 flex items-center gap-2 font-semibold text-gray-800">
              <SlidersHorizontal size={16} /> Filters
            </p>
            {filterPanel}
          </div>
        </aside>
        <div className="min-w-0 flex-1">
          <div className="mb-5 flex items-center justify-between gap-3">
            <button onClick={() => setShowFilters(true)} aria-expanded={showFilters}
              aria-controls="mobile-shop-filters" className="btn-secondary !py-2 text-sm lg:hidden">
              <SlidersHorizontal size={14} /> Filters
            </button>
            <select value={sort} onChange={(e) => set('sort', e.target.value)} className="input !w-auto text-sm">
              <option value="latest">Newest first</option>
              <option value="popular">Most popular</option>
              <option value="rating">Highest rated</option>
              <option value="price_asc">Price: low to high</option>
              <option value="price_desc">Price: high to low</option>
            </select>
          </div>

          {!products ? (
            <Spinner label="Loading products…" />
          ) : pageItems.length === 0 ? (
            <EmptyState icon={<SearchX size={28} />} title="No products match your filters"
              body="Try removing a filter or searching for something else – new produce is listed every day."
              action={<button onClick={() => setParams(new URLSearchParams())} className="btn-primary">Clear filters</button>} />
          ) : (
            <div className="grid grid-cols-2 gap-5 md:grid-cols-3">
              {pageItems.map((p) => <ProductCard key={p.id} product={p} />)}
            </div>
          )}

          {pages > 1 && (
            <div className="mt-10 flex flex-wrap items-center justify-center gap-2">
              <button disabled={page === 1} onClick={() => setPage(page - 1)} className="btn-secondary !px-3 !py-2 text-sm">Prev</button>
              {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
                <button key={n} onClick={() => setPage(n)}
                  aria-current={n === page ? 'page' : undefined}
                  className="pagination-button">
                  {n}
                </button>
              ))}
              <button disabled={page === pages} onClick={() => setPage(page + 1)} className="btn-secondary !px-3 !py-2 text-sm">Next</button>
            </div>
          )}
        </div>
      </div>

      {showFilters && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/40" onClick={() => setShowFilters(false)} />
          <div id="mobile-shop-filters" className="absolute inset-y-0 right-0 w-80 max-w-full overflow-y-auto border-l border-primary-100 bg-white p-5 shadow-2xl">
            <div className="mb-4 flex items-center justify-between">
              <p className="font-semibold text-gray-900">Filters</p>
              <button onClick={() => setShowFilters(false)} className="btn-secondary !min-h-9 !px-3 !py-1 text-xs">Close</button>
            </div>
            {filterPanel}
            <button onClick={() => setShowFilters(false)} className="btn-primary mt-5 w-full">Show results</button>
          </div>
        </div>
      )}
    </div>
  );
}
