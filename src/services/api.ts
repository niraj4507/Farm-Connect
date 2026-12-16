import type {
  Address, CartItem, Complaint, FarmerProfile, Notification, Order, OrderStatus,
  Product, Review, Role, SurplusListing, User, DeliveryProfile,
} from '@/types';
import {
  ADDRESSES, COMPLAINTS, DELIVERY_PARTNERS, FARMERS, NOTIFICATIONS, PRODUCTS,
  REVIEWS, SURPLUS_LISTINGS,
} from '@/data/seed';
import { localStore } from './localStore';

// ---------------------------------------------------------------------------
// Real backend client.
// The frontend never touches the database - every read/write goes through the
// Express API (which alone holds the MongoDB credentials). When the API is not
// reachable (e.g. offline preview), we transparently fall back to the bundled
// demo data so the UI keeps working end to end.
// ---------------------------------------------------------------------------

const API_URL = (import.meta.env.VITE_API_URL as string | undefined) ?? 'http://localhost:5000/api';
const SESSION_KEY = 'farmconnect.session';
const TOKEN_KEY = 'farmconnect.token';

const delay = (ms = 300) => new Promise((r) => setTimeout(r, ms));

export interface SignupPayload {
  name: string; email: string; phone: string; password: string; role: Role;
  farmName?: string; farmDescription?: string; province?: string; district?: string;
  municipality?: string; vehicleType?: DeliveryProfile['vehicleType']; vehicleNumber?: string;
}

interface ApiEnvelope<T> { success: boolean; message?: string; data: T }
interface ApiProduct {
  _id?: string; id?: string; name?: string; farmer?: string; farmerId?: string;
  farmerName?: string; farmName?: string; category?: string; subcategory?: string;
  description?: string; price?: number; unit?: Product['unit']; stock?: number;
  images?: string[]; province?: string; district?: string; municipality?: string;
  rating?: number; reviewCount?: number; featured?: boolean; bestseller?: boolean;
  organic?: boolean; harvestDate?: string; status?: Product['status']; createdAt?: string;
}
interface ApiSurplus {
  _id?: string; id?: string; product?: string; productId?: string; title?: string;
  productName?: string; farmer?: string; farmerId?: string; farmerName?: string;
  image?: string; images?: string[]; category?: string; description?: string;
  quantity?: number; unit?: string; originalPrice?: number; discountedPrice?: number;
  deadline?: string; location?: { province?: string; district?: string; municipality?: string };
  status?: SurplusListing['status']; createdAt?: string;
}
interface ApiFarmer {
  _id?: string; id?: string; name?: string; user?: { name?: string; avatarUrl?: string };
  email?: string; phone?: string; avatarUrl?: string; farmName?: string;
  farmDescription?: string; location?: { province?: string; district?: string; municipality?: string };
  province?: string; district?: string; municipality?: string; verified?: boolean;
  rating?: number; reviewCount?: number; createdAt?: string;
}
interface ApiOrderItem {
  product?: string; productId?: string; name?: string; image?: string; price?: number;
  quantity?: number; unit?: string; farmer?: string; farmerId?: string; farmerName?: string;
}
interface ApiOrder {
  _id?: string; id?: string; code?: string; customer?: string; customerId?: string;
  customerName?: string; customerPhone?: string; items?: ApiOrderItem[];
  address?: { fullName?: string; phone?: string; province?: string; district?: string;
    municipality?: string; ward?: number; street?: string };
  subtotal?: number; deliveryCharge?: number; total?: number; paymentMethod?: Order['paymentMethod'];
  paymentStatus?: Order['paymentStatus']; status?: OrderStatus;
  statusHistory?: { status: OrderStatus; at: string; note?: string }[];
  deliveryPartner?: string; createdAt?: string; cancellationReason?: string; rejectionReason?: string;
}
interface ApiAddress {
  _id?: string; id?: string; label?: string; fullName?: string; phone?: string;
  province?: string; district?: string; municipality?: string; ward?: number;
  street?: string; isDefault?: boolean;
}
interface ApiReview {
  _id?: string; id?: string; product?: string; productId?: string; customer?: string;
  customerName?: string; rating: number; comment: string; createdAt?: string;
}
interface ApiNotification {
  _id?: string; id?: string; user?: string; title: string; body: string;
  read?: boolean; createdAt?: string; link?: string;
}
interface ApiComplaint {
  _id?: string; id?: string; order?: string; user?: string; subject: string;
  message: string; status?: Complaint['status']; createdAt?: string;
}

