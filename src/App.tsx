import React, { useState, useCallback, useEffect } from 'react';
import {
  BrowserRouter,
  Routes,
  Route,
  useLocation,
  useNavigate,
} from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, MessageCircle, CheckCircle2 } from 'lucide-react';
import {
  ASPlumbingHero,
  QuoteModal,
  GasSafeModal,
  HERO_BUSINESS_INFO,
} from '../a_s_plumbing_heating_hero';
import { SiteHeader } from './components/SiteHeader';
import { ServicesSection } from './components/ServicesSection';
import { AboutAndProcessSection } from './components/AboutAndProcessSection';
import { AreasAndReviewsSection } from './components/AreasAndReviewsSection';
import { GuidesAndFaqSection } from './components/GuidesAndFaqSection';
import { ContactAndFooter } from './components/ContactAndFooter';
import { BlogArchivePage } from './pages/BlogArchivePage';
import { BlogPostPage } from './pages/BlogPostPage';
import { GenericPageView } from './pages/GenericPageView';
import {
  ALL_PAGES,
  BLOG_POSTS,
  BUSINESS_INFO,
  normalizeSlugPath,
} from './data/siteData';

function HomeView({
  onOpenQuote,
  onOpenGasSafe,
  onShowToast,
}: {
  onOpenQuote: (serviceId?: string, postcode?: string) => void;
  onOpenGasSafe: () => void;
  onShowToast: (msg: string) => void;
}) {
  const navigate = useNavigate();

  useEffect(() => {
    document.title = `Plumbers & Heating Engineers in Dewsbury, Wakefield & Bradford | ${BUSINESS_INFO.name}`;
  }, []);

  const handleNavigateSection = useCallback((sectionId: string) => {
    if (sectionId === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  return (
    <>
      <ASPlumbingHero
        onOpenQuote={onOpenQuote}
        onOpenGasSafe={onOpenGasSafe}
        onNavigateSection={handleNavigateSection}
        onNavigatePath={(path) => navigate(path)}
        onShowToast={onShowToast}
      />
      <ServicesSection onOpenQuote={(svcId) => onOpenQuote(svcId)} />
      <AboutAndProcessSection
        onOpenGasSafe={onOpenGasSafe}
        onOpenQuote={(svcId) => onOpenQuote(svcId)}
      />
      <AreasAndReviewsSection onOpenQuote={onOpenQuote} />
      <GuidesAndFaqSection onOpenQuote={(svcId) => onOpenQuote(svcId)} />
      <ContactAndFooter
        onOpenGasSafe={onOpenGasSafe}
        onShowToast={onShowToast}
        onNavigateSection={handleNavigateSection}
      />
    </>
  );
}

function SlugRouterView({
  onOpenQuote,
  onOpenGasSafe,
  onShowToast,
}: {
  onOpenQuote: (serviceId?: string, postcode?: string) => void;
  onOpenGasSafe: () => void;
  onShowToast: (msg: string) => void;
}) {
  const location = useLocation();
  const normalized = normalizeSlugPath(location.pathname);

  // 1. Exact Home "/"
  if (normalized === '/') {
    return (
      <HomeView
        onOpenQuote={onOpenQuote}
        onOpenGasSafe={onOpenGasSafe}
        onShowToast={onShowToast}
      />
    );
  }

  // 2. Specialized Core Hub Pages with exact old slugs
  if (normalized === '/blog/') {
    return (
      <>
        <SiteHeader onOpenGasSafe={onOpenGasSafe} onOpenQuote={onOpenQuote} />
        <BlogArchivePage />
        <ContactAndFooter
          onOpenGasSafe={onOpenGasSafe}
          onShowToast={onShowToast}
          hideContactForm
        />
      </>
    );
  }

  if (normalized === '/about/') {
    return (
      <>
        <SiteHeader onOpenGasSafe={onOpenGasSafe} onOpenQuote={onOpenQuote} />
        <AboutAndProcessSection
          onOpenGasSafe={onOpenGasSafe}
          onOpenQuote={(svcId) => onOpenQuote(svcId)}
        />
        <ContactAndFooter
          onOpenGasSafe={onOpenGasSafe}
          onShowToast={onShowToast}
          hideContactForm
        />
      </>
    );
  }

  if (normalized === '/services/') {
    return (
      <>
        <SiteHeader onOpenGasSafe={onOpenGasSafe} onOpenQuote={onOpenQuote} />
        <ServicesSection onOpenQuote={(svcId) => onOpenQuote(svcId)} />
        <ContactAndFooter
          onOpenGasSafe={onOpenGasSafe}
          onShowToast={onShowToast}
          hideContactForm
        />
      </>
    );
  }

  if (normalized === '/areas/') {
    return (
      <>
        <SiteHeader onOpenGasSafe={onOpenGasSafe} onOpenQuote={onOpenQuote} />
        <AreasAndReviewsSection onOpenQuote={onOpenQuote} />
        <ContactAndFooter
          onOpenGasSafe={onOpenGasSafe}
          onShowToast={onShowToast}
          hideContactForm
        />
      </>
    );
  }

  if (normalized === '/contact/') {
    return (
      <>
        <SiteHeader onOpenGasSafe={onOpenGasSafe} onOpenQuote={onOpenQuote} />
        <ContactAndFooter
          onOpenGasSafe={onOpenGasSafe}
          onShowToast={onShowToast}
        />
      </>
    );
  }

  // 3. Match any of the 35 WordPress pages by exact path
  const matchedPage = ALL_PAGES.find((p) => normalizeSlugPath(p.path) === normalized);
  if (matchedPage) {
    return (
      <>
        <SiteHeader onOpenGasSafe={onOpenGasSafe} onOpenQuote={onOpenQuote} />
        <GenericPageView
          page={matchedPage}
          onOpenQuote={onOpenQuote}
          onOpenGasSafe={onOpenGasSafe}
        />
        <ContactAndFooter
          onOpenGasSafe={onOpenGasSafe}
          onShowToast={onShowToast}
          hideContactForm
        />
      </>
    );
  }

  // 4. Match any of the 102 WordPress blog posts by exact slug
  const matchedPost = BLOG_POSTS.find((p) => normalizeSlugPath(p.path) === normalized);
  if (matchedPost) {
    return (
      <>
        <SiteHeader onOpenGasSafe={onOpenGasSafe} onOpenQuote={onOpenQuote} />
        <BlogPostPage post={matchedPost} onOpenQuote={(svcId) => onOpenQuote(svcId)} />
        <ContactAndFooter
          onOpenGasSafe={onOpenGasSafe}
          onShowToast={onShowToast}
          hideContactForm
        />
      </>
    );
  }

  // 5. Fallback for unknown paths -> Home with gentle toast or clean 404 helper
  return (
    <HomeView
      onOpenQuote={onOpenQuote}
      onOpenGasSafe={onOpenGasSafe}
      onShowToast={onShowToast}
    />
  );
}

function AppShell() {
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const [quoteServiceId, setQuoteServiceId] = useState('boiler-installation');
  const [quotePostcode, setQuotePostcode] = useState('');
  const [gasSafeModalOpen, setGasSafeModalOpen] = useState(false);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const showToast = useCallback((msg: string) => {
    setToastMsg(msg);
  }, []);

  useEffect(() => {
    if (!toastMsg) return;
    const t = setTimeout(() => setToastMsg(null), 3600);
    return () => clearTimeout(t);
  }, [toastMsg]);

  const handleOpenQuote = useCallback((serviceId?: string, postcode?: string) => {
    if (serviceId) setQuoteServiceId(serviceId);
    if (postcode !== undefined) setQuotePostcode(postcode);
    setQuoteModalOpen(true);
  }, []);

  const handleFloatingWhatsApp = () => {
    showToast(`Opening WhatsApp Dispatch (${HERO_BUSINESS_INFO.phoneDisplay}) — Replies in ~2 mins`);
    window.open(HERO_BUSINESS_INFO.whatsappHref, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="min-h-screen w-full bg-[#F8FAFC] text-slate-900 font-sans">
      <main>
        <Routes>
          <Route
            path="*"
            element={
              <SlugRouterView
                onOpenQuote={handleOpenQuote}
                onOpenGasSafe={() => setGasSafeModalOpen(true)}
                onShowToast={showToast}
              />
            }
          />
        </Routes>
      </main>

      {/* FLOATING BOTTOM-RIGHT LIGHT GLASS CALL / WHATSAPP QUICK DOCK */}
      <div className="fixed bottom-4 right-4 z-40 flex items-center gap-2 rounded-full bg-white/92 backdrop-blur-xl border border-slate-200 p-1.5 shadow-[0_14px_40px_-10px_rgba(15,23,42,0.22)]">
        <button
          type="button"
          onClick={handleFloatingWhatsApp}
          aria-label="WhatsApp A.S. Plumbing"
          className="relative inline-flex h-11 w-11 items-center justify-center rounded-full bg-emerald-50 hover:bg-emerald-600 border border-emerald-200 text-emerald-700 hover:text-white transition-all cursor-pointer"
        >
          <span className="absolute -top-0.5 -right-0.5 flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
          </span>
          <MessageCircle className="w-5 h-5" />
        </button>

        <a
          href={HERO_BUSINESS_INFO.phoneHref}
          aria-label={`Call ${HERO_BUSINESS_INFO.phoneDisplay}`}
          className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-orange-600 to-amber-500 px-4 h-11 text-xs font-mono font-bold text-white shadow-sm hover:brightness-105 transition-all"
        >
          <Phone className="w-4 h-4" />
          <span className="hidden sm:inline">{HERO_BUSINESS_INFO.phoneDisplay}</span>
        </a>
      </div>

      {/* GLOBAL MODALS */}
      <QuoteModal
        isOpen={quoteModalOpen}
        onClose={() => setQuoteModalOpen(false)}
        initialServiceId={quoteServiceId}
        initialPostcode={quotePostcode}
        onShowToast={showToast}
      />

      <GasSafeModal
        isOpen={gasSafeModalOpen}
        onClose={() => setGasSafeModalOpen(false)}
        onBookSafetyCheck={() => handleOpenQuote('landlord-cp12')}
      />

      {/* TOAST NOTIFICATION */}
      <AnimatePresence>
        {toastMsg && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            className="fixed bottom-20 right-4 z-50 max-w-sm rounded-2xl bg-white border border-emerald-200 px-4 py-3 text-xs font-medium text-slate-800 shadow-xl flex items-center gap-2.5"
          >
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>{toastMsg}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  );
}

export default App;
