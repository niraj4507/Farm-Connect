import { createContext, useContext, useMemo, useState, type ReactNode } from 'react';
import type { CartItem, Product, SurplusListing } from '@/types';
import { localStore } from '@/services/localStore';

interface CartCtx {
  items: CartItem[];
  wishlist: string[];
  addToCart: (product: Product, quantity?: number) => void;
  addSurplus: (listing: SurplusListing, quantity?: number) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string) => void;
  subtotal: number;
  count: number;
}

const Ctx = createContext<CartCtx | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(() => localStore.loadCart());
  const [wishlist, setWishlist] = useState<string[]>(() => localStore.loadWishlist());

  const persist = (next: CartItem[]) => {
    setItems(next);
    localStore.saveCart(next);
  };

  const addToCart = (product: Product, quantity = 1) => {
    const existing = items.find((i) => i.productId === product.id);
    if (existing) {
      persist(items.map((i) =>
        i.productId === product.id
          ? { ...i, quantity: Math.min(i.quantity + quantity, i.stock) }
          : i
      ));
    } else {
      persist([...items, {
        productId: product.id, name: product.name, image: product.images[0], price: product.price,
        unit: product.unit, quantity: Math.min(quantity, product.stock), stock: product.stock,
        farmerId: product.farmerId, farmerName: product.farmerName, farmName: product.farmName,
      }]);
    }
  };

  const addSurplus = (listing: SurplusListing, quantity = 1) => {
    const id = `surplus-${listing.id}`;
    const existing = items.find((i) => i.productId === id);
    if (existing) {
      persist(items.map((i) =>
        i.productId === id ? { ...i, quantity: Math.min(i.quantity + quantity, listing.quantity) } : i
      ));
    } else {
      persist([...items, {
        productId: id, name: `${listing.productName} (Rescue)`, image: listing.images[0],
        price: listing.discountedPrice, unit: listing.unit, quantity: Math.min(quantity, listing.quantity),
        stock: listing.quantity, farmerId: listing.farmerId, farmerName: listing.farmerName,
        farmName: listing.farmName, surplus: true,
      }]);
    }
  };

  const updateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) return persist(items.filter((i) => i.productId !== productId));
    persist(items.map((i) => (i.productId === productId ? { ...i, quantity: Math.min(quantity, i.stock) } : i)));
  };

  const removeFromCart = (productId: string) => persist(items.filter((i) => i.productId !== productId));
  const clearCart = () => persist([]);

  const toggleWishlist = (productId: string) => {
    const next = wishlist.includes(productId) ? wishlist.filter((x) => x !== productId) : [...wishlist, productId];
    setWishlist(next);
    localStore.saveWishlist(next);
  };

  const subtotal = useMemo(() => items.reduce((s, i) => s + i.price * i.quantity, 0), [items]);
  const count = useMemo(() => items.reduce((s, i) => s + i.quantity, 0), [items]);

  return (
    <Ctx.Provider value={{
      items, wishlist, addToCart, addSurplus, updateQuantity, removeFromCart, clearCart,
      toggleWishlist, subtotal, count,
    }}>
      {children}
    </Ctx.Provider>
  );
}

export function useCart() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error('useCart must be used inside CartProvider');
  return ctx;
}
