import { useEffect, useState, type FormEvent } from 'react';
import { Plus, Pencil, PackageOpen } from 'lucide-react';
import { productApi } from '@/services/api';
import type { Product } from '@/types';
import { CATEGORIES } from '@/data/categories';
import { fmtNpr } from '@/utils/format';
import { SectionHeading, Badge, EmptyState, Spinner } from '@/components/ui/Shared';

const UNITS: Product['unit'][] = ['kg', 'gram', 'litre', 'dozen', 'piece', 'packet', 'sack'];

export default function FarmerProducts() {
  const [products, setProducts] = useState<Product[] | null>(null);
  const [editing, setEditing] = useState<Product | null>(null);
  const [adding, setAdding] = useState(false);
  const [form, setForm] = useState({ name: '', category: 'vegetables', price: '', stock: '', unit: 'kg', description: '', harvestDate: '' });
  const [notice, setNotice] = useState('');

  useEffect(() => { productApi.list().then((p) => setProducts(p.filter((x) => x.farmerId === 'f1'))); }, []);

  const startAdd = () => {
    setEditing(null);
    setForm({ name: '', category: 'vegetables', price: '', stock: '', unit: 'kg', description: '', harvestDate: '' });
    setAdding(true);
  };

  const startEdit = (p: Product) => {
    setAdding(false);
    setEditing(p);
    setForm({ name: p.name, category: p.category, price: String(p.price), stock: String(p.stock), unit: p.unit, description: p.description, harvestDate: p.harvestDate?.slice(0, 10) ?? '' });
  };

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (editing) {
      // development-mode update – replace with PATCH /api/products/:id
      setProducts((prev) => prev!.map((p) => p.id === editing.id ? { ...p, name: form.name, category: form.category, price: Number(form.price), stock: Number(form.stock), unit: form.unit as Product['unit'], description: form.description, harvestDate: form.harvestDate || undefined } : p));
      setNotice('Product updated (demo)');
    } else {
      const created = await productApi.create({
        name: form.name, category: form.category, price: Number(form.price), stock: Number(form.stock),
        unit: form.unit as Product['unit'], description: form.description, harvestDate: form.harvestDate || undefined,
      });
      setProducts((prev) => [created, ...(prev ?? [])]);
      setNotice('Product submitted for admin approval');
    }
    setAdding(false);
    setEditing(null);
    setTimeout(() => setNotice(''), 2500);
  };

  if (!products) return <Spinner />;

  return (
    <div>
      <SectionHeading title="Product Management" subtitle="Add produce, set prices and manage inventory."
        action={<button onClick={startAdd} className="btn-primary !py-2 text-sm"><Plus size={15} /> Add product</button>} />

      {notice && <p className="mb-4 rounded-xl bg-primary-50 px-4 py-3 text-sm text-primary-800">{notice}</p>}

      {(adding || editing) && (
        <form onSubmit={submit} className="card mb-6 space-y-4 p-6">
          <h3 className="font-semibold text-gray-900">{editing ? `Edit: ${editing.name}` : 'New product'}</h3>
          <div className="grid gap-4 sm:grid-cols-2">
            <div><label className="label" htmlFor="fp-name">Product name</label>
              <input id="fp-name" required className="input" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="e.g. Fresh Tomatoes" /></div>
            <div><label className="label" htmlFor="fp-cat">Category</label>
              <select id="fp-cat" className="input" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
                {CATEGORIES.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
              </select></div>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            <div><label className="label" htmlFor="fp-price">Price (Rs.)</label>
              <input id="fp-price" type="number" min={1} required className="input" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} /></div>
            <div><label className="label" htmlFor="fp-stock">Available quantity</label>
              <input id="fp-stock" type="number" min={0} required className="input" value={form.stock} onChange={(e) => setForm({ ...form, stock: e.target.value })} /></div>
            <div><label className="label" htmlFor="fp-unit">Unit</label>
              <select id="fp-unit" className="input" value={form.unit} onChange={(e) => setForm({ ...form, unit: e.target.value })}>
                {UNITS.map((u) => <option key={u} value={u}>{u}</option>)}
              </select></div>
          </div>
          <div><label className="label" htmlFor="fp-desc">Description</label>
            <textarea id="fp-desc" rows={3} className="input resize-none" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} /></div>
          <div><label className="label" htmlFor="fp-date">Harvest date (optional)</label>
            <input id="fp-date" type="date" className="input !w-56" value={form.harvestDate} onChange={(e) => setForm({ ...form, harvestDate: e.target.value })} /></div>
          <div className="flex gap-3">
            <button className="btn-primary">{editing ? 'Save changes' : 'Submit for approval'}</button>
            <button type="button" onClick={() => { setAdding(false); setEditing(null); }} className="btn-secondary">Cancel</button>
          </div>
        </form>
      )}

      {products.length === 0 ? (
        <EmptyState icon={<PackageOpen size={26} />} title="No products yet"
          body="List your first product to start selling on FarmConnect."
          action={<button onClick={startAdd} className="btn-primary">Add product</button>} />
      ) : (
        <div className="card overflow-x-auto">
          <table className="w-full min-w-[640px] text-sm">
            <thead>
              <tr className="border-b border-gray-100 text-left text-xs uppercase tracking-wide text-gray-400">
                <th className="p-4">Product</th><th className="p-4">Category</th><th className="p-4">Price</th>
                <th className="p-4">Stock</th><th className="p-4">Status</th><th className="p-4"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {products.map((p) => (
                <tr key={p.id}>
                  <td className="p-4"><div className="flex items-center gap-3">
                    <img src={p.images[0]} alt="" className="h-10 w-10 rounded-lg object-cover" />
                    <span className="font-medium text-gray-800">{p.name}</span>
                  </div></td>
                  <td className="p-4 capitalize text-gray-600">{p.category}</td>
                  <td className="p-4 font-semibold text-primary-800">{fmtNpr(p.price)}/{p.unit}</td>
                  <td className="p-4">{p.stock} {p.unit}s</td>
                  <td className="p-4"><Badge status={p.status === 'approved' ? 'delivered' : p.status === 'pending' ? 'preparing' : 'cancelled'} /></td>
                  <td className="p-4"><button onClick={() => startEdit(p)} className="text-primary-700 hover:text-primary-900" aria-label={`Edit ${p.name}`}><Pencil size={15} /></button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <p className="mt-3 text-xs text-gray-400">Status shown: green = approved, blue = pending admin approval, grey = rejected.</p>
    </div>
  );
}