function token(): string | null {
  return localStorage.getItem(TOKEN_KEY);
}

async function call<T>(path: string, init: RequestInit = {}): Promise<T> {
  const headers: Record<string, string> = { 'Content-Type': 'application/json' };
  const t = token();
  if (t) headers.Authorization = `Bearer ${t}`;
  const res = await fetch(`${API_URL}${path}`, { ...init, headers: { ...headers, ...(init.headers ?? {}) } });
  let body: ApiEnvelope<T> | null = null;
  try { body = await res.json(); } catch { /* non-JSON error page */ }
  if (!res.ok || !body?.success) {
    throw new Error(body?.message ?? `Request failed (${res.status})`);
  }
  return body.data;
}

/** Try the live API; if it cannot be reached, fall back to demo data. */
async function liveOr<T>(path: string, fallback: () => T | Promise<T>, init?: RequestInit): Promise<T> {
  try {
    return await call<T>(path, init);
  } catch (err) {
    if (err instanceof TypeError) return fallback(); // network error => backend offline
    throw err; // API responded with a real error message => surface it
  }
}

const delayThen = <T>(value: T | (() => T), ms = 250): Promise<T> =>
  delay(ms).then(() => (typeof value === 'function' ? (value as () => T)() : value));

// ---- auth ----
export const authApi = {
  async login(email: string, password: string): Promise<User> {
    try {
      const { user, token: jwt } = await call<{ user: User; token: string }>('/auth/login', {
        method: 'POST',
        body: JSON.stringify({ email, password }),
      });
      localStorage.setItem(TOKEN_KEY, jwt);
      localStoreSession(user);
      return user;
    } catch (err) {
      if (!(err instanceof TypeError)) throw err;
      // backend offline: demo accounts (any password 6+ chars)
      await delay();
      const demo: Record<string, User> = {
        'anjali@example.com': { id: 'c1', name: 'Anjali Karki', email, phone: '9841000111', role: 'customer', status: 'active', createdAt: new Date().toISOString() },
        'farmer@farmconnect.com': FARMERS[0],
        'admin@farmconnect.com': { id: 'admin', name: 'Platform Admin', email, phone: '9800000000', role: 'admin', status: 'active', createdAt: new Date().toISOString() },
        'delivery@farmconnect.com': DELIVERY_PARTNERS[0],
      };
      const user = demo[email.trim().toLowerCase()];
      if (!user) throw new Error('No account found with this email. Try a demo account or register.');
      if (password.length < 6) throw new Error('Incorrect password. Demo accounts use any password with 6+ characters.');
      localStoreSession(user);
      return user;
    }
  },
  async register(payload: SignupPayload): Promise<User> {
    try {
      const { user, token: jwt } = await call<{ user: User; token: string | null }>('/auth/register', {
        method: 'POST',
        body: JSON.stringify(payload),
      });
      if (jwt) localStorage.setItem(TOKEN_KEY, jwt);
      localStoreSession(user);
      return user;
    } catch (err) {
      if (!(err instanceof TypeError)) throw err;
      await delay(500);
      const user: User = {
        id: `${payload.role}-${Date.now()}`,
        name: payload.name, email: payload.email, phone: payload.phone, role: payload.role,
        status: payload.role === 'customer' ? 'active' : 'pending',
        createdAt: new Date().toISOString(),
      };
      localStoreSession(user);
      return user;
    }
  },
  logout() {
    localStorage.removeItem(SESSION_KEY);
    localStorage.removeItem(TOKEN_KEY);
  },
  current(): User | null {
    try {
      const raw = localStorage.getItem(SESSION_KEY);
      return raw ? (JSON.parse(raw) as User) : null;
    } catch {
      return null;
    }
  },
};

function localStoreSession(user: User) {
  localStorage.setItem(SESSION_KEY, JSON.stringify(user));
}

