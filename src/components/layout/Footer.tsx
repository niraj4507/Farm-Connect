import { Link } from 'react-router-dom';
import { Sprout, MapPin, Phone, Mail, Facebook, Instagram, Twitter, ShieldCheck } from 'lucide-react';
import { PROVINCES } from '@/data/nepalLocations';

export default function Footer() {
  return (
    <footer className="mt-16 bg-primary-950 bg-primary-900 text-primary-100">
      <div className="container-app grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary-700 text-white">
              <Sprout size={20} />
            </span>
            <span className="font-display text-xl font-bold text-white">
              Farm<span className="text-accent">Connect</span>
            </span>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-primary-200">
            Nepal’s local agricultural marketplace. From Local Farms to Your Home – fair prices for farmers,
            fresher food for families.
          </p>
          <div className="mt-5 flex gap-3">
            {[Facebook, Instagram, Twitter].map((Icon, i) => (
              <a key={i} href="#" aria-label="Social link"
                className="footer-social-link flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 transition hover:bg-white/20">
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-semibold text-white">Marketplace</h4>
          <ul className="mt-4 space-y-2.5 text-sm text-primary-200">
            {[
              ['/shop', 'Shop All Products'], ['/categories', 'Browse Categories'],
              ['/farmers', 'Nearby Farmers'], ['/harvest-rescue', 'Harvest Rescue Deals'],
              ['/register?role=farmer', 'Become a Farmer'], ['/register?role=delivery', 'Deliver With Us'],
            ].map(([to, label]) => (
              <li key={to}><Link className="transition hover:text-white" to={to}>{label}</Link></li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-semibold text-white">Support</h4>
          <ul className="mt-4 space-y-2.5 text-sm text-primary-200">
            <li><Link to="/contact" className="hover:text-white">Contact Us</Link></li>
            <li><Link to="/about" className="hover:text-white">About FarmConnect</Link></li>
            <li><Link to="/privacy" className="hover:text-white">Privacy Policy</Link></li>
            <li><Link to="/terms" className="hover:text-white">Terms & Conditions</Link></li>
            <li className="flex items-center gap-1.5 text-primary-300">
              <ShieldCheck size={14} /> Farmers verified before listing
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold text-white">Reach Us</h4>
          <ul className="mt-4 space-y-3 text-sm text-primary-200">
            <li className="flex items-start gap-2.5"><MapPin size={16} className="mt-0.5 shrink-0" /> Kalimati, Kathmandu Metropolitan City, Ward 12, Bagmati Province, Nepal</li>
            <li className="flex items-center gap-2.5"><Phone size={16} className="shrink-0" /> 9801-000-000 (10am–6pm NPT)</li>
            <li className="flex items-center gap-2.5"><Mail size={16} className="shrink-0" /> namaste@farmconnect.com.np</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-app flex flex-col items-center justify-between gap-3 py-5 text-xs text-primary-300 sm:flex-row">
          <p>© {new Date().getFullYear()} FarmConnect Nepal. A demonstration marketplace – sample data shown.</p>
          <p>Serving farmers in all {PROVINCES.length} provinces</p>
        </div>
      </div>
    </footer>
  );
}
