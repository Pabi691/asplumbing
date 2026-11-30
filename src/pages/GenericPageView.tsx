import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Home,
  ShieldCheck,
  Phone,
  MessageCircle,
  ArrowRight,
  MapPin,
  CheckCircle2,
  ArrowUpRight,
} from 'lucide-react';
import {
  ALL_PAGES,
  BUSINESS_INFO,
  SERVICES_CATALOG,
  WEST_YORKSHIRE_AREAS,
  type PageRecord,
} from '../data/siteData';

interface GenericPageViewProps {
  page: PageRecord;
  onOpenQuote: (serviceId?: string, postcode?: string) => void;
  onOpenGasSafe: () => void;
}

export function GenericPageView({
  page,
  onOpenQuote,
  onOpenGasSafe,
}: GenericPageViewProps) {
  useEffect(() => {
    document.title = `${page.seoTitle || page.title} | ${BUSINESS_INFO.shortName}`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [page]);

  // Prefer rich service/area image if WP thumbnail was generic banner b-l-1.jpg
  const matchingService = SERVICES_CATALOG.find(
    (s) => s.path === page.path || page.slug.includes(s.id)
  );
  const matchingArea = WEST_YORKSHIRE_AREAS.find(
    (a) => page.path.startsWith(a.path.replace(/\/$/, ''))
  );

  const heroImage =
    page.featuredImage && !page.featuredImage.endsWith('b-l-1.jpg')
      ? page.featuredImage
      : matchingService?.image ||
        matchingArea?.image ||
        page.images.find((i) => !i.endsWith('b-l-1.jpg')) ||
        '/images/asNewImg_1.webp';

  const childPages = ALL_PAGES.filter(
    (p) =>
      p.path !== page.path &&
      p.path.startsWith(page.path) &&
      page.path !== '/'
  );

  const h1Block = page.blocks.find((b) => b.tag === 'h1');
  const displayTitle = h1Block?.text || page.seoTitle || page.title;

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900">
      {/* Light Page Header Banner */}
      <section className="relative bg-gradient-to-br from-sky-50 via-white to-orange-50/55 border-b border-slate-200 py-12 sm:py-16">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-xs font-semibold text-slate-500 mb-4"
          >
            <Link to="/" className="inline-flex items-center gap-1 hover:text-sky-700">
              <Home className="w-3.5 h-3.5" /> Home
            </Link>
            {page.category === 'service' && (
              <>
                <span>»</span>
                <Link to="/services/" className="hover:text-sky-700">
                  Services
                </Link>
              </>
            )}
            {page.category === 'area-service' && matchingArea && (
              <>
                <span>»</span>
                <Link to={matchingArea.path} className="hover:text-sky-700">
                  {matchingArea.name}
                </Link>
              </>
            )}
            <span>»</span>
            <span className="text-slate-900">{page.title}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <button
                type="button"
                onClick={onOpenGasSafe}
                className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 border border-amber-300 px-3 py-1 font-mono text-[10.5px] font-bold text-amber-900 cursor-pointer"
              >
                <ShieldCheck className="w-3.5 h-3.5 text-amber-600" />
                Gas Safe #{BUSINESS_INFO.gasSafeId} · West Yorkshire
              </button>

              <h1 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 leading-tight">
                {displayTitle}
              </h1>

              {page.seoDescription && (
                <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
                  {page.seoDescription}
                </p>
              )}

              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() =>
                    onOpenQuote(
                      matchingService?.id || 'boiler-installation',
                      matchingArea?.postcode || ''
                    )
                  }
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-orange-600 to-amber-500 px-6 py-3 text-xs sm:text-sm font-bold text-white shadow-sm hover:brightness-105 cursor-pointer"
                >
                  <span>Get Fixed Written Quote</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="inline-flex items-center gap-2 rounded-full bg-white border border-slate-200 hover:border-sky-300 px-5 py-3 text-xs sm:text-sm font-bold text-slate-900 shadow-xs"
                >
                  <Phone className="w-4 h-4 text-sky-600" />
                  <span>Call {BUSINESS_INFO.phoneDisplay}</span>
                </a>
                <a
                  href={BUSINESS_INFO.whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-emerald-50 border border-emerald-200 hover:bg-emerald-600 px-5 py-3 text-xs sm:text-sm font-bold text-emerald-800 hover:text-white transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp Us</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-3xl bg-white border border-slate-200 p-3 shadow-md">
                <img
                  src={heroImage}
                  alt={displayTitle}
                  className="w-full h-64 sm:h-72 object-cover object-center rounded-2xl"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content + Sticky Sidebar */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Extracted Page Blocks */}
          <div className="lg:col-span-8 space-y-6">
            <div className="rounded-3xl bg-white border border-slate-200/90 p-6 sm:p-10 shadow-xs space-y-4 text-base sm:text-[17px] text-slate-700 leading-[1.75]">
              {page.blocks.length > 0 ? (
                page.blocks.map((block, idx) => {
                  if (block.tag === 'h1' && idx === 0) return null;
                  if (block.tag === 'h1' || block.tag === 'h2') {
                    return (
                      <h2
                        key={idx}
                        className="pt-4 text-xl sm:text-2xl font-extrabold text-slate-900 border-t border-slate-100 first:border-t-0 first:pt-0"
                      >
                        {block.text}
                      </h2>
                    );
                  }
                  if (block.tag === 'h3' || block.tag === 'h4') {
                    return (
                      <h3
                        key={idx}
                        className="pt-2 text-base sm:text-lg font-bold text-sky-800"
                      >
                        {block.text}
                      </h3>
                    );
                  }
                  if (block.tag === 'li') {
                    return (
                      <div key={idx} className="flex items-start gap-2.5 pl-1">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-1" />
                        <span>{block.text}</span>
                      </div>
                    );
                  }
                  return <p key={idx}>{block.text}</p>;
                })
              ) : (
                <p>
                  {BUSINESS_INFO.name} provides Gas Safe registered (#{BUSINESS_INFO.gasSafeId})
                  plumbing and heating engineering services across Dewsbury, Wakefield,
                  Huddersfield, Bradford, Halifax and surrounding West Yorkshire towns. Call{' '}
                  <strong>{BUSINESS_INFO.phoneDisplay}</strong> for immediate assistance.
                </p>
              )}
            </div>

            {/* Child Pages if Area Landing Page */}
            {childPages.length > 0 && (
              <div className="rounded-3xl bg-white border border-slate-200/90 p-6 sm:p-8 shadow-xs">
                <div className="font-mono text-[10.5px] font-bold uppercase tracking-wider text-sky-700 mb-3">
                  Local Services in {page.title}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {childPages.map((cp) => (
                    <Link
                      key={cp.path}
                      to={cp.path}
                      className="flex items-center justify-between gap-2 rounded-2xl bg-slate-50 hover:bg-sky-50 border border-slate-200 hover:border-sky-300 p-4 text-xs sm:text-sm font-bold text-slate-900 transition-colors"
                    >
                      <span>{cp.title}</span>
                      <ArrowUpRight className="w-4 h-4 text-sky-600 shrink-0" />
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sticky Sidebar */}
          <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
            <div className="rounded-3xl bg-white border border-slate-200 p-6 shadow-sm">
              <div className="font-mono text-[10.5px] font-bold uppercase tracking-wider text-orange-600">
                17 Thornleigh, Dewsbury WF12 9LB
              </div>
              <h3 className="mt-1.5 text-xl font-extrabold text-slate-900">
                Book a Gas Safe Engineer
              </h3>
              <p className="mt-2 text-sm sm:text-[15px] text-slate-600 leading-relaxed">
                Same-day repairs, fixed-price annual servicing, CP12 landlord certificates, and free
                boiler installation surveys.
              </p>

              <div className="mt-5 space-y-2.5">
                <button
                  type="button"
                  onClick={() =>
                    onOpenQuote(
                      matchingService?.id || 'boiler-installation',
                      matchingArea?.postcode || ''
                    )
                  }
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-orange-600 to-amber-500 px-5 py-3 text-xs font-bold text-white shadow-sm hover:brightness-105 cursor-pointer"
                >
                  <span>Instant Fixed Quote</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-sky-50 border border-sky-200 px-5 py-3 text-xs font-bold text-sky-900"
                >
                  <Phone className="w-4 h-4 text-sky-600" />
                  <span>{BUSINESS_INFO.phoneDisplay}</span>
                </a>
              </div>
            </div>

            <div className="rounded-3xl bg-white border border-slate-200 p-6 shadow-xs">
              <div className="font-mono text-[10.5px] font-bold uppercase tracking-wider text-sky-700 mb-3">
                All 9 Services
              </div>
              <ul className="space-y-2">
                {SERVICES_CATALOG.map((svc) => (
                  <li key={svc.id}>
                    <Link
                      to={svc.path}
                      className={`flex items-center justify-between rounded-xl px-3 py-2 text-xs font-bold transition-colors ${
                        svc.path === page.path
                          ? 'bg-sky-50 text-sky-800 border border-sky-200'
                          : 'text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      <span>{svc.name}</span>
                      <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-3xl bg-white border border-slate-200 p-6 shadow-xs">
              <div className="font-mono text-[10.5px] font-bold uppercase tracking-wider text-sky-700 mb-3">
                West Yorkshire Areas
              </div>
              <div className="flex flex-wrap gap-2">
                {WEST_YORKSHIRE_AREAS.map((area) => (
                  <Link
                    key={area.id}
                    to={area.path}
                    className={`inline-flex items-center gap-1 rounded-full border px-3 py-1.5 text-xs font-bold ${
                      area.path === page.path
                        ? 'bg-sky-600 border-sky-600 text-white'
                        : 'bg-slate-50 border-slate-200 text-slate-700 hover:border-sky-300'
                    }`}
                  >
                    <MapPin className="w-3 h-3" />
                    {area.shortName.split(' ')[0]}
                  </Link>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