// ---- mapping helpers (backend shapes -> frontend types) ----
function mapProduct(p: ApiProduct): Product {
  return {
    id: p._id ?? p.id ?? '', name: p.name ?? 'Farm product', farmerId: p.farmer ?? p.farmerId ?? '',
    farmerName: p.farmerName ?? 'FarmConnect Farmer', farmName: p.farmName ?? p.farmerName ?? 'Local Farm',
    category: p.category ?? 'vegetables', subcategory: p.subcategory, description: p.description ?? '',
    price: p.price ?? 0, unit: p.unit ?? 'kg', stock: p.stock ?? 0, images: p.images?.length ? p.images : ['https://images.pexels.com/photos/33499935/pexels-photo-33499935.jpeg?auto=compress&cs=tinysrgb&h=650&w=940'],
    province: p.province ?? '', district: p.district ?? '', municipality: p.municipality ?? '',
    rating: p.rating ?? 0, reviewCount: p.reviewCount ?? 0,
    featured: p.featured ?? false, bestseller: p.bestseller ?? false, organic: p.organic ?? false,
    harvestDate: p.harvestDate, status: p.status ?? 'approved',
    createdAt: p.createdAt ?? new Date().toISOString(),
  };
}

function mapSurplus(s: ApiSurplus): SurplusListing {
  return {
    id: s._id ?? s.id ?? '', productId: s.product ?? s.productId, productName: s.title ?? s.productName ?? 'Surplus produce',
    farmerId: s.farmer ?? s.farmerId ?? '', farmerName: s.farmerName ?? 'Local Farmer', farmName: s.farmerName ?? 'Local Farm',
    images: s.image ? [s.image] : s.images ?? ['https://images.pexels.com/photos/33499935/pexels-photo-33499935.jpeg?auto=compress&cs=tinysrgb&h=650&w=940'],
    category: s.category ?? 'vegetables', description: s.description ?? '',
    quantity: s.quantity ?? 0, unit: s.unit ?? 'kg', originalPrice: s.originalPrice ?? 0, discountedPrice: s.discountedPrice ?? 0,
    deadline: s.deadline ?? new Date().toISOString(), province: s.location?.province ?? '', district: s.location?.district ?? '',
    municipality: s.location?.municipality ?? '', pickupAvailable: true, deliveryAvailable: true,
    rescueBasketEligible: true, status: s.status ?? 'active', createdAt: s.createdAt ?? new Date().toISOString(),
  };
}

function mapFarmer(f: ApiFarmer): FarmerProfile {
  return {
    ...FARMERS[0],
    id: f._id ?? f.id, name: f.name ?? f.user?.name ?? 'Verified Farmer',
    email: f.email ?? '', phone: f.phone ?? '', role: 'farmer', status: 'active',
    avatarUrl: f.avatarUrl ?? f.user?.avatarUrl ?? FARMERS[0].avatarUrl,
    farmName: f.farmName ?? '', farmDescription: f.farmDescription ?? '',
    province: f.location?.province ?? f.province ?? '', district: f.location?.district ?? f.district ?? '',
    municipality: f.location?.municipality ?? f.municipality ?? '',
    verified: f.verified ?? true, rating: f.rating ?? 4.5, reviewCount: f.reviewCount ?? 0,
    createdAt: f.createdAt ?? new Date().toISOString(),
    joinedAt: f.createdAt ?? new Date().toISOString(),
  } as FarmerProfile;
}

function mapOrder(o: ApiOrder): Order {
  return {
    id: o._id ?? o.id ?? '', code: o.code ?? 'FC-LOCAL', customerId: o.customer ?? o.customerId ?? '',
    customerName: o.customerName ?? '', customerPhone: o.customerPhone ?? o.address?.phone ?? '',
    items: (o.items ?? []).map((i) => ({
      productId: i.product ?? i.productId ?? '', name: i.name ?? 'Product', image: i.image ?? '',
      price: i.price ?? 0, quantity: i.quantity ?? 1, unit: i.unit ?? 'kg',
      farmerId: i.farmer ?? i.farmerId ?? '', farmerName: i.farmerName ?? '',
    })),
    address: {
      id: 'addr', label: 'Delivery', fullName: o.address?.fullName ?? o.customerName ?? '',
      phone: o.address?.phone ?? o.customerPhone ?? '', province: o.address?.province ?? '',
      district: o.address?.district ?? '', municipality: o.address?.municipality ?? '',
      ward: o.address?.ward ?? 0, street: o.address?.street, isDefault: false,
    },
    subtotal: o.subtotal ?? 0, deliveryCharge: o.deliveryCharge ?? 0, total: o.total ?? 0,
    paymentMethod: o.paymentMethod ?? 'cod', paymentStatus: o.paymentStatus ?? 'unpaid',
    status: o.status ?? 'pending_payment', statusHistory: (o.statusHistory ?? []).map((h) => ({ status: h.status, at: h.at, note: h.note })),
    deliveryPartnerId: o.deliveryPartner, createdAt: o.createdAt ?? new Date().toISOString(),
    cancellationReason: o.cancellationReason, rejectionReason: o.rejectionReason,
  };
}

