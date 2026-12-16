import { useEffect, useState } from 'react';
import type { CartItem, Order, Address } from '@/types';
import { ADDRESSES, ORDERS as SEED_ORDERS } from '@/data/seed';

const CART_KEY = 'farmconnect.cart';
const ORDERS_KEY = 'farmconnect.orders';
const ADDRESS_KEY = 'farmconnect.addresses';
const WISHLIST_KEY = 'farmconnect.wishlist';

function read<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function write(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* storage unavailable – continue in memory */
  }
}

export const localStore = {
  loadCart: (): CartItem[] => read<CartItem[]>(CART_KEY, []),
  saveCart: (items: CartItem[]) => write(CART_KEY, items),
  loadOrders: (): Order[] => read<Order[]>(ORDERS_KEY, SEED_ORDERS),
  saveOrders: (orders: Order[]) => write(ORDERS_KEY, orders),
  loadAddresses: (): Address[] => read<Address[]>(ADDRESS_KEY, ADDRESSES),
  saveAddresses: (addresses: Address[]) => write(ADDRESS_KEY, addresses),
  loadWishlist: (): string[] => read<string[]>(WISHLIST_KEY, ['p09', 'p28']),
  saveWishlist: (ids: string[]) => write(WISHLIST_KEY, ids),
};

export function useLocalState<T>(key: keyof typeof localStore, loader: () => T): [T, (v: T) => void] {
  const [state, setState] = useState<T>(loader);
  useEffect(() => {
    // re-sync when another tab or view writes the same key
    const onStorage = (e: StorageEvent) => {
      if (e.key && key.includes(e.key.split('.').pop() ?? '')) setState(loader());
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return [state, setState];
}
