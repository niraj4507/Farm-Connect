import { useState, type FormEvent } from 'react';
import { CATEGORIES } from '@/data/categories';
import { SectionHeading } from '@/components/ui/Shared';
import { Plus, Pencil, Check } from 'lucide-react';

export default function AdminCategories() {
  const [cats, setCats] = useState(CATEGORIES);
  const [editId, setEditId] = useState<string | null>(null);
  const [draft, setDraft] = useState('');

  const save = (e: FormEvent) => {
    e.preventDefault();
    setCats((prev) => prev.map((c) => (c.id === editId ? { ...c, name: draft } : c)));
    setEditId(null);
  };

  return (
    <div>
      <SectionHeading title="Category Management" subtitle="Rename the marketplace categories customers browse." />
      <div className="card max-w-2xl divide-y divide-gray-100">
        {cats.map((c) => (
          <div key={c.id} className="flex items-center gap-3 p-4">
            {editId === c.id ? (
              <form onSubmit={save} className="flex flex-1 items-center gap-2">
                <input value={draft} onChange={(e) => setDraft(e.target.value)} className="input !py-1.5 text-sm" autoFocus />
                <button className="btn-primary !px-3 !py-1.5"><Check size={14} /></button>
              </form>
            ) : (
              <>
                <div className="flex-1">
                  <p className="text-sm font-semibold text-gray-800">{c.name}</p>
                  <p className="text-xs text-gray-400">{c.description}</p>
                </div>
                <button onClick={() => { setEditId(c.id); setDraft(c.name); }} aria-label={`Rename ${c.name}`} className="text-primary-700 hover:text-primary-900">
                  <Pencil size={15} />
                </button>
              </>
            )}
          </div>
        ))}
      </div>
      <p className="mt-3 flex items-center gap-1.5 text-xs text-gray-400">
        <Plus size={12} /> New categories are added by the backend team in this demo version.
      </p>
    </div>
  );
}
