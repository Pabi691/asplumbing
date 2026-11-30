import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Flame,
  Wrench,
  Gauge,
  FileCheck2,
  Thermometer,
  Waves,
  Zap,
  ShowerHead,
  AlertTriangle,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Lightbulb,
  Phone,
  ShieldCheck,
  X,
  ClipboardCheck,
  FileText,
  Clock,
} from 'lucide-react';
import {
  SERVICES_CATALOG,
  PRICING_TIERS,
  BUSINESS_INFO,
  type ServiceItem,
} from '../data/siteData';

const ICON_MAP = {
  Flame,
  Wrench,
  Gauge,
  FileCheck2,
  Thermometer,
  Waves,
  Zap,
  ShowerHead,
  AlertTriangle,
};

interface ServicesSectionProps {
  onOpenQuote: (serviceId?: string) => void;
}

export function ServicesSection({ onOpenQuote }: ServicesSectionProps) {
  const [filter, setFilter] = useState<'all' | 'heating' | 'plumbing' | 'emergency'>('all');
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);

  useEffect(() => {
    if (!selectedService) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedService(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedService]);

  const filtered =
    filter === 'all'
      ? SERVICES_CATALOG
      : SERVICES_CATALOG.filter((s) => s.category === filter);

  const filterTabs = [
    { id: 'all' as const, label: 'All 9 Services' },
    { id: 'heating' as const, label: 'Boilers & Heating' },
    { id: 'plumbing' as const, label: 'Plumbing & Cylinders' },
    { id: 'emergency' as const, label: '24/7 Emergency' },
  ];

  return (
    <section id="services" className="relative py-16 sm:py-20 bg-white border-t border-slate-200/80">
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-50 border border-sky-200 px-3 py-1 font-mono text-[10.5px] font-bold uppercase tracking-[0.16em] text-sky-700">
              <ShieldCheck className="w-3.5 h-3.5 text-sky-600" />
              Gas Safe #{BUSINESS_INFO.gasSafeId} · Complete Service Catalog
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
              What We Do Across West Yorkshire
            </h2>
            <p className="mt-3 text-base sm:text-lg text-slate-600 leading-relaxed">
              Every job is carried out by Gas Safe registered engineers — from full A-rated boiler
              installations and G3 unvented cylinders to same-day breakdown repairs and CP12 certificates.
            </p>
          </div>

          {/* Animated Segmented Filter */}
          <div className="inline-flex flex-wrap gap-1.5 rounded-2xl bg-slate-100/90 border border-slate-200 p-1.5 self-start lg:self-auto">
            {filterTabs.map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id)}
                  className={`relative rounded-xl px-3.5 py-2 text-xs font-bold transition-colors cursor-pointer ${
                    active ? 'text-slate-950' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="serviceFilterTab"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-xl bg-white border border-slate-200 shadow-xs"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Service Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((svc, idx) => {
            const Icon = ICON_MAP[svc.iconName];
            const isEmerg = svc.category === 'emergency';
            const isPlumb = svc.category === 'plumbing';

            return (
              <motion.article
                key={svc.id}
                layout
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: Math.min(idx * 0.04, 0.25) }}
                className="group flex flex-col rounded-3xl bg-white border border-slate-200/90 hover:border-sky-300 shadow-[0_12px_35px_-18px_rgba(15,23,42,0.12)] hover:shadow-[0_24px_50px_-18px_rgba(2,132,199,0.2)] transition-all duration-300 overflow-hidden"
              >
                {/* Authentic Backup Photo */}
                <div className="relative h-56 w-full overflow-hidden bg-slate-100">
                  <img
                    src={svc.image}
                    alt={svc.name}
                    loading="lazy"
                    className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-white/90 via-white/30 to-transparent" />
                  <div
                    className={`absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold shadow-sm backdrop-blur-md border ${
                      isEmerg
                        ? 'bg-rose-50/95 border-rose-200 text-rose-700'
                        : isPlumb
                        ? 'bg-sky-50/95 border-sky-200 text-sky-800'
                        : 'bg-orange-50/95 border-orange-200 text-orange-800'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{svc.badgeText}</span>
                  </div>
                </div>

                {/* Card Content */}
                <div className="flex-1 p-6 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-slate-400">
                        {svc.tag}
                      </span>
                    </div>
                    <h3 className="text-xl font-extrabold text-slate-900 group-hover:text-sky-700 transition-colors">
                      {svc.name}
                    </h3>
                    <p className="mt-2.5 text-sm sm:text-base text-slate-600 leading-relaxed">
                      {svc.shortDesc}
                    </p>

                    {/* Typical Use Case Box from original site */}
                    <div className="mt-4 rounded-xl bg-sky-50/70 border-l-4 border-sky-500 p-3.5">
                      <div className="flex items-center gap-1.5 text-xs font-bold text-slate-900 mb-1">
                        <Lightbulb className="w-3.5 h-3.5 text-sky-600 shrink-0" />
                        <span>Typical use case</span>
                      </div>
                      <p className="text-sm text-slate-700 leading-relaxed">
                        {svc.typicalUseCase}
                      </p>
                    </div>
                  </div>

                  {/* Card Footer Actions */}
                  <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                    <Link
                      to={svc.path}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-sky-700 hover:text-orange-600 transition-colors"
                    >
                      <span>View service page</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                    </Link>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setSelectedService(svc)}
                        className="rounded-full bg-slate-100 hover:bg-sky-50 border border-slate-200 px-3 py-1.5 text-[11px] font-bold text-slate-700 hover:text-sky-800 transition-colors cursor-pointer"
                      >
                        Quick View
                      </button>
                      <button
                        type="button"
                        onClick={() => onOpenQuote(svc.id)}
                        className="inline-flex items-center gap-1 rounded-full bg-orange-50 hover:bg-orange-600 border border-orange-200 px-3 py-1.5 text-[11px] font-bold text-orange-700 hover:text-white transition-colors cursor-pointer"
                      >
                        <span>Quote</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* HONEST PRICING TRANSPARENCY STRIP (from template-service.php) */}
        <div id="pricing" className="mt-16 rounded-3xl bg-slate-50/90 border border-slate-200/90 p-6 sm:p-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div className="max-w-2xl">
              <span className="font-mono text-[10.5px] font-bold uppercase tracking-[0.16em] text-orange-600">
                Honest &amp; Upfront Pricing
              </span>
              <h3 className="mt-1.5 text-2xl sm:text-3xl font-extrabold text-slate-900">
                What It Costs — Straight Pricing Policy
              </h3>
              <p className="mt-2 text-base text-slate-600 leading-relaxed">
                We will not pretend every job can be priced without seeing it, because it cannot.
                Here is exactly how our pricing works before any spanner is lifted:
              </p>
            </div>
            <a
              href={BUSINESS_INFO.phoneHref}
              className="inline-flex items-center gap-2 rounded-full bg-white border border-slate-200 hover:border-sky-300 px-5 py-2.5 text-xs font-bold text-slate-900 shadow-xs transition-all shrink-0 self-start md:self-auto"
            >
              <Phone className="w-3.5 h-3.5 text-sky-600" />
              <span>Ask {BUSINESS_INFO.phoneDisplay}</span>
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {PRICING_TIERS.map((tier, idx) => {
              const icons = [Wrench, ClipboardCheck, FileText, Clock];
              const TierIcon = icons[idx];
              const borderTop =
                tier.accent === 'orange'
                  ? 'border-t-orange-500'
                  : tier.accent === 'emerald'
                  ? 'border-t-emerald-500'
                  : tier.accent === 'rose'
                  ? 'border-t-rose-500'
                  : 'border-t-sky-500';
              const badgeColor =
                tier.accent === 'orange'
                  ? 'text-orange-700'
                  : tier.accent === 'emerald'
                  ? 'text-emerald-700'
                  : tier.accent === 'rose'
                  ? 'text-rose-700'
                  : 'text-sky-700';

              return (
                <div
                  key={tier.title}
                  className={`rounded-2xl bg-white border border-slate-200 border-t-4 ${borderTop} p-5 shadow-xs flex flex-col justify-between`}
                >
                  <div>
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-50 border border-slate-200 text-slate-700 mb-3.5">
                      <TierIcon className="w-5 h-5" />
                    </div>
                    <h4 className="text-base font-extrabold text-slate-900">
                      {tier.title}
                    </h4>
                    <p className="mt-2 text-sm sm:text-[15px] text-slate-600 leading-relaxed">
                      {tier.summary}
                    </p>
                  </div>
                  <div className={`mt-4 pt-3 border-t border-slate-100 font-mono text-[11px] font-bold ${badgeColor}`}>
                    ✓ {tier.badge}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* SERVICE DETAIL MODAL (LIGHT THEME) */}
      <AnimatePresence>
        {selectedService && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="service-detail-title"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedService(null)}
              className="absolute inset-0 bg-slate-900/35 backdrop-blur-sm"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              className="relative z-10 w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-[24px] bg-white border border-slate-200 shadow-2xl"
            >
              <div className="relative h-56 sm:h-64 w-full overflow-hidden bg-slate-100">
                <img
                  src={selectedService.image}
                  alt={selectedService.name}
                  className="w-full h-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-white via-white/10 to-transparent" />
                <button
                  type="button"
                  onClick={() => setSelectedService(null)}
                  aria-label="Close service details"
                  className="absolute top-4 right-4 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/90 border border-slate-200 text-slate-700 hover:text-slate-950 shadow-sm cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
                <div className="absolute bottom-3 left-6 inline-flex items-center gap-1.5 rounded-full bg-white/95 border border-slate-200 px-3 py-1 font-mono text-[10.5px] font-bold text-sky-700 shadow-xs">
                  <ShieldCheck className="w-3.5 h-3.5 text-amber-500" />
                  Gas Safe #{BUSINESS_INFO.gasSafeId} · {selectedService.badgeText}
                </div>
              </div>

              <div className="p-6 sm:p-7">
                <h3
                  id="service-detail-title"
                  className="text-2xl font-extrabold text-slate-900"
                >
                  {selectedService.name}
                </h3>
                <p className="mt-3 text-base sm:text-[17px] text-slate-600 leading-relaxed">
                  {selectedService.fullDesc}
                </p>

                <div className="mt-5 rounded-2xl bg-slate-50 border border-slate-200 p-4">
                  <div className="font-mono text-[10.5px] font-bold uppercase tracking-wider text-slate-500 mb-2.5">
                    What&apos;s Included
                  </div>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {selectedService.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-xs font-medium text-slate-800"
                      >
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      const id = selectedService.id;
                      setSelectedService(null);
                      onOpenQuote(id);
                    }}
                    className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-orange-600 to-amber-500 px-6 py-3 text-sm font-bold text-white shadow-md hover:brightness-105 transition-all cursor-pointer"
                  >
                    <span>Request Fixed Written Quote</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <a
                    href={BUSINESS_INFO.phoneHref}
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-slate-100 border border-slate-200 hover:border-sky-300 px-5 py-3 text-sm font-bold text-slate-900 transition-colors"
                  >
                    <Phone className="w-4 h-4 text-sky-600" />
                    <span>{BUSINESS_INFO.phoneDisplay}</span>
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
