import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  MessageCircle,
  ShieldCheck,
  CheckCircle2,
  Send,
  ExternalLink,
} from 'lucide-react';
import {
  BUSINESS_INFO,
  HERO_IMAGES,
  SERVICES_CATALOG,
  WEST_YORKSHIRE_AREAS,
  submitLeadToCrm,
} from '../data/siteData';

interface ContactAndFooterProps {
  onOpenGasSafe: () => void;
  onShowToast: (msg: string) => void;
  onNavigateSection?: (sectionId: string) => void;
  hideContactForm?: boolean;
}

export function ContactAndFooter({
  onOpenGasSafe,
  onShowToast,
  hideContactForm = false,
}: ContactAndFooterProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [postcode, setPostcode] = useState('');
  const [service, setService] = useState(SERVICES_CATALOG[0].id);
  const [message, setMessage] = useState('');
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const ref = `AS-WF12-${Math.floor(1000 + Math.random() * 9000)}`;
    setSubmittedRef(ref);
    submitLeadToCrm({
      name,
      phone,
      email,
      postcode: postcode || 'WF12 9LB',
      serviceId: service,
      urgency: 'Website Contact Form',
      notes: message,
      sourcePage: typeof window !== 'undefined' ? window.location.pathname : '/contact/',
    });
    onShowToast(`Enquiry ${ref} received — we will call you back shortly.`);
  };

  return (
    <>
      {!hideContactForm && (
      <section id="contact" className="relative py-16 sm:py-20 bg-white border-t border-slate-200/80">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left Direct Contact Info + Animated Light Dispatch Scene */}
            <div className="lg:col-span-6 space-y-6">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-orange-50 border border-orange-200 px-3 py-1 font-mono text-[10.5px] font-bold uppercase tracking-[0.16em] text-orange-700">
                  Direct Engineer Contact · No Call Centres
                </span>
                <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
                  Get In Touch For A Free Quote Or 24/7 Dispatch
                </h2>
                <p className="mt-3 text-base sm:text-lg text-slate-600 leading-relaxed">
                  Ring us on{' '}
                  <a href={BUSINESS_INFO.phoneHref} className="font-bold text-slate-900 underline decoration-orange-400">
                    {BUSINESS_INFO.phoneDisplay}
                  </a>
                  , message us on WhatsApp, or send your details using the form and Mr. Mullah will
                  come right back to you.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="flex items-start gap-3.5 rounded-2xl bg-slate-50 hover:bg-orange-50/70 border border-slate-200 hover:border-orange-300 p-4 transition-colors"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-100 text-orange-600 shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-mono text-[10px] font-bold uppercase text-slate-400">
                      24/7 Direct Line
                    </div>
                    <div className="text-sm font-extrabold text-slate-900">
                      {BUSINESS_INFO.phoneDisplay}
                    </div>
                    <div className="text-[11px] text-emerald-700 font-semibold">
                      Speak to engineer
                    </div>
                  </div>
                </a>

                <a
                  href={BUSINESS_INFO.whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-start gap-3.5 rounded-2xl bg-slate-50 hover:bg-emerald-50/70 border border-slate-200 hover:border-emerald-300 p-4 transition-colors"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700 shrink-0">
                    <MessageCircle className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-mono text-[10px] font-bold uppercase text-slate-400">
                      WhatsApp Photos / Quote
                    </div>
                    <div className="text-sm font-extrabold text-slate-900">
                      WhatsApp {BUSINESS_INFO.phoneDisplay}
                    </div>
                    <div className="text-[11px] text-emerald-700 font-semibold">
                      Replies in ~2 mins
                    </div>
                  </div>
                </a>

                <a
                  href={`mailto:${BUSINESS_INFO.email}`}
                  className="flex items-start gap-3.5 rounded-2xl bg-slate-50 hover:bg-sky-50/70 border border-slate-200 hover:border-sky-300 p-4 transition-colors"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-100 text-sky-700 shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="font-mono text-[10px] font-bold uppercase text-slate-400">
                      Email Written Quotes
                    </div>
                    <div className="text-sm font-extrabold text-slate-900 truncate">
                      {BUSINESS_INFO.email}
                    </div>
                  </div>
                </a>

                <a
                  href={BUSINESS_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-start gap-3.5 rounded-2xl bg-slate-50 hover:bg-sky-50/70 border border-slate-200 hover:border-sky-300 p-4 transition-colors"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-100 text-amber-700 shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-mono text-[10px] font-bold uppercase text-slate-400">
                      Dewsbury Base
                    </div>
                    <div className="text-xs font-extrabold text-slate-900">
                      {BUSINESS_INFO.address}
                    </div>
                  </div>
                </a>
              </div>

              {/* Light-Theme Animated Van & City Banner from original contact template */}
              <div className="relative overflow-hidden rounded-3xl bg-gradient-to-b from-sky-100/80 via-sky-50/70 to-white border border-sky-200 h-44 sm:h-48 shadow-xs">
                <div className="relative z-10 p-4 sm:p-5 flex items-center justify-between">
                  <div>
                    <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-sky-800">
                      Mobile Workshop · West Yorkshire
                    </span>
                    <div className="text-sm font-extrabold text-slate-900">
                      Stocked Engineer Van on Call 24/7
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={onOpenGasSafe}
                    className="rounded-full bg-white/95 border border-amber-300 px-3 py-1 font-mono text-[10.5px] font-bold text-amber-900 shadow-2xs cursor-pointer"
                  >
                    Gas Safe #{BUSINESS_INFO.gasSafeId}
                  </button>
                </div>
                <img
                  src={HERO_IMAGES.city}
                  alt=""
                  aria-hidden="true"
                  className="absolute bottom-5 left-0 w-full h-auto opacity-85 pointer-events-none"
                />
                <img
                  src={HERO_IMAGES.road}
                  alt=""
                  aria-hidden="true"
                  className="absolute bottom-0 left-0 w-full h-auto pointer-events-none"
                />
                <img
                  src={HERO_IMAGES.van}
                  alt="A.S. Plumbing & Heating Service Van"
                  className="animate-van-glide absolute bottom-3 left-1/2 -translate-x-1/2 w-40 sm:w-48 h-auto z-20 drop-shadow-md"
                />
              </div>
            </div>

            {/* Right Request A Quote Form */}
            <div className="lg:col-span-6">
              <div className="rounded-3xl bg-[#F8FAFC] border border-slate-200 p-6 sm:p-8 shadow-sm">
                <div className="flex items-center justify-between gap-3 mb-5">
                  <div>
                    <span className="font-mono text-[10.5px] font-bold uppercase tracking-wider text-sky-700">
                      Don&apos;t Hesitate To Ask
                    </span>
                    <h3 className="text-2xl font-extrabold text-slate-900">
                      Request A Free Written Quote
                    </h3>
                  </div>
                  <Clock className="w-6 h-6 text-orange-500 shrink-0" />
                </div>

                {submittedRef ? (
                  <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-6 text-center">
                    <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto" />
                    <h4 className="mt-3 text-lg font-extrabold text-slate-900">
                      Thank you{name ? `, ${name}` : ''}! Request Logged ({submittedRef})
                    </h4>
                    <p className="mt-2 text-base text-slate-600 leading-relaxed">
                      We have prepared your enquiry for{' '}
                      <strong>
                        {SERVICES_CATALOG.find((s) => s.id === service)?.name}
                      </strong>
                      . Need an urgent callout? Ring {BUSINESS_INFO.phoneDisplay} right now.
                    </p>
                    <button
                      type="button"
                      onClick={() => setSubmittedRef(null)}
                      className="mt-4 rounded-full bg-white border border-slate-200 px-5 py-2 text-xs font-bold text-slate-800 hover:bg-slate-50 cursor-pointer"
                    >
                      Send Another Enquiry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      <div>
                        <label htmlFor="contact-name" className="block text-xs font-bold text-slate-700 mb-1">
                          Your Name
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Full name"
                          className="w-full rounded-xl bg-white border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:border-sky-500 focus:outline-none"
                        />
                      </div>
                      <div>
                        <label htmlFor="contact-phone" className="block text-xs font-bold text-slate-700 mb-1">
                          Phone Number
                        </label>
                        <input
                          id="contact-phone"
                          type="tel"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="07xxx xxxxxx"
                          className="w-full rounded-xl bg-white border border-slate-200 px-3.5 py-2.5 font-mono text-sm text-slate-900 focus:border-sky-500 focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      <div>
                        <label htmlFor="contact-email" className="block text-xs font-bold text-slate-700 mb-1">
                          Email Address
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="you@example.co.uk"
                          className="w-full rounded-xl bg-white border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:border-sky-500 focus:outline-none"
                        />
                      </div>
                      <div>
                        <label htmlFor="contact-postcode" className="block text-xs font-bold text-slate-700 mb-1">
                          Postcode
                        </label>
                        <input
                          id="contact-postcode"
                          type="text"
                          value={postcode}
                          onChange={(e) => setPostcode(e.target.value.toUpperCase())}
                          placeholder="e.g. WF12 9LB"
                          className="w-full rounded-xl bg-white border border-slate-200 px-3.5 py-2.5 font-mono text-sm text-slate-900 focus:border-sky-500 focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="contact-service" className="block text-xs font-bold text-slate-700 mb-1">
                        Service Required
                      </label>
                      <select
                        id="contact-service"
                        value={service}
                        onChange={(e) => setService(e.target.value)}
                        className="w-full rounded-xl bg-white border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:border-sky-500 focus:outline-none"
                      >
                        {SERVICES_CATALOG.map((svc) => (
                          <option key={svc.id} value={svc.id}>
                            {svc.name}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label htmlFor="contact-notes" className="block text-xs font-bold text-slate-700 mb-1">
                        How Can We Help?
                      </label>
                      <textarea
                        id="contact-notes"
                        rows={3}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Describe your boiler fault, quote requirement, or leak..."
                        className="w-full rounded-xl bg-white border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:border-sky-500 focus:outline-none resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-orange-600 via-orange-500 to-amber-500 px-6 py-3.5 text-sm font-extrabold text-white shadow-md hover:brightness-105 transition-all cursor-pointer"
                    >
                      <Send className="w-4 h-4" />
                      <span>Submit Quote Request</span>
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
      )}

      {/* ====================================================================
          24 HOUR EMERGENCY LIGHT RIBBON
      ==================================================================== */}
      <section className="bg-gradient-to-r from-amber-50 via-orange-50 to-sky-50 border-y border-amber-200/80 py-5">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8">
          <div className="flex items-center gap-2.5">
            <span className="flex h-3 w-3 rounded-full bg-rose-500 animate-pulse" />
            <span className="text-base sm:text-lg font-extrabold uppercase tracking-wide text-slate-900">
              24 Hour Emergency Service
            </span>
          </div>

          <a
            href={BUSINESS_INFO.phoneHref}
            className="inline-flex items-center gap-2 font-mono text-base font-extrabold text-orange-700 hover:text-orange-800"
          >
            <Phone className="w-4 h-4" />
            <span>{BUSINESS_INFO.phoneDisplay}</span>
          </a>

          <Link
            to="/contact/"
            className="inline-flex items-center gap-2 rounded-full bg-orange-600 hover:bg-orange-700 px-5 py-2 text-xs font-bold text-white shadow-sm transition-colors"
          >
            Book Now
          </Link>
        </div>
      </section>

      {/* ====================================================================
          PURE LIGHT-THEME FOOTER (NO DARK THEME)
      ==================================================================== */}
      <footer className="bg-[#F8FAFC] text-slate-800 border-t border-slate-200">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8 py-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Column */}
          <div>
            <Link to="/" className="inline-flex items-center gap-3 rounded-2xl bg-white border border-slate-200 px-3.5 py-2.5 shadow-2xs">
              <img
                src={HERO_IMAGES.logo}
                alt="A.S. Plumbing and Heating Engineers"
                className="h-10 w-auto object-contain"
              />
            </Link>
            <p className="mt-4 text-sm sm:text-[15px] text-slate-600 leading-relaxed">
              A.S. Plumbing &amp; Heating Engineers — Gas Safe registered (#{BUSINESS_INFO.gasSafeId})
              and G3 qualified specialists serving Dewsbury &amp; West Yorkshire for over 15 years.
            </p>
            <button
              type="button"
              onClick={onOpenGasSafe}
              className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-amber-50 border border-amber-300 px-3 py-1.5 font-mono text-[11px] font-bold text-amber-900 hover:bg-amber-100 transition-colors cursor-pointer"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-amber-600" />
              Verify Gas Safe #{BUSINESS_INFO.gasSafeId}
            </button>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-slate-900 mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-600 font-medium">
              {[
                { label: 'Home', to: '/' },
                { label: 'About Us', to: '/about/' },
                { label: 'All Services', to: '/services/' },
                { label: 'Areas We Cover', to: '/areas/' },
                { label: 'Heating Blog (102 Guides)', to: '/blog/' },
                { label: 'Contact Us', to: '/contact/' },
              ].map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="hover:text-sky-700 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Areas Covered */}
          <div>
            <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-slate-900 mb-4">
              West Yorkshire Areas
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-600 font-medium">
              {WEST_YORKSHIRE_AREAS.map((area) => (
                <li key={area.id}>
                  <Link
                    to={area.path}
                    className="hover:text-sky-700 transition-colors flex items-center justify-between gap-2 w-full max-w-[220px]"
                  >
                    <span>{area.name}</span>
                    <span className="font-mono text-[11px] text-sky-600">
                      {area.postcode.split(',')[0]}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Hours */}
          <div>
            <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-slate-900 mb-4">
              Contact &amp; Hours
            </h4>
            <ul className="space-y-3 text-sm text-slate-600">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-orange-600 shrink-0 mt-0.5" />
                <span>{BUSINESS_INFO.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-sky-600 shrink-0" />
                <a href={BUSINESS_INFO.phoneHref} className="font-mono font-bold text-slate-900 hover:text-orange-600">
                  {BUSINESS_INFO.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-sky-600 shrink-0" />
                <a href={`mailto:${BUSINESS_INFO.email}`} className="hover:text-sky-700">
                  {BUSINESS_INFO.email}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-emerald-600 shrink-0" />
                <span className="font-semibold text-emerald-700">
                  Open 24/7 Emergency Callout
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright & Legal Bar */}
        <div className="bg-white border-t border-slate-200 py-4">
          <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
            <p className="font-semibold text-slate-700">
              © {new Date().getFullYear()} {BUSINESS_INFO.name}. All Rights Reserved.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <Link to="/privacy-policy/" className="hover:text-sky-700 font-medium">
                Privacy Policy
              </Link>
              <Link to="/cookie-policy/" className="hover:text-sky-700 font-medium">
                Cookie Policy
              </Link>
              <Link to="/terms-and-conditions/" className="hover:text-sky-700 font-medium">
                Terms &amp; Conditions
              </Link>
              <a
                href={BUSINESS_INFO.facebookUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-slate-600 hover:text-sky-700"
              >
                Facebook <ExternalLink className="w-3 h-3" />
              </a>
              <a
                href={BUSINESS_INFO.googleMapsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-slate-600 hover:text-sky-700"
              >
                Google Profile <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
