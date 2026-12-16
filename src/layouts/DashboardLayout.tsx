import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useEffect, type ReactNode } from 'react';
import { LayoutDashboard, LogOut } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { Logo } from '@/components/layout/Navbar';
import { Navigate } from 'react-router-dom';

export interface NavItem { to: string; label: string; icon: ReactNode }

const ROLE_HOME: Record<string, string> = {
  customer: '/customer/dashboard', farmer: '/farmer/dashboard',
  admin: '/admin/dashboard', delivery: '/delivery/dashboard',
};

export default function DashboardLayout({ nav, role }: { nav: NavItem[]; role: string }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => { window.scrollTo(0, 0); }, [navigate]);

  if (!user) return <Navigate to="/login" replace />;
  if (user.role !== role) return <Navigate to={ROLE_HOME[user.role]} replace />;

  return (
    <div className="flex min-h-screen bg-cream">
      <aside className="fixed inset-y-0 left-0 z-30 flex w-64 flex-col border-r border-primary-100 bg-white max-lg:hidden">
        <div className="flex h-16 items-center border-b border-primary-100 px-5">
          <Logo />
        </div>
        <nav className="flex-1 space-y-1 overflow-y-auto p-4">
          {nav.map((item) => (
            <NavLink key={item.to} to={item.to}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-xl px-4 py-2.5 text-sm font-medium transition-colors ${
                  isActive ? 'bg-primary-700 text-white shadow' : 'text-gray-600 hover:bg-primary-50 hover:text-primary-800'
                }`
              }>
              {item.icon}
              {item.label}
            </NavLink>
          ))}
        </nav>
        <div className="border-t border-primary-100 p-4">
          <div className="mb-3 flex items-center gap-3 rounded-xl bg-primary-50 p-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary-700 font-bold text-white">
              {user.name.charAt(0)}
            </span>
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-gray-800">{user.name}</p>
              <p className="truncate text-xs capitalize text-gray-500">{user.role}</p>
            </div>
          </div>
          <button onClick={() => { logout(); navigate('/'); }}
            className="flex w-full items-center gap-3 rounded-xl px-4 py-2.5 text-sm font-medium text-gray-600 transition hover:bg-red-50 hover:text-red-600">
            <LogOut size={18} /> Sign out
          </button>
        </div>
      </aside>

      <div className="flex min-h-screen w-full flex-col lg:pl-64">
        <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-primary-100 bg-white/95 px-4 backdrop-blur lg:px-8">
          <div className="lg:hidden"><Logo /></div>
          <div className="ml-auto flex items-center gap-3">
            <NavLink to="/" className="hidden items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-gray-600 hover:bg-gray-100 sm:flex">
              <LayoutDashboard size={16} /> View marketplace
            </NavLink>
            <button onClick={() => { logout(); navigate('/'); }}
              className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-gray-600 hover:bg-red-50 hover:text-red-600 lg:hidden">
              <LogOut size={16} /> Logout
            </button>
          </div>
        </header>

        <div className="lg:hidden">
          <nav className="flex gap-1 overflow-x-auto border-b border-primary-100 bg-white px-3 py-2">
            {nav.map((item) => (
              <NavLink key={item.to} to={item.to}
                className={({ isActive }) =>
                  `flex shrink-0 items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-medium ${
                    isActive ? 'bg-primary-700 text-white' : 'bg-gray-50 text-gray-600'
                  }`
                }>
                {item.icon}
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>

        <main className="flex-1 p-4 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
