import { useState, type FormEvent } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { UserRound, Tractor, Truck, CheckCircle2, Eye, EyeOff, Upload, type LucideIcon } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { Logo } from '@/components/layout/Navbar';
import { PROVINCES, getDistricts, getMunicipalities } from '@/data/nepalLocations';
import { HERO_IMAGES } from '@/data/seed';
import type { DeliveryProfile, Role } from '@/types';

const ROLES: { id: Role; label: string; icon: LucideIcon; desc: string }[] = [
  { id: 'customer', label: 'Customer', icon: UserRound, desc: 'Buy fresh from farms' },
  { id: 'farmer', label: 'Farmer', icon: Tractor, desc: 'Sell your produce' },
  { id: 'delivery', label: 'Delivery Partner', icon: Truck, desc: 'Deliver & earn' },
];

export default function Register() {
  const [params] = useSearchParams();
  const { register } = useAuth();
  const navigate = useNavigate();
  const requestedRole = params.get('role');
  const initialRole: Role = requestedRole === 'farmer' || requestedRole === 'delivery' ? requestedRole : 'customer';
  const [role, setRole] = useState<Role>(initialRole);
  const [vehicleType, setVehicleType] = useState<DeliveryProfile['vehicleType']>('motorcycle');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [form, setForm] = useState({
    name: '', email: '', phone: '', password: '', confirm: '',
    farmName: '', farmDescription: '', province: '', district: '', municipality: '',
    vehicleNumber: '',
  });
  const [docName, setDocName] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const set = (k: string, v: string) => setForm((f) => ({ ...f, [k]: v }));

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    if (form.password !== form.confirm) return setError('Passwords do not match.');
    if (form.password.length < 6) return setError('Password must be at least 6 characters.');
    if (role !== 'customer' && !docName) return setError('Please attach the required verification document.');
    setBusy(true);
    try {
      const u = await register({
        name: form.name, email: form.email, phone: form.phone, password: form.password, role,
        farmName: form.farmName || undefined, farmDescription: form.farmDescription || undefined,
        province: form.province || undefined, district: form.district || undefined,
        municipality: form.municipality || undefined,
        vehicleType, vehicleNumber: form.vehicleNumber || undefined,
      });
      navigate(role === 'customer' ? '/customer/dashboard' : '/', {
        state: { justRegistered: u.role !== 'customer' },
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Registration failed.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <section className="auth-page auth-page--register">
      <div className="container-app py-8 sm:py-12">
      <div className="auth-register-card mx-auto max-w-4xl overflow-hidden rounded-[30px] bg-white shadow-2xl">
        <div className="register-story">
          <img src={HERO_IMAGES.hero} alt="" className="auth-story-image" />
          <div className="auth-story-overlay" />
          <div className="relative z-10 flex min-h-[220px] flex-col justify-between p-6 text-white sm:p-8">
            <div className="flex items-center justify-between gap-4">
              <Logo light />
              <Link to="/login" className="text-sm font-semibold text-white/85 transition hover:text-white">Sign in</Link>
            </div>
            <div className="mt-8 max-w-xl">
              <span className="auth-story-kicker"><CheckCircle2 size={14} /> A marketplace with a human touch</span>
              <h2 className="mt-3 font-display text-2xl font-bold sm:text-3xl">Find your place in the local food story.</h2>
              <p className="mt-2 max-w-lg text-sm leading-relaxed text-white/80">
                Shop your neighbourhood harvest, grow your farm business or help bring local food to more homes.
              </p>
            </div>
          </div>
        </div>
        <div className="mx-auto max-w-2xl px-5 py-7 sm:px-8 sm:py-9">
        <h1 className="font-display text-2xl font-bold text-primary-950 sm:text-3xl">Create your account</h1>
        <p className="mt-2 text-sm leading-relaxed text-gray-500">Choose how you would like to take part. You can update your profile later.</p>

        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
          {ROLES.map((r) => (
            <button key={r.id} type="button" onClick={() => setRole(r.id)}
              aria-pressed={role === r.id}
              className={`role-option card flex items-center gap-3 p-4 text-left transition sm:flex-col sm:items-center sm:text-center ${
                role === r.id ? 'role-option--active ring-2 ring-primary-700' : 'hover:shadow-card-hover'
              }`}>
              <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${role === r.id ? 'bg-primary-700 text-white' : 'bg-primary-50 text-primary-600'}`}>
                <r.icon size={20} />
              </span>
              <span>
                <span className="block text-sm font-semibold text-gray-800">{r.label}</span>
                <span className="mt-0.5 block text-xs text-gray-500">{r.desc}</span>
              </span>
            </button>
          ))}
        </div>

        <form onSubmit={submit} className="card mt-6 space-y-5 p-6 sm:p-8">
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className="label" htmlFor="rname">Full name</label>
              <input id="rname" required className="input" value={form.name} onChange={(e) => set('name', e.target.value)} placeholder="e.g. Ram Bahadur Tamang" />
            </div>
            <div>
              <label className="label" htmlFor="rphone">Phone</label>
              <input id="rphone" required pattern="98[0-9]{8}|[0-9]{10}" className="input" value={form.phone}
                onChange={(e) => set('phone', e.target.value)} placeholder="98XXXXXXXX" />
            </div>
          </div>
          <div>
            <label className="label" htmlFor="remail">Email</label>
            <input id="remail" type="email" required className="input" value={form.email} onChange={(e) => set('email', e.target.value)} placeholder="you@example.com" />
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className="label" htmlFor="rpass">Password</label>
              <div className="password-field">
                <input id="rpass" type={showPassword ? 'text' : 'password'} required minLength={6} className="input"
                  value={form.password} onChange={(e) => set('password', e.target.value)}
                  placeholder="At least 6 characters" />
                <button type="button" className="password-toggle"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  aria-pressed={showPassword} onClick={() => setShowPassword((visible) => !visible)}>
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>
            <div>
              <label className="label" htmlFor="rconfirm">Confirm password</label>
              <div className="password-field">
                <input id="rconfirm" type={showConfirmPassword ? 'text' : 'password'} required className="input"
                  value={form.confirm} onChange={(e) => set('confirm', e.target.value)}
                  placeholder="Repeat password" />
                <button type="button" className="password-toggle"
                  aria-label={showConfirmPassword ? 'Hide confirm password' : 'Show confirm password'}
                  aria-pressed={showConfirmPassword}
                  onClick={() => setShowConfirmPassword((visible) => !visible)}>
                  {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>
          </div>

          {role === 'farmer' && (
            <>
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="label" htmlFor="rfarm">Farm name</label>
                  <input id="rfarm" required className="input" value={form.farmName} onChange={(e) => set('farmName', e.target.value)} placeholder="e.g. Green Valley Farms" />
                </div>
                <div>
                  <label className="label" htmlFor="rfarmprov">Farm province</label>
                  <select id="rfarmprov" required className="input" value={form.province}
                    onChange={(e) => { set('province', e.target.value); set('district', ''); set('municipality', ''); }}>
                    <option value="">Select province</option>
                    {PROVINCES.map((p) => <option key={p} value={p}>{p}</option>)}
                  </select>
                </div>
              </div>
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="label" htmlFor="rfarmdist">District</label>
                  <select id="rfarmdist" required className="input" value={form.district} disabled={!form.province}
                    onChange={(e) => { set('district', e.target.value); set('municipality', ''); }}>
                    <option value="">{form.province ? 'Select district' : 'Select province first'}</option>
                    {getDistricts(form.province).map((d) => <option key={d} value={d}>{d}</option>)}
                  </select>
                </div>
                <div>
                  <label className="label" htmlFor="rfarmmun">Municipality</label>
                  <select id="rfarmmun" required className="input" value={form.municipality} disabled={!form.district}
                    onChange={(e) => set('municipality', e.target.value)}>
                    <option value="">{form.district ? 'Select municipality' : 'Select district first'}</option>
                    {getMunicipalities(form.province, form.district).map((m) => <option key={m} value={m}>{m}</option>)}
                  </select>
                </div>
              </div>
              <div>
                <label className="label" htmlFor="rfarmdesc">Farm description</label>
                <textarea id="rfarmdesc" rows={3} className="input resize-none" value={form.farmDescription}
                  onChange={(e) => set('farmDescription', e.target.value)}
                  placeholder="Tell customers what you grow and what makes your farm special" />
              </div>
              <div>
                <span className="label">Citizenship / identity document</span>
                <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-dashed border-gray-300 p-4 text-sm text-gray-500 hover:border-primary-400">
                  <Upload size={18} className="text-primary-600" />
                  {docName || 'Attach a photo of your citizenship or farm registration'}
                  <input type="file" accept="image/*,.pdf" className="hidden"
                    onChange={(e) => setDocName(e.target.files?.[0]?.name ?? '')} />
                </label>
                <p className="mt-1.5 text-xs text-gray-400">Farmers remain pending until an admin verifies the farm.</p>
              </div>
            </>
          )}

          {role === 'delivery' && (
            <>
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="label" htmlFor="rvehicle">Vehicle type</label>
                  <select id="rvehicle" className="input" value={vehicleType}
                    onChange={(e) => setVehicleType(e.target.value as DeliveryProfile['vehicleType'])}>
                    <option value="bicycle">Bicycle</option>
                    <option value="motorcycle">Motorcycle</option>
                    <option value="scooter">Scooter</option>
                    <option value="tempo">Tempo</option>
                    <option value="truck">Mini truck</option>
                  </select>
                </div>
                <div>
                  <label className="label" htmlFor="rvehnum">Vehicle registration no.</label>
                  <input id="rvehnum" required className="input" value={form.vehicleNumber}
                    onChange={(e) => set('vehicleNumber', e.target.value)} placeholder="BA 2 PA 1234" />
                </div>
              </div>
              <div>
                <span className="label">Driving licence</span>
                <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-dashed border-gray-300 p-4 text-sm text-gray-500 hover:border-primary-400">
                  <Upload size={18} className="text-primary-600" />
                  {docName || 'Attach a photo of your driving licence'}
                  <input type="file" accept="image/*,.pdf" className="hidden"
                    onChange={(e) => setDocName(e.target.files?.[0]?.name ?? '')} />
                </label>
                <p className="mt-1.5 text-xs text-gray-400">Delivery partners remain pending until an admin verifies the licence.</p>
              </div>
            </>
          )}

          {error && <p className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700" role="alert">{error}</p>}

          <button disabled={busy} className="btn-primary w-full">
            {busy ? 'Creating account…' : role === 'customer' ? 'Create customer account' : 'Submit for verification'}
          </button>

          {role !== 'customer' && (
            <p className="flex items-center gap-2 rounded-xl bg-amber-50 px-4 py-3 text-xs text-amber-800">
              <CheckCircle2 size={14} /> After approval you will sign in and land on your {role} dashboard.
            </p>
          )}
        </form>

        <p className="mt-6 text-center text-sm text-gray-500">
          Already have an account? <Link to="/login" className="font-semibold text-primary-700 hover:underline">Sign in</Link>
        </p>
        </div>
      </div>
      </div>
    </section>
  );
}
