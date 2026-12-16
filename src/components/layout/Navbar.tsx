import { X, Search, ShoppingCart, Menu, Bell, MapPin, Sprout } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useCart } from '@/context/CartContext';
import { useAuth } from '@/context/AuthContext';

const PUBLIC_LINKS = [
  { to: '/shop', label: 'Shop' },
  { to: '/categories', label: 'Categories' },
  { to: '/farmers', label: 'Nearby Farmers' },
  { to: '/harvest-rescue', label: 'Harvest Rescue' },
  { to: '/about', label: 'About Us' },
  { to: '/contact', label: 'Contact' },
];

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link to="/" className="brand-lockup flex items-center gap-2.5">
      <span className="brand-mark flex h-10 w-10 items-center justify-center rounded-2xl text-white">
        <Sprout size={20} />
      </span>
      <span className={`font-display text-[21px] font-extrabold tracking-tight ${light ? 'text-white' : 'text-primary-900'}`}>
        Farm<span className={light ? 'text-accent' : 'text-primary-600'}>Connect</span>
      </span>
    </Link>
  );
}

export default function Navbar() {
  const { count } = useCart();
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');

  const doSearch = (e: FormEvent) => {
    e.preventDefault();
    navigate(`/shop?q=${encodeURIComponent(query)}`);
    setSearchOpen(false);
    setOpen(false);
  };

  const dashboardPath = user
    ? user.role === 'farmer' ? '/farmer/dashboard'
      : user.role === 'admin' ? '/admin/dashboard'
        : user.role === 'delivery' ? '/delivery/dashboard' : '/customer/dashboard'
    : '/login';
  const notificationsPath = user?.role === 'customer' ? '/customer/notifications' : null;

  return (
    <header className="site-header sticky top-0 z-40">
      <div className="site-nav-main">
        <div className="container-app flex min-h-[82px] items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3 xl:gap-8">
          <Logo />
          <nav className="hidden items-center gap-1 lg:flex">
            {PUBLIC_LINKS.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                className={({ isActive }) =>
                  `site-nav-link ${isActive ? 'site-nav-link--active' : ''} ${
                    l.to === '/harvest-rescue' ? 'site-nav-link--rescue' : ''
                  }`
                }
              >
                {l.label}
                {l.to === '/harvest-rescue' && <span className="nav-new-dot" aria-label="Special deals" />}
              </NavLink>
            ))}
          </nav>
          </div>

        <div className="flex shrink-0 items-center gap-1 sm:gap-1.5">
          <button
            onClick={() => setSearchOpen((s) => !s)}
            aria-label="Search products"
            aria-expanded={searchOpen}
            aria-controls="site-search-panel"
            className="nav-icon-button max-[360px]:hidden"
          >
            {searchOpen ? <X size={20} /> : <Search size={20} />}
          </button>
          <Link to="/cart" aria-label="Shopping cart"
            className="nav-icon-button relative">
            <ShoppingCart size={19} />
            {count > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-accent px-1 text-[10px] font-bold text-primary-950">
                {count}
              </span>
            )}
          </Link>
          {notificationsPath && (
            <Link to={notificationsPath} aria-label="Notifications" className="nav-icon-button nav-notification-button relative hidden sm:inline-flex">
              <Bell size={18} />
              <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-accent" />
            </Link>
          )}
          {user ? (
            <div className="hidden items-center gap-2 sm:flex">
              <Link to={dashboardPath} className="btn-primary nav-account-button !px-3 !py-2 text-sm">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/20 text-xs font-bold">
                  {user.name.charAt(0)}
                </span>
                <span className="hidden xl:inline">Dashboard</span>
              </Link>
              <span className="hidden xl:inline-flex">
                <button onClick={logout} className="button-quiet-danger text-sm">Logout</button>
              </span>
            </div>
          ) : (
            <div className="hidden items-center gap-2 sm:flex">
              <Link to="/login" className="nav-signin">Sign in</Link>
              <Link to="/register" className="btn-primary nav-join-button !px-4 !py-2.5 text-sm">Join free</Link>
            </div>
          )}
          <button onClick={() => setOpen((o) => !o)} aria-label="Menu"
            aria-expanded={open}
            aria-controls="mobile-nav-panel"
            className="nav-icon-button lg:hidden">
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
        </div>
      </div>

      {searchOpen && (
        <form id="site-search-panel" onSubmit={doSearch} className="nav-search-panel">
          <div className="container-app flex items-center gap-2 py-3">
            <Search size={18} className="text-gray-400" />
            <input
              autoFocus value={query} onChange={(e) => setQuery(e.target.value)}
              placeholder="Search tomatoes, apples, honey, farmers…"
              className="w-full bg-transparent text-sm outline-none"
            />
            <button className="btn-primary !px-4 !py-1.5 text-sm">Search</button>
          </div>
        </form>
      )}

      {open && (
        <div id="mobile-nav-panel" className="nav-mobile-panel lg:hidden">
          <nav className="container-app flex flex-col py-3">
            {PUBLIC_LINKS.map((l) => (
              <NavLink key={l.to} to={l.to} onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `mobile-nav-link ${isActive ? 'mobile-nav-link--active' : ''}`
                }>
                {l.label}
              </NavLink>
            ))}
            <div className="mt-3 flex gap-2 border-t border-gray-100 pt-3">
              {user ? (
                <>
                  <Link to={dashboardPath} className="btn-primary flex-1 !py-2 text-sm">My Dashboard</Link>
                  <button onClick={() => { logout(); setOpen(false); }} className="btn-secondary !py-2 text-sm">Logout</button>
                </>
              ) : (
                <>
                  <Link to="/login" onClick={() => setOpen(false)} className="btn-secondary flex-1 !py-2 text-sm">Login</Link>
                  <Link to="/register" onClick={() => setOpen(false)} className="btn-primary flex-1 !py-2 text-sm">Join free</Link>
                </>
              )}
            </div>
            <p className="mt-3 flex items-center gap-1.5 px-3 text-xs text-gray-500">
              <MapPin size={12} /> Serving all 7 provinces of Nepal
            </p>
          </nav>
        </div>
      )}
    </header>
  );
}