// ---- catalog ----
export const productApi = {
  async list(): Promise<Product[]> {
    return liveOr('/products', () => delayThen(
      PRODUCTS.filter((product) => product.status === 'approved')
        .sort((a, b) => +new Date(b.createdAt) - +new Date(a.createdAt)),
      0
    ))
      .then((d: ApiProduct[] | { items?: ApiProduct[] }) => Array.isArray(d) ? d.map(mapProduct) : (d.items ?? []).map(mapProduct));
  },
  async byId(id: string): Promise<Product | undefined> {
    try {
      const d = await call<{ product: ApiProduct }>(`/products/${id}`);
      return mapProduct(d.product);
    } catch (err) {
      if (!(err instanceof TypeError)) return undefined;
      await delay(200);
      return PRODUCTS.find((p) => p.id === id);
    }
  },
  async create(payload: Partial<Product>): Promise<Product> {
    const d = await call<{ product: ApiProduct }>('/products', {
      method: 'POST',
      body: JSON.stringify({
        name: payload.name, category: payload.category, description: payload.description,
        price: payload.price, unit: payload.unit, stock: payload.stock, harvestDate: payload.harvestDate,
        organic: payload.organic, subcategory: payload.subcategory,
      }),
    });
    return mapProduct(d.product);
  },
  async update(id: string, payload: Partial<Product>): Promise<Product> {
    const d = await call<{ product: ApiProduct }>(`/products/${id}`, {
      method: 'PUT',
      body: JSON.stringify(payload),
    });
    return mapProduct(d.product);
  },
  async mine(): Promise<Product[]> {
    return liveOr('/products/mine', () => PRODUCTS.filter((p) => p.farmerId === 'f1'))
      .then((d: ApiProduct[] | { items?: ApiProduct[] }) => (Array.isArray(d) ? d : d.items ?? []).map(mapProduct));
  },
};

export const surplusApi = {
  async list(): Promise<SurplusListing[]> {
    return liveOr('/surplus', () => delayThen(SURPLUS_LISTINGS, 0))
      .then((d: ApiSurplus[] | { items?: ApiSurplus[] }) => (Array.isArray(d) ? d : d.items ?? []).map(mapSurplus));
  },
  async mine(): Promise<SurplusListing[]> {
    return liveOr('/surplus/mine', () => SURPLUS_LISTINGS)
      .then((d: ApiSurplus[] | { items?: ApiSurplus[] }) => (Array.isArray(d) ? d : d.items ?? []).map(mapSurplus));
  },
  async create(payload: Partial<SurplusListing>): Promise<SurplusListing> {
    const d = await call<{ listing: ApiSurplus }>('/surplus', {
      method: 'POST',
      body: JSON.stringify({
        productId: payload.productId, quantity: payload.quantity,
        deadline: payload.deadline, discountedPrice: payload.discountedPrice,
        title: payload.productName, description: payload.description,
      }),
    });
    return mapSurplus(d.listing);
  },
};

export const farmerApi = {
  async list(): Promise<FarmerProfile[]> {
    return liveOr('/farmers', () => delayThen(FARMERS.filter((f) => f.status === 'active' && f.verified), 0))
      .then((d: ApiFarmer[] | { items?: ApiFarmer[] }) => (Array.isArray(d) ? d : d.items ?? []).map(mapFarmer));
  },
  async byId(id: string): Promise<FarmerProfile | undefined> {
    try {
      const d = await call<{ farmer: ApiFarmer }>(`/farmers/${id}`);
      return mapFarmer(d.farmer);
    } catch (err) {
      if (!(err instanceof TypeError)) return undefined;
      await delay(200);
      return FARMERS.find((f) => f.id === id);
    }
  },
};

