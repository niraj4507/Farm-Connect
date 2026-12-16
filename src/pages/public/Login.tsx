import { useState, type FormEvent } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ArrowLeft, Bike, Eye, EyeOff, Leaf, LockKeyhole, LogIn, ShieldCheck, ShoppingBasket, Sprout, ArrowUpRight } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { Logo } from '@/components/layout/Navbar';
import { HERO_IMAGES } from '@/data/seed';
import type { Role } from '@/types';

const DEMO_ACCOUNTS: { email: string; label: string; description: string; role: Role; tone: string; icon: typeof ShoppingBasket }[] = [
  { email: 'anjali@example.com', label: 'Customer', description: 'Explore the marketplace', role: 'customer', tone: 'customer', icon: ShoppingBasket },
  { email: 'farmer@farmconnect.com', label: 'Farmer', description: 'Manage a local farm', role: 'farmer', tone: 'farmer', icon: Sprout },
  { email: 'delivery@farmconnect.com', label: 'Delivery partner', description: 'View delivery assignments', role: 'delivery', tone: 'delivery', icon: Bike },
  { email: 'admin@farmconnect.com', label: 'Administrator', description: 'Manage the marketplace', role: 'admin', tone: 'admin', icon: ShieldCheck },
];

const ROLE_HOME: Record<Role, string> = {
  customer: '/customer/dashboard',
  farmer: '/farmer/dashboard',
  admin: '/admin/dashboard',
  delivery: '/delivery/dashboard',
};

