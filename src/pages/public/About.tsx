import { Link } from 'react-router-dom';
import { Leaf, Target, Handshake, MapPin, ArrowRight, type LucideIcon } from 'lucide-react';
import { HERO_IMAGES } from '@/data/seed';
import { SectionHeading } from '@/components/ui/Shared';

export default function About() {
  return (
    <div className="pb-10">
      <section className="relative overflow-hidden bg-primary-900">
        <img src={HERO_IMAGES.terrace} alt="Terraced farms of Nepal" className="absolute inset-0 h-full w-full object-cover opacity-30" />
        <div className="container-app relative py-20 text-center">
          <h1 className="font-display text-4xl font-bold text-white sm:text-5xl">About FarmConnect</h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-primary-100">
            From Local Farms to Your Home – we are building a fairer food system for Nepal, one harvest at a time.
          </p>
        </div>
      </section>

      <section className="container-app py-14">
        <div className="mx-auto max-w-3xl space-y-6 text-gray-600">
          <p className="text-lg leading-relaxed">
            More than 60% of Nepal's population works in agriculture, yet farmers often receive less than half of
            the final retail price of their own produce. Long chains of middlemen, unpredictable markets and
            post-harvest losses keep farming families in poverty while customers pay more for less-fresh food.
          </p>
          <p className="text-lg leading-relaxed">
            FarmConnect closes that gap. We give verified Nepali farmers a direct storefront, honest pricing,
            and access to customers in every province. Customers get fresher food, know exactly which farm it
            came from, and pay fair prices. Our Local Harvest Rescue feature additionally turns potential
            post-harvest waste into discounted deals that benefit both sides.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {([
            [Target, 'Our mission', 'Put more of every rupee into the hands of the people who grow Nepal\'s food.'],
            [Leaf, 'Our vision', 'A Nepal where every household can eat fresh, local food at a fair price.'],
            [Handshake, 'Our promise', 'Verified farms, transparent prices, and honest information at every step.'],
          ] as [LucideIcon, string, string][]).map(([Icon, t, b]) => (
            <div key={t} className="card about-value-card p-6 text-center">
              <span className="about-value-icon mx-auto flex h-12 w-12 items-center justify-center rounded-xl"><Icon size={22} /></span>
              <h3 className="mt-4 font-semibold text-gray-900">{t}</h3>
              <p className="mt-1.5 text-sm text-gray-500">{b}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white py-14">
        <div className="container-app">
          <SectionHeading eyebrow="Coverage" title="Serving all seven provinces" />
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-7">
            {['Koshi', 'Madhesh', 'Bagmati', 'Gandaki', 'Lumbini', 'Karnali', 'Sudurpashchim'].map((p) => (
              <div key={p} className="card about-province-card flex flex-col items-center p-4 text-center">
                <MapPin size={18} className="about-province-icon" />
                <p className="about-province-name mt-2 text-sm font-semibold">{p} Province</p>
              </div>
            ))}
          </div>
          <div className="mt-10 rounded-3xl bg-primary-900 p-8 text-center sm:p-12">
            <h2 className="font-display text-3xl font-bold text-white">Are you a farmer? Join free.</h2>
            <p className="mx-auto mt-3 max-w-xl text-primary-100">
              List your harvest, set your prices, and get paid fairly. Our team verifies your farm and helps you
              with photos and pricing.
            </p>
            <Link to="/register?role=farmer" className="btn-accent mt-6">Register your farm <ArrowRight size={16} /></Link>
          </div>
        </div>
      </section>
    </div>
  );
}
