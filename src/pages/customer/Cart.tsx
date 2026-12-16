import { Link, useNavigate } from 'react-router-dom';
import { Minus, Plus, Trash2, ShoppingBasket, ArrowRight, Store } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { fmtNpr } from '@/utils/format';
import { EmptyState } from '@/components/ui/Shared';

export default function Cart() {
  const { items, updateQuantity, removeFromCart, subtotal, clearCart } = useCart();
  const navigate = useNavigate();

  if (items.length === 0) {
    return (
      <div className="container-app py-12">
        <EmptyState
          icon={<ShoppingBasket size={28} />} title="Your cart is empty"
          body="Browse fresh vegetables, fruits, grains and more from verified Nepali farms."
          action={<Link to="/shop" className="btn-primary">Start shopping</Link>} />
      </div>
    );
  }

  // group by farm so customers see seller-level fulfilment groups
  const groups = Object.entries(
    items.reduce<Record<string, typeof items>>((acc, item) => {
      (acc[item.farmerName] ??= []).push(item);
      return acc;
    }, {})
  );

  const deliveryEstimate = groups.length > 1 ? 120 * groups.length : 120;

  return (
    <div className="container-app py-10">
      <h1 className="font-display text-3xl font-bold text-primary-900">Shopping Cart</h1>
      <p className="mt-1 text-sm text-gray-500">{items.length} item(s) from {groups.length} farm{groups.length === 1 ? '' : 's'}</p>

      <div className="mt-8 grid gap-8 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          {groups.map(([farmName, farmItems]) => (
            <div key={farmName} className="card overflow-hidden">
              <div className="flex items-center gap-2 border-b border-primary-50 bg-primary-50/60 px-5 py-3">
                <Store size={15} className="text-primary-700" />
                <p className="text-sm font-semibold text-primary-900">{farmName}</p>
                <span className="text-xs text-gray-400">· packed & delivered by this farm</span>
              </div>
              <div className="divide-y divide-gray-100">
                {farmItems.map((item) => (
                  <div key={item.productId} className="flex items-center gap-4 p-4 sm:p-5">
                    <Link to={item.surplus ? '/harvest-rescue' : '/shop'} className="h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-primary-50">
                      <img src={item.image} alt={item.name} className="h-full w-full object-cover" />
                    </Link>
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-semibold text-gray-900">{item.name}</p>
                      <p className="text-xs text-gray-500">{fmtNpr(item.price)} per {item.unit}</p>
                      {item.surplus && <span className="badge mt-1 bg-accent/20 text-yellow-800">Harvest Rescue</span>}
                      <div className="mt-2 flex items-center gap-3">
                        <div className="flex items-center rounded-lg border border-gray-300 bg-white">
                          <button onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                            aria-label="Decrease" className="p-1.5 text-gray-600 hover:text-primary-700"><Minus size={14} /></button>
                          <span className="w-8 text-center text-sm font-semibold">{item.quantity}</span>
                          <button onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                            aria-label="Increase" className="p-1.5 text-gray-600 hover:text-primary-700"><Plus size={14} /></button>
                        </div>
                        <button onClick={() => removeFromCart(item.productId)}
                          className="flex items-center gap-1 text-xs text-gray-400 hover:text-red-600">
                          <Trash2 size={13} /> Remove
                        </button>
                      </div>
                    </div>
                    <p className="font-display font-bold text-primary-800">{fmtNpr(item.price * item.quantity)}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
          <button onClick={clearCart} className="text-sm text-gray-400 hover:text-red-600">Clear entire cart</button>
        </div>

        <div className="lg:col-span-1">
          <div className="card sticky top-24 p-6">
            <h2 className="font-semibold text-gray-900">Order Summary</h2>
            <dl className="mt-4 space-y-2.5 text-sm">
              <div className="flex justify-between"><dt className="text-gray-500">Subtotal</dt><dd className="font-medium">{fmtNpr(subtotal)}</dd></div>
              <div className="flex justify-between"><dt className="text-gray-500">Delivery (est.)</dt><dd className="font-medium">{fmtNpr(deliveryEstimate)}</dd></div>
              {groups.length > 1 && (
                <p className="text-xs text-gray-400">Items from {groups.length} farms are delivered separately – one delivery charge per farm.</p>
              )}
              <div className="flex justify-between border-t border-gray-100 pt-3 text-base">
                <dt className="font-semibold">Total</dt>
                <dd className="font-display font-bold text-primary-800">{fmtNpr(subtotal + deliveryEstimate)}</dd>
              </div>
            </dl>
            <button onClick={() => navigate('/checkout')} className="btn-primary mt-5 w-full">
              Proceed to Checkout <ArrowRight size={16} />
            </button>
            <Link to="/shop" className="mt-3 block text-center text-sm font-medium text-primary-700 hover:underline">
              Continue shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
