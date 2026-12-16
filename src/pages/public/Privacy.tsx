import { Link } from 'react-router-dom';
import { Leaf, ShieldCheck, FileText } from 'lucide-react';

const SECTIONS: [string, string[]][] = [
  ['Information we collect', [
    'Account details you provide: name, phone, email, and delivery addresses.',
    'Order history, reviews, and wishlist activity on the platform.',
    'For farmers and delivery partners: farm or vehicle details and verification documents.',
  ]],
  ['How we use your information', [
    'To process orders, arrange deliveries, and provide support.',
    'To verify farmer and delivery partner registrations.',
    'To send order updates and (optionally) promotional messages you consent to.',
  ]],
  ['Sharing', [
    'Farmers see customer name, phone, and delivery address only for orders they must fulfil.',
    'Delivery partners see contact details only for orders assigned to them.',
    'We never sell your personal data to third parties.',
  ]],
  ['Security & retention', [
    'Passwords are hashed and never stored in plain text (in the production backend).',
    'Verification documents are accessible only to authorised administrators.',
    'Order and payment records are retained as required for accounting and dispute resolution.',
  ]],
  ['Your rights', [
    'You may view, correct, or delete your profile information at any time from your dashboard.',
    'You may contact us to request a copy of your data or its deletion, subject to legal retention duties.',
  ]],
];

export default function Privacy() {
  return (
    <div className="container-app max-w-3xl py-12">
      <span className="badge bg-primary-100 text-primary-800"><ShieldCheck size={13} /> Legal</span>
      <h1 className="mt-3 font-display text-3xl font-bold text-primary-900">Privacy Policy</h1>
      <p className="mt-2 text-sm text-gray-400">Last updated: December 2026 · Applies to farmconnect.com.np</p>

      <div className="mt-8 space-y-8">
        {SECTIONS.map(([title, items]) => (
          <section key={title}>
            <h2 className="flex items-center gap-2 font-semibold text-gray-900"><FileText size={16} className="text-primary-600" /> {title}</h2>
            <ul className="mt-3 list-disc space-y-1.5 pl-6 text-sm text-gray-600">
              {items.map((i) => <li key={i}>{i}</li>)}
            </ul>
          </section>
        ))}
      </div>

      <div className="card mt-10 flex items-start gap-3 bg-primary-50 p-5">
        <Leaf size={18} className="mt-0.5 text-primary-700" />
        <p className="text-sm text-primary-900">
          Questions about privacy? Email namaste@farmconnect.com.np or use the <Link to="/contact" className="font-semibold underline">contact page</Link>.
        </p>
      </div>
    </div>
  );
}