export default function Login() {
  const { login, logout, user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const isAdminLogin = location.pathname === '/admin/login';
  const availableAccounts = isAdminLogin
    ? DEMO_ACCOUNTS.filter((account) => account.role === 'admin')
    : DEMO_ACCOUNTS.filter((account) => account.role !== 'admin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(true);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const doLogin = async (e?: FormEvent, overrideEmail?: string): Promise<void> => {
    e?.preventDefault();
    setError('');
    setBusy(true);
    try {
      const signedInUser = await login(overrideEmail ?? email, password || 'demo1234');
      if (isAdminLogin && signedInUser.role !== 'admin') {
        logout();
        setError('This account does not have administrator access. Use an admin account to continue.');
        return;
      }

      const from = (location.state as { from?: string } | null)?.from;
      navigate(isAdminLogin ? ROLE_HOME.admin : overrideEmail ? ROLE_HOME[signedInUser.role] : from ?? ROLE_HOME[signedInUser.role], {
        replace: true,
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not sign in. Please try again.');
    } finally {
      setBusy(false);
    }
  };

  if (user) {
    const wrongAdminAccount = isAdminLogin && user.role !== 'admin';
    return (
      <div className="container-app flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
        <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary-100 text-primary-700">
          {wrongAdminAccount ? <LockKeyhole size={24} /> : <ShieldCheck size={24} />}
        </span>
        <p className="mt-5 text-gray-600">
          {wrongAdminAccount
            ? `You are signed in as ${user.name}. Sign out to use an administrator account.`
            : `You are already signed in as ${user.name}.`}
        </p>
        {wrongAdminAccount ? (
          <button onClick={logout} className="btn-primary mt-5">Sign out</button>
        ) : (
          <Link to={ROLE_HOME[user.role]} className="btn-primary mt-5">Go to dashboard</Link>
        )}
      </div>
    );
  }

  return (
    <section className="auth-page auth-page--login">
      <div className="container-app py-8 sm:py-12">
        <div className="auth-card mx-auto grid w-full max-w-6xl overflow-hidden rounded-[34px] bg-white shadow-2xl lg:grid-cols-[0.95fr_1.05fr]">
          <aside className={`auth-story ${isAdminLogin ? 'auth-story--admin' : ''}`}>
            <img src={HERO_IMAGES.hero} alt="" className="auth-story-image" />
            <div className="auth-story-overlay" />
            <div className="relative z-10 flex h-full flex-col justify-between p-6 text-white sm:p-9 lg:p-10">
              <div className="hidden lg:block"><Logo light /></div>
              <div className="mt-auto lg:mt-0">
                <span className="auth-story-kicker">
                  {isAdminLogin ? <ShieldCheck size={14} /> : <Leaf size={14} />}
                  {isAdminLogin ? 'FarmConnect control room' : 'Good food, closer to home'}
                </span>
                <h2 className="mt-4 max-w-md font-display text-3xl font-bold leading-tight sm:text-4xl">
                  {isAdminLogin ? 'The people and farms behind every order.' : 'Your local harvest is waiting.'}
                </h2>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-white/80 sm:text-base">
                  {isAdminLogin
                    ? 'Sign in to review farms, care for the marketplace and keep everything running smoothly.'
                    : 'One account to find your favourite farms, follow seasonal picks and shop with confidence.'}
                </p>
              </div>
              <div className="mt-6 flex flex-wrap gap-2">
                <span className="auth-story-chip">Local growers</span>
                <span className="auth-story-chip">Season-led produce</span>
                <span className="auth-story-chip">Across Nepal</span>
              </div>
            </div>
          </aside>

          <div className="auth-form-panel p-6 sm:p-9 lg:p-10">
            <div className="mb-8 flex items-center justify-between gap-3">
              <div className="lg:hidden"><Logo /></div>
              <Link to="/" className="ml-auto inline-flex items-center gap-1.5 text-sm font-medium text-gray-500 transition hover:text-primary-800">
                <ArrowLeft size={15} /> Back to home
              </Link>
            </div>

            <span className="inline-flex items-center gap-2 rounded-full bg-primary-50 px-3 py-1.5 text-xs font-semibold uppercase tracking-wide text-primary-800">
              {isAdminLogin ? <ShieldCheck size={14} /> : <Leaf size={14} />}
              {isAdminLogin ? 'Administrator access' : 'Welcome to FarmConnect'}
            </span>
            <h1 className="mt-4 font-display text-4xl font-extrabold tracking-tight text-primary-950">
              {isAdminLogin ? 'Admin sign in' : 'Welcome back'}
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-gray-500">
              {isAdminLogin
                ? 'Sign in with your administrator account to open the control panel.'
                : 'Sign in to pick up where you left off and see what is fresh today.'}
            </p>

            <form onSubmit={doLogin} className="mt-7 space-y-4">
              <div>
                <label className="label" htmlFor="email">Email address</label>
                <input id="email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)}
                  className="input auth-input" placeholder="you@example.com" autoComplete="email" />
              </div>
              <div>
                <label className="label" htmlFor="password">Password</label>
                <div className="password-field">
                  <input id="password" type={showPassword ? 'text' : 'password'} required minLength={6} value={password}
                    onChange={(e) => setPassword(e.target.value)} className="input auth-input"
                    placeholder="Enter your password" autoComplete="current-password" />
                  <button type="button" className="password-toggle"
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    aria-pressed={showPassword} onClick={() => setShowPassword((visible) => !visible)}>
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>
              <div className="flex items-center justify-between gap-3 text-sm">
                <label className="flex items-center gap-2 text-gray-600">
                  <input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)}
                    className="h-4 w-4 rounded border-gray-300 text-primary-700 focus:ring-primary-500" />
                  Remember me
                </label>
                {!isAdminLogin && (
                  <Link to="/forgot-password" className="font-semibold text-primary-700 hover:text-primary-900 hover:underline">
                    Forgot password?
                  </Link>
                )}
              </div>
              {error && <p className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700" role="alert">{error}</p>}
              <button disabled={busy} className="btn-primary auth-submit w-full">
                {isAdminLogin ? <ShieldCheck size={17} /> : <LogIn size={17} />}
                {busy ? 'Signing in…' : isAdminLogin ? 'Continue to admin' : 'Sign in to FarmConnect'}
              </button>
            </form>

            <div className="auth-demo-panel mt-6">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold text-gray-800">Just exploring?</p>
                  <p className="mt-0.5 text-xs text-gray-500">Try a demo account in one click.</p>
                </div>
                <span className="rounded-full bg-primary-100 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-primary-800">Demo</span>
              </div>
              <div className="auth-demo-grid mt-3">
                {availableAccounts.map((account) => (
                  <button key={account.email} type="button" onClick={() => doLogin(undefined, account.email)}
                    className={`auth-demo-account auth-demo-account--${account.tone}`} disabled={busy}
                    aria-label={`Sign in as demo ${account.label}: ${account.email}`}>
                    <span className="auth-demo-icon"><account.icon size={19} strokeWidth={2.2} /></span>
                    <span className="auth-demo-copy">
                      <span className="auth-demo-label">{account.label}</span>
                      <span className="auth-demo-email">{account.email}</span>
                    </span>
                    <span className="auth-demo-action">{account.description}<ArrowUpRight size={14} /></span>
                  </button>
                ))}
              </div>
              <p className="mt-3 text-[11px] leading-relaxed text-gray-400">
                Demo sign-in uses sample accounts when the API is offline. Use a password with at least six characters.
              </p>
            </div>

            <div className="mt-6 border-t border-gray-100 pt-5 text-center text-sm text-gray-500">
              {isAdminLogin ? (
                <>Not an administrator? <Link to="/login" className="font-semibold text-primary-700 hover:underline">Go to regular sign in</Link></>
              ) : (
                <>New to FarmConnect? <Link to="/register" className="font-semibold text-primary-700 hover:underline">Create your account</Link></>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
