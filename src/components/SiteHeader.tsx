import React, { useState, useRef, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  MapPin,
  ShieldCheck,
  Mail,
  Phone,
  ChevronDown,
  Menu,
  X,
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
} from 'lucide-react';
import { ASBrandLogo } from '../../a_s_plumbing_heating_hero';
import { BUSINESS_INFO, SERVICES_CATALOG } from '../data/siteData';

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

interface SiteHeaderProps {
  onOpenGasSafe: () => void;
  onOpenQuote: (serviceId?: string) => void;
}

export function SiteHeader({ onOpenGasSafe, onOpenQuote }: SiteHeaderProps) {
  const location = useLocation();
  const [hoveredNav, setHoveredNav] = useState<string | null>(null);
  const [servicesMegaOpen, setServicesMegaOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const megaMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setServicesMegaOpen(false);
    setMobileMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (megaMenuRef.current && !megaMenuRef.current.contains(e.target as Node)) {
        setServicesMegaOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const navItems = [
    { label: 'Home', to: '/' },
    { label: 'About Us', to: '/about/' },
    { label: 'Services', to: '/services/' },
    { label: 'Areas', to: '/areas/' },
    { label: 'Blog', to: '/blog/' },
    { label: 'Contact', to: '/contact/' },
  ];

  const isPathActive = (to: string) => {
    if (to === '/') return location.pathname === '/';
    return location.pathname.startsWith(to.replace(/\/$/, ''));
  };

  return (
    <>
      {/* TOP ENGINEERING STATUS BAR */}
      <div className="relative z-40 border-b border-slate-200/90 bg-white/95 backdrop-blur-md">
        <div className="mx-auto max-w-[1380px] px-3 sm:px-6 lg:px-8 py-1.5 sm:py-2 flex items-center justify-between gap-2 sm:gap-x-5 text-[11.5px] sm:text-xs">
          <div className="flex items-center gap-x-3 sm:gap-x-4 text-slate-700 min-w-0">
            <span className="hidden sm:inline-flex items-center gap-1.5 font-medium">
              <MapPin className="w-3.5 h-3.5 text-sky-600 shrink-0" />
              <span className="hidden md:inline">{BUSINESS_INFO.address}</span>
              <span className="md:hidden">Dewsbury WF12 9LB</span>
            </span>
            <span className="hidden sm:inline-block h-3 w-px bg-slate-200" />
            <span className="inline-flex items-center gap-1.5 sm:gap-2 font-semibold text-emerald-700 truncate">
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              <span className="truncate">24/7 Dispatch</span>
              <span className="hidden sm:inline">Online</span>
            </span>
          </div>

          <div className="flex items-center gap-x-2.5 sm:gap-x-4 shrink-0">
            <button
              type="button"
              onClick={onOpenGasSafe}
              className="inline-flex items-center gap-1 sm:gap-1.5 rounded-md bg-amber-50 hover:bg-amber-100 border border-amber-300 px-2 sm:px-2.5 py-0.5 font-mono text-[11px] sm:text-xs font-bold text-amber-900 whitespace-nowrap transition-colors cursor-pointer"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-amber-600 shrink-0" />
              <span>GAS SAFE #{BUSINESS_INFO.gasSafeId}</span>
            </button>

            <a
              href={`mailto:${BUSINESS_INFO.email}`}
              className="hidden lg:inline-flex items-center gap-1.5 text-slate-600 hover:text-sky-700 font-medium transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-slate-400" />
              <span>{BUSINESS_INFO.email}</span>
            </a>

            <a
              href={BUSINESS_INFO.phoneHref}
              className="hidden sm:inline-flex items-center gap-1.5 font-mono font-bold text-slate-900 hover:text-orange-600 whitespace-nowrap transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-orange-600" />
              <span>{BUSINESS_INFO.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </div>

      {/* FLOATING LIGHT GLASS NAVBAR */}
      <header className="sticky top-2.5 sm:top-3 z-40 px-3 sm:px-6 lg:px-8 mt-2.5 sm:mt-3">
        <div className="mx-auto max-w-[1380px]">
          <nav
            aria-label="Primary Navigation"
            className="flex items-center justify-between gap-2 sm:gap-4 rounded-2xl bg-white/90 backdrop-blur-xl border border-slate-200/90 px-2.5 sm:px-5 py-2 sm:py-2.5 shadow-[0_18px_45px_-16px_rgba(15,23,42,0.14)]"
          >
            <Link to="/" className="min-w-0 flex-1 xl:flex-initial">
              <ASBrandLogo />
            </Link>

            <div
              className="hidden xl:flex items-center gap-1"
              onMouseLeave={() => setHoveredNav(null)}
            >
              {navItems.map((item) => {
                const isServices = item.label === 'Services';
                const active = isPathActive(item.to);
                const isHighlighted = hoveredNav ? hoveredNav === item.label : active;

                if (isServices) {
                  return (
                    <div key={item.label} ref={megaMenuRef} className="relative">
                      <button
                        type="button"
                        onMouseEnter={() => setHoveredNav(item.label)}
                        onClick={() => setServicesMegaOpen((prev) => !prev)}
                        aria-expanded={servicesMegaOpen}
                        className="relative inline-flex items-center gap-1.5 px-3.5 py-2 text-[13px] font-bold text-slate-700 hover:text-slate-950 transition-colors cursor-pointer"
                      >
                        {isHighlighted && (
                          <motion.span
                            layoutId="siteNavActivePill"
                            transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                            className="absolute inset-0 rounded-full bg-sky-50 border border-sky-200"
                          />
                        )}
                        <span className="relative z-10">Services</span>
                        <ChevronDown
                          className={`relative z-10 w-3.5 h-3.5 transition-transform duration-200 ${
                            servicesMegaOpen ? 'rotate-180 text-orange-600' : ''
                          }`}
                        />
                      </button>

                      <AnimatePresence>
                        {servicesMegaOpen && (
                          <motion.div
                            initial={{ opacity: 0, y: 12, scale: 0.97 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 8, scale: 0.97 }}
                            transition={{ duration: 0.2, ease: 'easeOut' }}
                            className="absolute left-1/2 -translate-x-1/2 top-full mt-3.5 w-[760px] rounded-2xl bg-white/98 backdrop-blur-2xl border border-slate-200 p-4 shadow-[0_30px_80px_-15px_rgba(15,23,42,0.22)]"
                          >
                            <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-200">
                              <div>
                                <span className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-sky-600">
                                  Complete Domestic Plumbing &amp; Heating
                                </span>
                                <div className="text-xs text-slate-500 mt-0.5">
                                  Visit any service page or request an instant fixed written quote.
                                </div>
                              </div>
                              <Link
                                to="/services/"
                                className="inline-flex items-center gap-1.5 rounded-full bg-sky-50 border border-sky-200 px-3 py-1 font-mono text-[10px] font-bold text-sky-800 hover:bg-sky-100 transition-colors"
                              >
                                All Services Page <ArrowRight className="w-3 h-3" />
                              </Link>
                            </div>

                            <div className="grid grid-cols-3 gap-2">
                              {SERVICES_CATALOG.map((svc) => {
                                const Icon = ICON_MAP[svc.iconName];
                                const isEmerg = svc.category === 'emergency';
                                const isPlumb = svc.category === 'plumbing';
                                return (
                                  <Link
                                    key={svc.id}
                                    to={svc.path}
                                    className="group flex flex-col items-start rounded-xl p-3 text-left bg-slate-50/70 hover:bg-sky-50/60 border border-slate-200/80 hover:border-sky-300 transition-all"
                                  >
                                    <div className="flex w-full items-center justify-between gap-2">
                                      <div
                                        className={`flex h-7 w-7 items-center justify-center rounded-lg border ${
                                          isEmerg
                                            ? 'bg-rose-50 border-rose-200 text-rose-600'
                                            : isPlumb
                                            ? 'bg-sky-50 border-sky-200 text-sky-600'
                                            : 'bg-orange-50 border-orange-200 text-orange-600'
                                        }`}
                                      >
                                        <Icon className="w-3.5 h-3.5" />
                                      </div>
                                      <span className="font-mono text-[9.5px] font-semibold text-slate-500">
                                        {svc.tag}
                                      </span>
                                    </div>
                                    <div className="mt-2 text-xs font-bold text-slate-900 group-hover:text-sky-700 transition-colors">
                                      {svc.name}
                                    </div>
                                    <p className="mt-1 text-xs leading-snug text-slate-500 line-clamp-2">
                                      {svc.shortDesc}
                                    </p>
                                  </Link>
                                );
                              })}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                }

                return (
                  <Link
                    key={item.label}
                    to={item.to}
                    onMouseEnter={() => setHoveredNav(item.label)}
                    className="relative px-3.5 py-2 text-[13px] font-bold text-slate-700 hover:text-slate-950 transition-colors"
                  >
                    {isHighlighted && (
                      <motion.span
                        layoutId="siteNavActivePill"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-sky-50 border border-sky-200"
                      />
                    )}
                    <span className="relative z-10">{item.label}</span>
                  </Link>
                );
              })}
            </div>

            <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
              <button
                type="button"
                onClick={() => onOpenQuote()}
                className="hidden md:inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-orange-600 to-amber-500 px-4 py-2 text-[13px] font-bold text-white shadow-xs hover:brightness-105 whitespace-nowrap shrink-0 transition-all cursor-pointer"
              >
                Free Quote
              </button>
              <a
                href={BUSINESS_INFO.phoneHref}
                aria-label={`Call ${BUSINESS_INFO.phoneDisplay}`}
                className="relative overflow-hidden inline-flex items-center gap-1.5 sm:gap-2 rounded-full bg-gradient-to-r from-sky-50 via-white to-orange-50 border border-sky-300 hover:border-orange-400 px-3 sm:px-4 py-2 text-xs sm:text-sm font-mono font-bold text-slate-900 whitespace-nowrap shrink-0 shadow-sm transition-all"
              >
                <span
                  aria-hidden="true"
                  className="animate-shimmer pointer-events-none absolute inset-y-0 w-12 bg-gradient-to-r from-transparent via-sky-200/55 to-transparent"
                />
                <Phone className="relative z-10 w-3.5 h-3.5 text-orange-600 shrink-0" />
                <span className="relative z-10 hidden sm:inline">
                  {BUSINESS_INFO.phoneDisplay}
                </span>
                <span className="relative z-10 sm:hidden">Call</span>
              </a>

              <button
                type="button"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                aria-label="Toggle mobile navigation"
                className="xl:hidden shrink-0 inline-flex h-9 w-9 items-center justify-center rounded-xl bg-slate-100 border border-slate-200 text-slate-800 hover:text-orange-600 transition-colors cursor-pointer"
              >
                {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
              </button>
            </div>
          </nav>

          <AnimatePresence>
            {mobileMenuOpen && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="xl:hidden mt-2.5 rounded-2xl bg-white/98 backdrop-blur-2xl border border-slate-200 p-4 shadow-2xl"
              >
                <div className="flex flex-wrap gap-1.5 pb-3 mb-3 border-b border-slate-200">
                  {navItems.map((nav) => (
                    <Link
                      key={nav.label}
                      to={nav.to}
                      className="rounded-lg bg-slate-50 border border-slate-200 px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-sky-50 hover:text-sky-800"
                    >
                      {nav.label}
                    </Link>
                  ))}
                </div>
                <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400 mb-2">
                  All 9 Services
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 mb-4">
                  {SERVICES_CATALOG.map((svc) => {
                    const Icon = ICON_MAP[svc.iconName];
                    return (
                      <Link
                        key={svc.id}
                        to={svc.path}
                        className="flex items-center gap-2.5 rounded-xl bg-slate-50 border border-slate-200 px-3 py-2 text-left text-xs font-semibold text-slate-800 hover:border-orange-400 transition-colors"
                      >
                        <Icon className="w-3.5 h-3.5 text-orange-600 shrink-0" />
                        <span className="truncate">{svc.name}</span>
                      </Link>
                    );
                  })}
                </div>
                <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-200 text-xs">
                  <button
                    type="button"
                    onClick={onOpenGasSafe}
                    className="inline-flex items-center gap-1.5 font-mono font-bold text-amber-800 cursor-pointer"
                  >
                    <ShieldCheck className="w-4 h-4 text-amber-600" />
                    Verify Gas Safe #{BUSINESS_INFO.gasSafeId}
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenQuote()}
                    className="rounded-full bg-orange-600 px-4 py-1.5 font-bold text-white cursor-pointer"
                  >
                    Get Fixed Quote
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </header>
    </>
  );
}
