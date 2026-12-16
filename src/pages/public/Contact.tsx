import { useState } from 'react';
import {
  ArrowDown, ArrowRight, ArrowUpRight, Check, Clock3, Leaf, Mail, MapPin, MessageSquare, Phone, Send,
  type LucideIcon,
} from 'lucide-react';
import { Link } from 'react-router-dom';

type ContactChannel = {
  icon: LucideIcon;
  title: string;
  value: string;
  detail: string;
  href?: string;
  tone: 'mint' | 'peach' | 'gold';
};

const CONTACT_CHANNELS: ContactChannel[] = [
  {
    icon: Mail,
    title: 'Email our team',
    value: 'namaste@farmconnect.com.np',
    detail: 'Replies within 1 working day',
    href: 'mailto:namaste@farmconnect.com.np',
    tone: 'mint',
  },
  {
    icon: Phone,
    title: 'Call or Viber',
    value: '9801-000-000',
    detail: 'Sunday–Friday, 10am–6pm NPT',
    href: 'tel:+9779801000000',
    tone: 'peach',
  },
  {
    icon: MapPin,
    title: 'Visit our office',
    value: 'Kalimati, Kathmandu-12',
    detail: 'Bagmati Province, Nepal',
    tone: 'gold',
  },
];

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [topic, setTopic] = useState('general');

  return (
    <div className="contact-page">
      <section className="contact-hero">
        <div className="container-app contact-hero-inner">
          <div className="contact-hero-copy">
            <span className="contact-hero-kicker"><Leaf size={15} /> FarmConnect support · Nepal</span>
            <h1>Good things start with a conversation.</h1>
            <p>
              Need a hand with an order, want to bring your farm to the marketplace, or have an idea to share?
              We’re listening.
            </p>
            <a className="btn-accent contact-hero-cta" href="#contact-form">
              Tell us what you need <ArrowDown size={16} />
            </a>
          </div>

          <div className="contact-hero-art" aria-hidden="true">
            <div className="contact-hero-art-card">
              <span className="contact-hero-art-icon"><MessageSquare size={24} /></span>
              <p className="contact-hero-art-title">A real person.<br />A helpful answer.</p>
              <div className="contact-hero-response">
                <span className="contact-hero-response-dot" />
                <span>Here for our community</span>
                <span className="contact-hero-response-time"><Clock3 size={12} /> 1 day</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="container-app contact-content">
        <aside className="contact-sidebar">
          <div className="contact-section-intro">
            <span className="contact-section-kicker">Reach out your way</span>
            <h2>We’re easy to find.</h2>
            <p>Choose the channel that works best for you.</p>
          </div>

          <div className="contact-channel-list">
            {CONTACT_CHANNELS.map(({ icon: Icon, title, value, detail, href, tone }) => (
              <article className="contact-channel-card" key={title}>
                <span className={`contact-channel-icon contact-channel-icon--${tone}`}>
                  <Icon size={20} />
                </span>
                <div className="contact-channel-copy">
                  <p className="contact-channel-title">{title}</p>
                  {href
                    ? <a href={href} className="contact-channel-value">{value}</a>
                    : <p className="contact-channel-value">{value}</p>}
                  <p className="contact-channel-detail">{detail}</p>
                </div>
                {href && <ArrowUpRight className="contact-channel-arrow" size={17} aria-hidden="true" />}
              </article>
            ))}
          </div>

          <div className="contact-partner-card">
            <div className="contact-partner-icon"><Leaf size={19} /></div>
            <div>
              <p className="contact-partner-title">Growing with us?</p>
              <p className="contact-partner-copy">
                Farmers and delivery partners can register online. Our team will help with the next steps.
              </p>
              <div className="contact-partner-links">
                <Link to="/register?role=farmer">Join as a farmer <ArrowRight size={14} /></Link>
                <Link to="/register?role=delivery">Deliver with us <ArrowRight size={14} /></Link>
              </div>
            </div>
          </div>
        </aside>

        <section id="contact-form" className="contact-form-card">
          {submitted ? (
            <div className="contact-success" role="status" aria-live="polite">
              <span className="contact-success-icon"><Check size={26} /></span>
              <span className="contact-section-kicker">Demo contact form</span>
              <h2>We’re ready to help.</h2>
              <p>
                This demo form isn’t connected to a live inbox yet. Please email{' '}
                <a className="font-semibold text-primary-700 hover:underline"
                  href="mailto:namaste@farmconnect.com.np">namaste@farmconnect.com.np</a> and our team can help.
              </p>
              <button onClick={() => setSubmitted(false)} className="btn-secondary contact-again-button">
                Back to the form
              </button>
            </div>
          ) : (
            <>
              <div className="contact-form-heading">
                <div>
                  <span className="contact-section-kicker">Send us a note</span>
                  <h2>How can we help?</h2>
                  <p>Share a few details and we’ll get back to you soon.</p>
                </div>
                <span className="contact-form-heading-icon"><Send size={20} /></span>
              </div>

              <form onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }} className="contact-form">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className="label" htmlFor="cname">Full name</label>
                    <input id="cname" required className="input" placeholder="Your name" autoComplete="name" />
                  </div>
                  <div>
                    <label className="label" htmlFor="cphone">Phone</label>
                    <input id="cphone" required pattern="98[0-9]{8}|[0-9]{10}" className="input"
                      placeholder="98XXXXXXXX" autoComplete="tel" />
                  </div>
                </div>
                <div>
                  <label className="label" htmlFor="cemail">Email</label>
                  <input id="cemail" type="email" required className="input"
                    placeholder="you@example.com" autoComplete="email" />
                </div>
                <div>
                  <label className="label" htmlFor="ctopic">What can we help with?</label>
                  <select id="ctopic" value={topic} onChange={(e) => setTopic(e.target.value)} className="input">
                    <option value="general">General question</option>
                    <option value="order">Order or delivery issue</option>
                    <option value="farmer">Selling as a farmer</option>
                    <option value="delivery">Delivery partnership</option>
                    <option value="complaint">Complaint</option>
                  </select>
                </div>
                <div>
                  <label className="label" htmlFor="cmsg">Your message</label>
                  <textarea id="cmsg" required rows={5} className="input resize-none"
                    placeholder="Tell us a little more so we can point you in the right direction." />
                </div>
                <div className="contact-form-footer">
                  <p><Clock3 size={14} /> We usually reply within one working day.</p>
                  <button className="btn-primary contact-send-button">
                    Send message <ArrowRight size={16} />
                  </button>
                </div>
              </form>
            </>
          )}
        </section>
      </div>
    </div>
  );
}
