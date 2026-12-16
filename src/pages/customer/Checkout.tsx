import { useEffect, useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { Banknote, Wallet, Landmark, Smartphone, ShieldCheck, CheckCircle2, type LucideIcon } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { useAuth } from '@/context/AuthContext';
import { miscApi, orderApi } from '@/services/api';
import type { Address, Order, PaymentMethod } from '@/types';
import { PROVINCES, getDistricts, getMunicipalities } from '@/data/nepalLocations';
import { fmtNpr } from '@/utils/format';
import { EmptyState, Spinner } from '@/components/ui/Shared';
import { Link } from 'react-router-dom';

const PAYMENTS: { id: PaymentMethod; label: string; icon: LucideIcon; note: string }[] = [
  { id: 'esewa', label: 'eSewa', icon: Wallet, note: 'Pay online via eSewa wallet' },
  { id: 'khalti', label: 'Khalti', icon: Smartphone, note: 'Pay online via Khalti wallet' },
  { id: 'bank', label: 'Bank Transfer', icon: Landmark, note: 'Direct deposit / Fonepay' },
  { id: 'cod', label: 'Cash on Delivery', icon: Banknote, note: 'Pay the delivery partner in cash' },
];

export default function Checkout() {
  const { items, subtotal, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [addresses, setAddresses] = useState<Address[] | null>(null);
  const [selectedId, setSelectedId] = useState('');
  const [addingNew, setAddingNew] = useState(false);
  const [payment, setPayment] = useState<PaymentMethod>('esewa');
  const [placing, setPlacing] = useState(false);
  const [error, setError] = useState('');
  const [placed, setPlaced] = useState<Order | null>(null);
  const [newAddr, setNewAddr] = useState({
    label: 'Home', fullName: '', phone: '', province: '', district: '', municipality: '', ward: 1, street: '',
  });

  useEffect(() => {
    miscApi.addresses().then((a) => {
      setAddresses(a);
      setSelectedId(a.find((x) => x.isDefault)?.id ?? a[0]?.id ?? '');
    }).catch(() => setAddresses([]));
  }, []);

  if (items.length === 0 && !placed) {
    return (
      <div className="container-app py-12">
        <EmptyState icon={<ShieldCheck size={26} />} title="Nothing to check out"
          body="Your cart is empty. Add some fresh produce first."
          action={<Link to="/shop" className="btn-primary">Go to shop</Link>} />
      </div>
    );
  }

  if (!addresses) return <div className="container-app py-16"><Spinner label="Preparing checkout…" /></div>;

  const selected = addresses.find((a) => a.id === selectedId);
  const perFarmGroups = new Set(items.map((i) => i.farmerId)).size;
  const deliveryCharge = 120 * perFarmGroups;
  const total = subtotal + deliveryCharge;

  const saveNewAddress = async (e: FormEvent) => {
    e.preventDefault();
    try {
      const saved = await miscApi.saveAddress({ ...newAddr, isDefault: addresses.length === 0 });
      setAddresses((prev) => [...(prev ?? []), saved]);
      setSelectedId(saved.id);
      setAddingNew(false);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Could not save the address.');
    }
  };

  const placeOrder = async () => {
    if (!selected) return setError('Please select or add a delivery address.');
    if (!user) { navigate('/login', { state: { from: '/checkout' } }); return; }
    setError('');
    setPlacing(true);
    try {
      const order = await orderApi.place({ items, address: selected, paymentMethod: payment, deliveryCharge });
      clearCart();
      setPlaced(order);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Could not place the order.');
    } finally {
      setPlacing(false);
    }
  };

  if (placed) {
    return (
      <div className="container-app max-w-2xl py-14">
        <div className="card p-8 text-center sm:p-12">
          <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-primary-100 text-primary-700">
            <CheckCircle2 size={30} />
          </span>
          <h1 className="mt-4 font-display text-2xl font-bold text-primary-900">Order placed successfully!</h1>
          <p className="mt-2 text-gray-500">
            Order <strong className="text-gray-800">{placed.code}</strong> · Total {fmtNpr(placed.total)}
            {placed.paymentMethod === 'cod' ? ' (pay on delivery)' : ' (online payment)'}
          </p>
          <p className="mt-4 rounded-xl bg-primary-50 px-4 py-3 text-sm text-primary-900">
            Your delivery OTP is <strong className="tracking-widest">{placed.deliveryOtp}</strong>. Share it with the
            delivery partner only when you receive the order.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button onClick={() => navigate(`/customer/orders/${placed.id}`)} className="btn-primary">Track order</button>
            <button onClick={() => navigate('/shop')} className="btn-secondary">Continue shopping</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container-app py-10">
      <h1 className="font-display text-3xl font-bold text-primary-900">Checkout</h1>
      <div className="mt-8 grid gap-8 lg:grid-cols-5">
        <div className="space-y-6 lg:col-span-3">
          {/* Address */}
          <section className="card p-6">
            <h2 className="font-semibold text-gray-900">1. Delivery address</h2>
            <div className="mt-4 space-y-3">
              {addresses.map((a) => (
                <label key={a.id}
                  className={`flex cursor-pointer items-start gap-3 rounded-xl border p-4 transition ${
                    selectedId === a.id ? 'border-primary-600 bg-primary-50' : 'border-gray-200 hover:border-primary-300'
                  }`}>
                  <input type="radio" name="address" checked={selectedId === a.id} onChange={() => setSelectedId(a.id)}
                    className="mt-1 h-4 w-4 text-primary-700" />
                  <div className="text-sm">
                    <p className="font-semibold text-gray-900">{a.label} · {a.fullName}</p>
                    <p className="text-gray-600">
                      {a.street ? `${a.street}, ` : ''}{a.municipality}, Ward {a.ward}, {a.district}, {a.province}
                    </p>
                    <p className="text-gray-400">Phone: {a.phone}</p>
                  </div>
                </label>
              ))}
              <button type="button" onClick={() => setAddingNew((s) => !s)} className="btn-secondary !py-2 text-sm">
                {addingNew ? 'Cancel' : '+ Add new address'}
              </button>
            </div>

            {addingNew && (
              <form onSubmit={saveNewAddress} className="mt-4 space-y-4 rounded-xl bg-gray-50 p-4">
                <div className="grid gap-4 sm:grid-cols-3">
                  <div>
                    <label className="label" htmlFor="alabel">Label</label>
                    <input id="alabel" className="input" value={newAddr.label} onChange={(e) => setNewAddr({ ...newAddr, label: e.target.value })} />
                  </div>
                  <div>
                    <label className="label" htmlFor="aname">Full name</label>
                    <input id="aname" required className="input" value={newAddr.fullName} onChange={(e) => setNewAddr({ ...newAddr, fullName: e.target.value })} />
                  </div>
                  <div>
                    <label className="label" htmlFor="aphone">Phone</label>
                    <input id="aphone" required pattern="98[0-9]{8}|[0-9]{10}" className="input" value={newAddr.phone}
                      onChange={(e) => setNewAddr({ ...newAddr, phone: e.target.value })} placeholder="98XXXXXXXX" />
                  </div>
                </div>
                <div className="grid gap-4 sm:grid-cols-3">
                  <div>
                    <label className="label" htmlFor="aprov">Province</label>
                    <select id="aprov" required className="input" value={newAddr.province}
                      onChange={(e) => setNewAddr({ ...newAddr, province: e.target.value, district: '', municipality: '' })}>
                      <option value="">Select</option>
                      {PROVINCES.map((p) => <option key={p} value={p}>{p}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="label" htmlFor="adist">District</label>
                    <select id="adist" required className="input" value={newAddr.district} disabled={!newAddr.province}
                      onChange={(e) => setNewAddr({ ...newAddr, district: e.target.value, municipality: '' })}>
                      <option value="">{newAddr.province ? 'Select' : 'Province first'}</option>
                      {getDistricts(newAddr.province).map((d) => <option key={d} value={d}>{d}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="label" htmlFor="amun">Municipality</label>
                    <select id="amun" required className="input" value={newAddr.municipality} disabled={!newAddr.district}
                      onChange={(e) => setNewAddr({ ...newAddr, municipality: e.target.value })}>
                      <option value="">{newAddr.district ? 'Select' : 'District first'}</option>
                      {getMunicipalities(newAddr.province, newAddr.district).map((m) => <option key={m} value={m}>{m}</option>)}
                    </select>
                  </div>
                </div>
                <div className="grid gap-4 sm:grid-cols-3">
                  <div>
                    <label className="label" htmlFor="award">Ward no.</label>
                    <input id="award" type="number" min={1} max={35} required className="input" value={newAddr.ward}
                      onChange={(e) => setNewAddr({ ...newAddr, ward: Number(e.target.value) })} />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="label" htmlFor="astreet">Street / landmark</label>
                    <input id="astreet" className="input" value={newAddr.street}
                      onChange={(e) => setNewAddr({ ...newAddr, street: e.target.value })} placeholder="e.g. Near Kalimati temple" />
                  </div>
                </div>
                <button className="btn-primary !py-2 text-sm">Save address</button>
              </form>
            )}
          </section>

          {/* Payment */}
          <section className="card p-6">
            <h2 className="font-semibold text-gray-900">2. Payment method</h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {PAYMENTS.map((p) => (
                <label key={p.id}
                  className={`flex cursor-pointer items-center gap-3 rounded-xl border p-4 transition ${
                    payment === p.id ? 'border-primary-600 bg-primary-50' : 'border-gray-200 hover:border-primary-300'
                  }`}>
                  <input type="radio" name="payment" checked={payment === p.id} onChange={() => setPayment(p.id)} className="h-4 w-4 text-primary-700" />
                  <p.icon size={20} className="text-primary-700" />
                  <div>
                    <p className="text-sm font-semibold text-gray-900">{p.label}</p>
                    <p className="text-xs text-gray-500">{p.note}</p>
                  </div>
                </label>
              ))}
            </div>
            <p className="mt-3 text-xs text-gray-400">
              <ShieldCheck size={12} className="mr-1 inline" />
              Online payments run in development simulation mode. Real eSewa/Khalti credentials are verified on the
              backend before any payment is marked paid.
            </p>
          </section>
        </div>

        {/* Summary */}
        <div className="lg:col-span-2">
          <div className="card sticky top-24 p-6">
            <h2 className="font-semibold text-gray-900">3. Review & confirm</h2>
            <div className="mt-4 max-h-52 space-y-3 overflow-y-auto pr-1">
              {items.map((i) => (
                <div key={i.productId} className="flex items-center gap-3 text-sm">
                  <img src={i.image} alt="" className="h-11 w-11 rounded-lg object-cover" />
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-medium text-gray-800">{i.name}</p>
                    <p className="text-xs text-gray-500">{i.quantity} {i.unit} × {fmtNpr(i.price)}</p>
                  </div>
                  <p className="font-medium">{fmtNpr(i.price * i.quantity)}</p>
                </div>
              ))}
            </div>
            <dl className="mt-5 space-y-2 border-t border-gray-100 pt-4 text-sm">
              <div className="flex justify-between"><dt className="text-gray-500">Subtotal</dt><dd>{fmtNpr(subtotal)}</dd></div>
              <div className="flex justify-between">
                <dt className="text-gray-500">Delivery ({perFarmGroups} farm{perFarmGroups === 1 ? '' : 's'})</dt>
                <dd>{fmtNpr(deliveryCharge)}</dd>
              </div>
              <div className="flex justify-between border-t border-gray-100 pt-2 text-base font-semibold">
                <dt>Total</dt><dd className="font-display text-primary-800">{fmtNpr(total)}</dd>
              </div>
            </dl>
            {error && <p className="mt-3 rounded-xl bg-red-50 px-4 py-2.5 text-sm text-red-700" role="alert">{error}</p>}
            <button onClick={placeOrder} disabled={placing} className="btn-primary mt-5 w-full">
              {placing ? 'Placing order…' : `Place order · ${fmtNpr(total)}`}
            </button>
            <p className="mt-3 text-center text-xs text-gray-400">
              By placing the order you agree to our terms & conditions.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
