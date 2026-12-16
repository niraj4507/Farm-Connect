import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, Eye, EyeOff, LogIn, ShieldCheck } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { Logo } from '@/components/layout/Navbar';
import { HERO_IMAGES } from '@/data/seed';

export default function AdminLogin() {
  const { login, logout, user } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(true);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const doLogin = async (e?: FormEvent, loginEmail = email) => {
    e?.preventDefault();
    setError('');
    setBusy(true);
    try {
      const signedInUser = await login(loginEmail, password || 'demo1234');
      if (signedInUser.role !== 'admin') {
        logout();
        setError('This account does not have administrator access.');
        return;
      }
      navigate('/admin/dashboard', { replace: true });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not sign in. Please try again.');
    } finally {
      setBusy(false);
    }
  };

  if (user) {
    return (
      <div className="container-app flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
        <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary-100 text-primary-700">
          <ShieldCheck size={24} />
        </span>
        <p className="mt-5 text-gray-600">
          {user.role === 'admin'
            ? `You are already signed in as ${user.name}.`
            : 'This account cannot open this page. Sign out to continue.'}
        </p>
        {user.role === 'admin' ? (
          <Link to="/admin/dashboard" className="btn-primary mt-5">Go to dashboard</Link>
        ) : (
          <button onClick={logout} className="btn-primary mt-5">Sign out</button>
        )}
      </div>
    );
  }

  return (
    <section className="auth-page auth-page--login">
      <div className="container-app py-8 sm:py-12">
        <div className="auth-card mx-auto grid w-full max-w-6xl overflow-hidden rounded-[34px] bg-white shadow-2xl lg:grid-cols-[0.95fr_1.05fr]">
          <aside className="auth-story auth-story--admin">
            <img src={HERO_IMAGES.hero} alt="" className="auth-story-image" />
            <div className="auth-story-overlay" />
            <div className="relative z-10 flex h-full flex-col justify-between p-6 text-white sm:p-9 lg:p-10">
              <div className="hidden lg:block"><Logo light /></div>
              <div className="mt-auto lg:mt-0">
                <span className="auth-story-kicker"><ShieldCheck size={14} /> FarmConnect control room</span>
                <h2 className="mt-4 max-w-md font-display text-3xl font-bold leading-tight sm:text-4xl">
                  The people and farms behind every order.
                </h2>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-white/80 sm:text-base">
                  Sign in to review farms, care for the marketplace and keep everything running smoothly.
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
              <ShieldCheck size={14} /> Administrator access
            </span>
            <h1 className="mt-4 font-display text-4xl font-extrabold tracking-tight text-primary-950">Admin sign in</h1>
            <p className="mt-2 text-sm leading-relaxed text-gray-500">
              Sign in with your administrator account to open the control panel.
            </p>

            <form onSubmit={doLogin} className="mt-7 space-y-4">
              <div>
                <label className="label" htmlFor="admin-email">Email address</label>
                <input id="admin-email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)}
                  className="input auth-input" placeholder="you@example.com" autoComplete="email" />
              </div>
              <div>
                <label className="label" htmlFor="admin-password">Password</label>
                <div className="password-field">
                  <input id="admin-password" type={showPassword ? 'text' : 'password'} required minLength={6} value={password}
                    onChange={(e) => setPassword(e.target.value)} className="input auth-input"
                    placeholder="Enter your password" autoComplete="current-password" />
                  <button type="button" className="password-toggle"
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    aria-pressed={showPassword} onClick={() => setShowPassword((visible) => !visible)}>
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>
              <label className="flex items-center gap-2 text-sm text-gray-600">
                <input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)}
                  className="h-4 w-4 rounded border-gray-300 text-primary-700 focus:ring-primary-500" />
                Remember me
              </label>
              {error && <p className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700" role="alert">{error}</p>}
              <button disabled={busy} className="btn-primary auth-submit w-full">
                <LogIn size={17} /> {busy ? 'Signing in…' : 'Continue to admin'}
              </button>
            </form>

            <div className="auth-demo-panel mt-6">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold text-gray-800">Demo administrator</p>
                  <p className="mt-0.5 text-xs text-gray-500">Open the control panel with sample data.</p>
                </div>
                <span className="rounded-full bg-primary-100 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-primary-800">Demo</span>
              </div>
              <button type="button" onClick={(e) => { e.preventDefault(); void doLogin(undefined, 'admin@farmconnect.com'); }}
                className="auth-demo-account auth-demo-account--admin mt-3 w-full" disabled={busy}
                aria-label="Sign in as demo Administrator">
                <span className="auth-demo-icon"><ShieldCheck size={19} strokeWidth={2.2} /></span>
                <span className="auth-demo-copy">
                  <span className="auth-demo-label">Administrator</span>
                  <span className="auth-demo-email">admin@farmconnect.com</span>
                </span>
                <span className="auth-demo-action">Continue<ArrowUpRight size={14} /></span>
              </button>
              <p className="mt-3 text-[11px] leading-relaxed text-gray-400">
                Demo sign-in uses sample accounts when the API is offline. Use a password with at least six characters.
              </p>
            </div>

            <div className="mt-6 border-t border-gray-100 pt-5 text-center text-sm text-gray-500">
              Not using this account? <Link to="/login" className="font-semibold text-primary-700 hover:underline">Go to regular sign in</Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