// ---- orders ----
export const orderApi = {
  async listMine(): Promise<Order[]> {
    return liveOr('/orders/mine', () => localStore.loadOrders().filter((o) => o.customerId === 'c1'))
      .then((d: ApiOrder[] | { items?: ApiOrder[] }) => (Array.isArray(d) ? d : d.items ?? []).map(mapOrder));
  },
  async byCode(code: string): Promise<Order | undefined> {
    try {
      const d = await call<{ order: ApiOrder }>(`/orders/track/${encodeURIComponent(code)}`);
      return mapOrder(d.order);
    } catch (err) {
      if (!(err instanceof TypeError)) return undefined;
      await delay(200);
      return localStore.loadOrders().find((o) => o.code.toLowerCase() === code.trim().toLowerCase());
    }
  },
  async place(payload: { items: CartItem[]; address: Address; paymentMethod: Order['paymentMethod']; deliveryCharge: number; }): Promise<Order> {
    const d = await call<{ order: ApiOrder; deliveryOtp?: string }>('/orders', {
      method: 'POST',
      body: JSON.stringify({
        items: payload.items.map((i) => ({ productId: i.productId, quantity: i.quantity, name: i.name, farmerName: i.farmerName })),
        address: {
          fullName: payload.address.fullName, phone: payload.address.phone,
          province: payload.address.province, district: payload.address.district,
          municipality: payload.address.municipality, ward: Number(payload.address.ward),
          street: payload.address.street,
        },
        paymentMethod: payload.paymentMethod,
        deliveryCharge: payload.deliveryCharge,
      }),
    });
    const order = mapOrder(d.order);
    if (d.deliveryOtp) order.deliveryOtp = d.deliveryOtp;
    return order;
  },
  /** Status update. `otp` is only used on the delivery flow's final step. */
  async updateStatus(orderId: string, status: OrderStatus, note?: string, otp?: string): Promise<Order[]> {
    const d = await call<{ order: ApiOrder }>(`/orders/farmer/${orderId}/status`, {
      method: 'PATCH',
      body: JSON.stringify({ status, note, otp }),
    });
    void d;
    // the caller pages re-fetch their own lists; return shape kept for compatibility
    return [];
  },
  async cancel(orderId: string, reason: string): Promise<Order[]> {
    await call(`/orders/${orderId}/cancel`, { method: 'POST', body: JSON.stringify({ reason }) });
    return [];
  },
};

// ---- delivery ----
export const deliveryApi = {
  async assignments(): Promise<Order[]> {
    return liveOr('/orders/delivery/assignments', () =>
      localStore.loadOrders().filter((o) =>
        ['ready_for_pickup', 'delivery_assigned', 'picked_up', 'out_for_delivery', 'delivered'].includes(o.status)))
      .then((d: ApiOrder[] | { items?: ApiOrder[] }) => (Array.isArray(d) ? d : d.items ?? []).map(mapOrder));
  },
  async available(): Promise<Order[]> {
    return liveOr('/orders/delivery/available', () => [])
      .then((d: ApiOrder[] | { items?: ApiOrder[] }) => (Array.isArray(d) ? d : d.items ?? []).map(mapOrder));
  },
  async claim(orderId: string): Promise<void> {
    await call(`/orders/delivery/${orderId}/claim`, { method: 'POST' });
  },
  async updateStatus(orderId: string, status: OrderStatus, otp?: string): Promise<void> {
    await call(`/orders/delivery/${orderId}/status`, {
      method: 'PATCH',
      body: JSON.stringify({ status, otp }),
    });
  },
  /** Kept for the existing assignments page: verifies OTP server-side. */
  async completeByOtp(orderId: string, otp: string): Promise<{ ok: boolean; error?: string }> {
    try {
      await deliveryApi.updateStatus(orderId, 'delivered', otp.trim());
      return { ok: true };
    } catch (err: unknown) {
      if (err instanceof TypeError) {
        // backend offline: local demo OTP check
        const orders = localStore.loadOrders();
        const order = orders.find((o) => o.id === orderId);
        if (!order) return { ok: false, error: 'Order not found.' };
        if (order.deliveryOtp !== otp.trim()) return { ok: false, error: 'Invalid OTP. Ask the customer for the 4-digit code shown in their app.' };
        await orderApi.updateStatus(order.id, 'delivered', 'Delivered – OTP verified');
        return { ok: true };
      }
      return { ok: false, error: err instanceof Error ? err.message : 'Could not verify OTP.' };
    }
  },
};

