import { Link } from 'react-router-dom';
import { FileText } from 'lucide-react';

const SECTIONS: [string, string[]][] = [
  ['Using FarmConnect', [
    'Customers must provide accurate contact and delivery information.',
    'Farmers must list only produce they own or are authorised to sell, with honest prices, quantities, and quality descriptions.',
    'Delivery partners must hold a valid licence and vehicle registration for the vehicle used.',
  ]],
  ['Orders, pricing & payment', [
    'Prices are set by farmers in Nepalese Rupees (Rs.). Delivery charges are shown before you confirm an order.',
    'Cash on delivery (where enabled), eSewa, Khalti and bank transfer are supported payment methods.',
    'An order is a binding commitment once accepted by the farmer; cancelling after preparation may incur a fee.',
  ]],
  ['Cancellation & refunds', [
    'Customers may cancel free of charge until the order is accepted by the farmer.',
    'If an item arrives damaged or significantly different from its description, report it within 24 hours for a refund review.',
    'Refunds for online payments are returned through the original payment channel.',
  ]],
  ['Farmer & delivery obligations', [
    'Farmers must maintain accurate stock; repeated overselling or quality misrepresentation leads to suspension.',
    'Delivery partners must complete assigned deliveries in good condition and on time; failure rates affect future assignments.',
    'Platform commission, where applied, is displayed transparently in farmer earnings.',
  ]],
  ['Local Harvest Rescue', [
    'Surplus listings carry farmer-supplied descriptions and deadlines; discounted price does not imply any safety guarantee beyond the farmer\'s statements.',
    'Rescue items are sold as-is; standard refund rights apply for items that arrive damaged.',
  ]],
  ['Liability', [
    'FarmConnect is a marketplace: the sale contract is between the customer and the farmer.',
    'We verify farms and mediate disputes but do not guarantee crop outcomes, delivery windows in force-majeure events, or market prices.',
  ]],
];

export default function Terms() {
  return (
    <div className="container-app max-w-3xl py-12">
      <span className="badge bg-primary-100 text-primary-800"><FileText size={13} /> Legal</span>
      <h1 className="mt-3 font-display text-3xl font-bold text-primary-900">Terms & Conditions</h1>
      <p className="mt-2 text-sm text-gray-400">Last updated: December 2026 · FarmConnect Nepal (demonstration platform)</p>

      <div className="mt-8 space-y-8">
        {SECTIONS.map(([title, items]) => (
          <section key={title}>
            <h2 className="font-semibold text-gray-900">{title}</h2>
            <ul className="mt-3 list-disc space-y-1.5 pl-6 text-sm text-gray-600">
              {items.map((i) => <li key={i}>{i}</li>)}
            </ul>
          </section>
        ))}
      </div>

      <p className="mt-10 text-sm text-gray-500">
        By using FarmConnect you agree to these terms. Questions? <Link to="/contact" className="font-semibold text-primary-700 underline">Contact us</Link>.
      </p>
    </div>
  );
}
