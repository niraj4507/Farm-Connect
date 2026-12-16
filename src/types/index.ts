export type Role = 'customer' | 'farmer' | 'delivery' | 'admin';

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: Role;
  status: 'active' | 'pending' | 'suspended';
  createdAt: string;
  avatarUrl?: string;
}

export interface FarmerProfile extends User {
  farmName: string;
  farmDescription: string;
  province: string;
  district: string;
  municipality: string;
  ward?: number;
  verified: boolean;
  rating: number;
  reviewCount: number;
  totalSales: number;
  joinedAt: string;
  lat?: number;
  lng?: number;
  idDocument?: string;
}

export interface DeliveryProfile extends User {
  vehicleType: 'bicycle' | 'motorcycle' | 'scooter' | 'tempo' | 'truck';
  vehicleNumber: string;
  licenceDocument?: string;
  province: string;
  district: string;
  municipality: string;
  verified: boolean;
  completedDeliveries: number;
  totalEarnings: number;
  rating: number;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  icon: string;
  description: string;
  image?: string;
}

export interface Product {
  id: string;
  name: string;
  farmerId: string;
  farmerName: string;
  farmName: string;
  category: string;
  subcategory?: string;
  description: string;
  price: number;
  unit: 'kg' | 'gram' | 'litre' | 'dozen' | 'piece' | 'packet' | 'sack';
  stock: number;
  images: string[];
  province: string;
  district: string;
  municipality: string;
  rating: number;
  reviewCount: number;
  featured: boolean;
  bestseller: boolean;
  organic: boolean;
  harvestDate?: string;
  status: 'approved' | 'pending' | 'rejected';
  createdAt: string;
}

export interface SurplusListing {
  id: string;
  productId?: string;
  productName: string;
  farmerId: string;
  farmerName: string;
  farmName: string;
  images: string[];
  category: string;
  description: string;
  quantity: number;
  unit: string;
  originalPrice: number;
  discountedPrice: number;
  deadline: string;
  province: string;
  district: string;
  municipality: string;
  pickupAvailable: boolean;
  deliveryAvailable: boolean;
  rescueBasketEligible: boolean;
  status: 'active' | 'expired' | 'sold_out';
  createdAt: string;
}

export interface CartItem {
  productId: string;
  name: string;
  image: string;
  price: number;
  unit: string;
  quantity: number;
  stock: number;
  farmerId: string;
  farmerName: string;
  farmName: string;
  surplus?: boolean;
}

export interface Address {
  id: string;
  label: string;
  fullName: string;
  phone: string;
  province: string;
  district: string;
  municipality: string;
  ward: number;
  street?: string;
  isDefault: boolean;
}

export type OrderStatus =
  | 'pending_payment'
  | 'confirmed'
  | 'accepted'
  | 'preparing'
  | 'ready_for_pickup'
  | 'delivery_assigned'
  | 'picked_up'
  | 'out_for_delivery'
  | 'delivered'
  | 'cancelled'
  | 'rejected'
  | 'delivery_failed'
  | 'refund_initiated'
  | 'refunded';

export type PaymentMethod = 'cod' | 'esewa' | 'khalti' | 'bank';

export interface OrderItem {
  productId: string;
  name: string;
  image: string;
  price: number;
  quantity: number;
  unit: string;
  farmerId: string;
  farmerName: string;
}

export interface Order {
  id: string;
  code: string;
  customerId: string;
  customerName: string;
  customerPhone: string;
  items: OrderItem[];
  address: Address;
  subtotal: number;
  deliveryCharge: number;
  total: number;
  paymentMethod: PaymentMethod;
  paymentStatus: 'unpaid' | 'paid' | 'refunded';
  status: OrderStatus;
  statusHistory: { status: OrderStatus; at: string; note?: string }[];
  deliveryPartnerId?: string;
  deliveryPartnerName?: string;
  deliveryOtp?: string;
  createdAt: string;
  cancellationReason?: string;
  rejectionReason?: string;
}

export interface Review {
  id: string;
  productId: string;
  productName: string;
  customerId: string;
  customerName: string;
  rating: number;
  comment: string;
  createdAt: string;
}

export interface Notification {
  id: string;
  userId: string;
  title: string;
  body: string;
  read: boolean;
  createdAt: string;
  link?: string;
}

export interface Complaint {
  id: string;
  orderCode?: string;
  userId: string;
  userName: string;
  subject: string;
  message: string;
  status: 'open' | 'resolved';
  createdAt: string;
}