// ---- misc ----
export const miscApi = {
  async addresses(): Promise<Address[]> {
    try {
      const d = await call<{ items: ApiAddress[] }>('/addresses');
      return d.items.map((a) => ({
        id: a._id ?? a.id ?? `address-${Math.random()}`, label: a.label ?? 'Home', fullName: a.fullName ?? '', phone: a.phone ?? '',
        province: a.province ?? '', district: a.district ?? '', municipality: a.municipality ?? '',
        ward: a.ward ?? 1, street: a.street, isDefault: Boolean(a.isDefault),
      }));
    } catch (err) {
      if (!(err instanceof TypeError)) return [];
      return ADDRESSES;
    }
  },
  async saveAddress(a: Omit<Address, 'id' | 'isDefault'> & { isDefault?: boolean }): Promise<Address> {
    const d = await call<{ address: ApiAddress }>('/addresses', {
      method: 'POST',
      body: JSON.stringify({
        label: a.label, fullName: a.fullName, phone: a.phone, province: a.province,
        district: a.district, municipality: a.municipality, ward: Number(a.ward),
        street: a.street, isDefault: a.isDefault,
      }),
    });
    return {
      id: d.address._id ?? d.address.id ?? `address-${Date.now()}`, label: d.address.label ?? 'Home', fullName: d.address.fullName ?? '',
      phone: d.address.phone ?? '', province: d.address.province ?? '', district: d.address.district ?? '',
      municipality: d.address.municipality ?? '', ward: d.address.ward ?? 1, street: d.address.street,
      isDefault: Boolean(d.address.isDefault),
    };
  },
  async reviews(productId?: string): Promise<Review[]> {
    if (!productId) return REVIEWS;
    return liveOr(`/products/${productId}/reviews`, () => REVIEWS.filter((r) => r.productId === productId))
      .then((d: ApiReview[] | { items?: ApiReview[] }) => (Array.isArray(d) ? d : d.items ?? []).map((r) => ({
        id: r._id ?? r.id ?? `review-${r.customer ?? ''}`, productId: r.product ?? r.productId ?? productId,
        productName: '', customerId: r.customer ?? '', customerName: r.customerName ?? '',
        rating: r.rating, comment: r.comment, createdAt: r.createdAt ?? new Date().toISOString(),
      })));
  },
  async notifications(_userId: string): Promise<Notification[]> {
    return liveOr('/notifications', () => NOTIFICATIONS.filter((n) => n.userId === _userId))
      .then((d: ApiNotification[] | { items?: ApiNotification[] }) => (Array.isArray(d) ? d : d.items ?? []).map((n) => ({
        id: n._id ?? n.id ?? `notification-${n.title}`, userId: n.user ?? _userId, title: n.title, body: n.body,
        read: Boolean(n.read), createdAt: n.createdAt ?? new Date().toISOString(), link: n.link,
      })));
  },
  async complaints(): Promise<Complaint[]> {
    return liveOr('/complaints/mine', () => COMPLAINTS)
      .then((d: ApiComplaint[] | { items?: ApiComplaint[] }) => (Array.isArray(d) ? d : d.items ?? []).map((c) => ({
        id: c._id ?? c.id ?? `complaint-${c.subject}`, orderCode: c.order, userId: c.user ?? '', userName: '',
        subject: c.subject, message: c.message, status: c.status ?? 'open',
        createdAt: c.createdAt ?? new Date().toISOString(),
      })));
  },
  async createComplaint(payload: { order?: string; subject: string; message: string }): Promise<void> {
    await call('/complaints', { method: 'POST', body: JSON.stringify(payload) });
  },
};
