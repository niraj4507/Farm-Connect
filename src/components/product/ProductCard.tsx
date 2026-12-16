import { Star, MapPin, Heart, ShoppingCart } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { Product } from '@/types';
import { useCart } from '@/context/CartContext';
import { fmtNpr } from '@/utils/format';

export default function ProductCard({ product, compact = false }: { product: Product; compact?: boolean }) {
  const { addToCart, toggleWishlist, wishlist } = useCart();
  const wished = wishlist.includes(product.id);
  const outOfStock = product.stock <= 0;

  return (
    <div className="card group relative flex flex-col overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover">
      <Link to={`/product/${product.id}`} className="relative block aspect-[4/3] overflow-hidden bg-primary-50">
        <img
          src={product.images[0]} alt={product.name} loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute left-2.5 top-2.5 flex gap-1.5">
          {product.bestseller && <span className="badge bg-accent text-gray-900">Bestseller</span>}
          {product.organic && <span className="badge bg-primary-600 text-white">Organic</span>}
          {outOfStock && <span className="badge bg-red-600 text-white">Out of stock</span>}
        </div>
      </Link>
      <button
        onClick={() => toggleWishlist(product.id)}
        aria-label={wished ? 'Remove from wishlist' : 'Add to wishlist'}
        className="absolute right-2.5 top-2.5 rounded-full bg-white/90 p-2 shadow transition hover:scale-110"
      >
        <Heart size={16} className={wished ? 'fill-red-500 text-red-500' : 'text-gray-500'} />
      </button>

      <div className="flex flex-1 flex-col p-4">
        <Link to={`/product/${product.id}`} className="line-clamp-1 font-semibold text-gray-900 hover:text-primary-700">
          {product.name}
        </Link>
        <Link to={`/farmer/${product.farmerId}`} className="mt-0.5 flex items-center gap-1 text-xs text-gray-500 hover:text-primary-700">
          <MapPin size={11} /> {product.farmName} · {product.district}
        </Link>
        {!compact && (
          <div className="mt-1.5 flex items-center gap-1 text-xs">
            <Star size={12} className="fill-accent text-accent" />
            <span className="font-semibold text-gray-700">{product.rating.toFixed(1)}</span>
            <span className="text-gray-400">({product.reviewCount})</span>
          </div>
        )}
        <div className="mt-auto flex items-end justify-between pt-3">
          <div>
            <p className="font-display text-lg font-bold text-primary-800">{fmtNpr(product.price)}</p>
            <p className="text-xs text-gray-400">per {product.unit}</p>
          </div>
          <button
            disabled={outOfStock}
            onClick={() => addToCart(product)}
            aria-label={`Add ${product.name} to cart`}
            className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary-700 text-white transition hover:bg-primary-800 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ShoppingCart size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}
