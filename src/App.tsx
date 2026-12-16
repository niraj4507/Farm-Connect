import { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from '@/context/AuthContext';
import { CartProvider } from '@/context/CartContext';
import PublicLayout from '@/layouts/PublicLayout';
import DashboardLayout from '@/layouts/DashboardLayout';
import { Spinner } from '@/components/ui/Shared';

const Home = lazy(() => import('@/pages/public/Home'));
const Shop = lazy(() => import('@/pages/public/Shop'));
const ProductDetails = lazy(() => import('@/pages/public/ProductDetails'));
const Categories = lazy(() => import('@/pages/public/Categories'));
const Farmers = lazy(() => import('@/pages/public/Farmers'));
const FarmerProfilePage = lazy(() => import('@/pages/public/FarmerProfile'));
const HarvestRescue = lazy(() => import('@/pages/public/HarvestRescue'));
const About = lazy(() => import('@/pages/public/About'));
const Contact = lazy(() => import('@/pages/public/Contact'));
const Login = lazy(() => import('@/pages/public/Login'));
const AdminLogin = lazy(() => import('@/pages/admin/AdminLogin'));
const Register = lazy(() => import('@/pages/public/Register'));
const ForgotPassword = lazy(() => import('@/pages/public/ForgotPassword'));
const Privacy = lazy(() => import('@/pages/public/Privacy'));
const Terms = lazy(() => import('@/pages/public/Terms'));
const Cart = lazy(() => import('@/pages/customer/Cart'));
const Checkout = lazy(() => import('@/pages/customer/Checkout'));
const CustomerDashboard = lazy(() => import('@/pages/customer/CustomerDashboard'));
const CustomerOrders = lazy(() => import('@/pages/customer/CustomerOrders'));
const OrderTracking = lazy(() => import('@/pages/customer/OrderTracking'));
const Wishlist = lazy(() => import('@/pages/customer/Wishlist'));
const Profile = lazy(() => import('@/pages/customer/Profile'));
const Notifications = lazy(() => import('@/pages/customer/Notifications'));
const FarmerDashboard = lazy(() => import('@/pages/farmer/FarmerDashboard'));
const FarmerProducts = lazy(() => import('@/pages/farmer/FarmerProducts'));
const FarmerOrders = lazy(() => import('@/pages/farmer/FarmerOrders'));
const FarmerEarnings = lazy(() => import('@/pages/farmer/FarmerEarnings'));
const FarmerRescue = lazy(() => import('@/pages/farmer/FarmerRescue'));
const FarmerReviews = lazy(() => import('@/pages/farmer/FarmerReviews'));
const FarmerProfileMgmt = lazy(() => import('@/pages/farmer/FarmerProfileMgmt'));
const AdminDashboard = lazy(() => import('@/pages/admin/AdminDashboard'));
const AdminUsers = lazy(() => import('@/pages/admin/AdminUsers'));
const AdminVerification = lazy(() => import('@/pages/admin/AdminVerification'));
const AdminProducts = lazy(() => import('@/pages/admin/AdminProducts'));
const AdminOrders = lazy(() => import('@/pages/admin/AdminOrders'));
const AdminCategories = lazy(() => import('@/pages/admin/AdminCategories'));
const AdminComplaints = lazy(() => import('@/pages/admin/AdminComplaints'));
const AdminSettings = lazy(() => import('@/pages/admin/AdminSettings'));
const DeliveryDashboard = lazy(() => import('@/pages/delivery/DeliveryDashboard'));
const DeliveryAssignments = lazy(() => import('@/pages/delivery/DeliveryAssignments'));
const DeliveryHistory = lazy(() => import('@/pages/delivery/DeliveryHistory'));
const DeliveryEarnings = lazy(() => import('@/pages/delivery/DeliveryEarnings'));
const NotFound = lazy(() => import('@/pages/public/NotFound'));

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <CartProvider>
          <Suspense fallback={<Spinner />}>
            <Routes>
              <Route element={<PublicLayout />}>
                <Route path="/" element={<Home />} />
                <Route path="/shop" element={<Shop />} />
                <Route path="/product/:id" element={<ProductDetails />} />
                <Route path="/categories" element={<Categories />} />
                <Route path="/farmers" element={<Farmers />} />
                <Route path="/farmer/:id" element={<FarmerProfilePage />} />
                <Route path="/harvest-rescue" element={<HarvestRescue />} />
                <Route path="/about" element={<About />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/login" element={<Login />} />
                <Route path="/admin/login" element={<AdminLogin />} />
                <Route path="/register" element={<Register />} />
                <Route path="/forgot-password" element={<ForgotPassword />} />
                <Route path="/privacy" element={<Privacy />} />
                <Route path="/terms" element={<Terms />} />
                <Route path="/cart" element={<Cart />} />
                <Route path="/checkout" element={<Checkout />} />
                <Route path="/track" element={<OrderTracking />} />
                <Route path="/track/:code" element={<OrderTracking />} />
                <Route path="*" element={<NotFound />} />
              </Route>

              <Route element={<DashboardLayout role="customer" nav={[
                { to: '/customer/dashboard', label: 'Dashboard', icon: null },
                { to: '/customer/orders', label: 'My Orders', icon: null },
                { to: '/customer/wishlist', label: 'Wishlist', icon: null },
                { to: '/customer/profile', label: 'Profile & Addresses', icon: null },
                { to: '/customer/notifications', label: 'Notifications', icon: null },
              ]} />}>
                <Route path="/customer/dashboard" element={<CustomerDashboard />} />
                <Route path="/customer/orders" element={<CustomerOrders />} />
                <Route path="/customer/orders/:id" element={<OrderTracking />} />
                <Route path="/customer/wishlist" element={<Wishlist />} />
                <Route path="/customer/profile" element={<Profile />} />
                <Route path="/customer/notifications" element={<Notifications />} />
              </Route>

              <Route element={<DashboardLayout role="farmer" nav={[
                { to: '/farmer/dashboard', label: 'Dashboard', icon: null },
                { to: '/farmer/products', label: 'Products', icon: null },
                { to: '/farmer/orders', label: 'Orders', icon: null },
                { to: '/farmer/rescue', label: 'Harvest Rescue', icon: null },
                { to: '/farmer/earnings', label: 'Earnings', icon: null },
                { to: '/farmer/reviews', label: 'Reviews', icon: null },
                { to: '/farmer/profile', label: 'Farm Profile', icon: null },
              ]} />}>
                <Route path="/farmer/dashboard" element={<FarmerDashboard />} />
                <Route path="/farmer/products" element={<FarmerProducts />} />
                <Route path="/farmer/orders" element={<FarmerOrders />} />
                <Route path="/farmer/rescue" element={<FarmerRescue />} />
                <Route path="/farmer/earnings" element={<FarmerEarnings />} />
                <Route path="/farmer/reviews" element={<FarmerReviews />} />
                <Route path="/farmer/profile" element={<FarmerProfileMgmt />} />
              </Route>

              <Route element={<DashboardLayout role="admin" nav={[
                { to: '/admin/dashboard', label: 'Dashboard', icon: null },
                { to: '/admin/verification', label: 'Verification', icon: null },
                { to: '/admin/users', label: 'Users', icon: null },
                { to: '/admin/products', label: 'Product Approvals', icon: null },
                { to: '/admin/orders', label: 'Orders', icon: null },
                { to: '/admin/categories', label: 'Categories', icon: null },
                { to: '/admin/complaints', label: 'Complaints', icon: null },
                { to: '/admin/settings', label: 'Settings', icon: null },
              ]} />}>
                <Route path="/admin/dashboard" element={<AdminDashboard />} />
                <Route path="/admin/verification" element={<AdminVerification />} />
                <Route path="/admin/users" element={<AdminUsers />} />
                <Route path="/admin/products" element={<AdminProducts />} />
                <Route path="/admin/orders" element={<AdminOrders />} />
                <Route path="/admin/categories" element={<AdminCategories />} />
                <Route path="/admin/complaints" element={<AdminComplaints />} />
                <Route path="/admin/settings" element={<AdminSettings />} />
              </Route>

              <Route element={<DashboardLayout role="delivery" nav={[
                { to: '/delivery/dashboard', label: 'Dashboard', icon: null },
                { to: '/delivery/assignments', label: 'Assignments', icon: null },
                { to: '/delivery/history', label: 'History', icon: null },
                { to: '/delivery/earnings', label: 'Earnings', icon: null },
              ]} />}>
                <Route path="/delivery/dashboard" element={<DeliveryDashboard />} />
                <Route path="/delivery/assignments" element={<DeliveryAssignments />} />
                <Route path="/delivery/history" element={<DeliveryHistory />} />
                <Route path="/delivery/earnings" element={<DeliveryEarnings />} />
              </Route>
            </Routes>
          </Suspense>
        </CartProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}
