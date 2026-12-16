import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';
import { productApi } from '@/services/api';
import { useCart } from '@/context/CartContext';
import { useEffect, useState } from 'react';
import type { Product } from '@/types';
import ProductCard from '@/components/product/ProductCard';
import { EmptyState, SectionHeading } from '@/components/ui/Shared';

export default function Wishlist() {
  const { wishlist } = useCart();
  const [all, setAll] = useState<Product[]>([]);
  useEffect(() => { productApi.list().then(setAll); }, []);
  const items = all.filter((p) => wishlist.includes(p.id));

  return (
    <div>
      <SectionHeading title="Wishlist" subtitle={`${items.length} saved item(s)`} />
      {items.length === 0 ? (
        <EmptyState icon={<Heart size={26} />} title="Nothing saved yet"
          body="Tap the heart on any product to save it for later."
          action={<Link to="/shop" className="btn-primary">Browse products</Link>} />
      ) : (
        <div className="grid grid-cols-2 gap-5 md:grid-cols-3 xl:grid-cols-4">
          {items.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      )}
    </div>
  );
}
