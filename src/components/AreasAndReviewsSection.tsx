import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  MapPin,
  Navigation,
  ArrowUpRight,
  Phone,
  Star,
  Quote,
  CheckCircle2,
  Search,
  ExternalLink,
} from 'lucide-react';
import {
  WEST_YORKSHIRE_AREAS,
  SURROUNDING_TOWNS,
  TESTIMONIALS,
  BUSINESS_INFO,
} from '../data/siteData';

interface AreasAndReviewsSectionProps {
  onOpenQuote: (serviceId?: string, postcode?: string) => void;
}

export function AreasAndReviewsSection({ onOpenQuote }: AreasAndReviewsSectionProps) {
  const [selectedAreaId, setSelectedAreaId] = useState(WEST_YORKSHIRE_AREAS[0].id);
  const [postcodeQuery, setPostcodeQuery] = useState('');
  const [postcodeResult, setPostcodeResult] = useState<string | null>(null);

  const activeArea =
    WEST_YORKSHIRE_AREAS.find((a) => a.id === selectedAreaId) || WEST_YORKSHIRE_AREAS[0];

  const handleCheckPostcode = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = postcodeQuery.trim().toUpperCase();
    if (!cleaned) return;
    if (cleaned.startsWith('WF12') || cleaned.startsWith('WF13') || cleaned.startsWith('WF16') || cleaned.startsWith('WF17')) {
      setPostcodeResult(`${cleaned} is in our Dewsbury & Batley core zone — typical ETA 20–30 mins.`);
      setSelectedAreaId('dewsbury');
    } else if (cleaned.startsWith('WF')) {
      setPostcodeResult(`${cleaned} is covered from our Dewsbury HQ — typical ETA 25–40 mins.`);
      setSelectedAreaId('wakefield');
    } else if (cleaned.startsWith('HD')) {
      setPostcodeResult(`${cleaned} is in our Huddersfield & Kirklees patch — typical ETA 30–45 mins.`);
      setSelectedAreaId('huddersfield');
    } else if (cleaned.startsWith('BD')) {
      setPostcodeResult(`${cleaned} is in our Bradford BD1–BD10 coverage area — typical ETA 35–45 mins.`);
      setSelectedAreaId('bradford');
    } else if (cleaned.startsWith('HX')) {
      setPostcodeResult(`${cleaned} is in our Halifax & Calder Valley patch — typical ETA 35–50 mins.`);
      setSelectedAreaId('halifax');
    } else {
      setPostcodeResult(
        `Postcode ${cleaned} checked — call ${BUSINESS_INFO.phoneDisplay} for immediate confirmation (we cover Mirfield, Cleckheaton, Ossett, Brighouse, LS11 & surrounding towns).`
      );
    }
  };

  return (
    <>
      {/* ====================================================================
          AREAS WE COVER ACROSS WEST YORKSHIRE (LIGHT ARCHITECTURAL HUB)
      ==================================================================== */}
      <section id="areas" className="relative py-16 sm:py-20 bg-white border-t border-slate-200/80">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-50 border border-sky-200 px-3 py-1 font-mono text-[10.5px] font-bold uppercase tracking-[0.16em] text-sky-700">
                <MapPin className="w-3.5 h-3.5 text-sky-600" />
                Centrally Based at 17 Thornleigh, Dewsbury WF12
              </span>
              <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
                Areas We Cover Across West Yorkshire
              </h2>
              <p className="mt-3 text-base sm:text-lg text-slate-600 leading-relaxed">
                Being genuinely local means shorter journeys to emergencies, knowing which merchants
                stock parts late on a Friday, and engineers who know every Yorkshire house type.
              </p>
            </div>

            {/* Instant Postcode Checker */}
            <form
              onSubmit={handleCheckPostcode}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 rounded-2xl bg-slate-50 border border-slate-200 p-2 w-full lg:w-auto"
            >
              <div className="relative flex-1 sm:w-52">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={postcodeQuery}
                  onChange={(e) => setPostcodeQuery(e.target.value.toUpperCase())}
                  placeholder="Enter postcode (e.g. WF12)"
                  aria-label="Check West Yorkshire postcode coverage"
                  className="w-full rounded-xl bg-white border border-slate-200 pl-9 pr-3 py-2 font-mono text-xs text-slate-900 placeholder:text-slate-400 focus:border-sky-500 focus:outline-none"
                />
              </div>
              <button
                type="submit"
                className="rounded-xl bg-sky-600 hover:bg-sky-700 px-4 py-2 text-xs font-bold text-white transition-colors cursor-pointer"
              >
                Check ETA
              </button>
            </form>
          </div>

          {postcodeResult && (
            <div className="mb-6 rounded-2xl bg-emerald-50 border border-emerald-200 px-4 py-3 text-xs sm:text-sm font-semibold text-emerald-900 flex items-center justify-between gap-3">
              <span className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                {postcodeResult}
              </span>
              <button
                type="button"
                onClick={() => onOpenQuote('boiler-repair', postcodeQuery)}
                className="rounded-full bg-emerald-600 hover:bg-emerald-700 px-3.5 py-1 text-[11px] font-bold text-white shrink-0 cursor-pointer"
              >
                Book Now
              </button>
            </div>
          )}

          {/* District Switcher Cards + Active District Spotlight */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Left 5 District Selectors */}
            <div className="lg:col-span-5 flex flex-col gap-2.5">
              {WEST_YORKSHIRE_AREAS.map((area) => {
                const active = area.id === activeArea.id;
                return (
                  <button
                    key={area.id}
                    type="button"
                    onClick={() => setSelectedAreaId(area.id)}
                    className={`flex items-center justify-between gap-4 rounded-2xl border p-4 text-left transition-all cursor-pointer ${
                      active
                        ? 'bg-sky-50/80 border-sky-400 shadow-sm'
                        : 'bg-white border-slate-200 hover:border-slate-300 hover:bg-slate-50/60'
                    }`}
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <div
                        className={`flex h-10 w-10 items-center justify-center rounded-xl border shrink-0 ${
                          active
                            ? 'bg-sky-600 border-sky-600 text-white'
                            : 'bg-slate-50 border-slate-200 text-sky-600'
                        }`}
                      >
                        <Navigation className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <div className="text-sm font-extrabold text-slate-900 truncate">
                          {area.name}
                        </div>
                        <div className="font-mono text-[11px] font-semibold text-sky-700">
                          {area.postcode}
                        </div>
                      </div>
                    </div>

                    <div className="text-right shrink-0">
                      <div className="font-mono text-xs font-bold text-slate-900">
                        {area.eta}
                      </div>
                      <div className="text-[10.5px] text-emerald-700 font-semibold">
                        {area.distance}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Right Active District Engineering Card */}
            <motion.div
              key={activeArea.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
              className="lg:col-span-7 rounded-3xl bg-slate-50/80 border border-slate-200/90 p-5 sm:p-6 flex flex-col justify-between shadow-sm"
            >
              <div>
                <div className="relative h-60 sm:h-72 w-full rounded-2xl overflow-hidden bg-white border border-slate-200">
                  <img
                    src={activeArea.image}
                    alt={`Plumbers and Heating Engineers in ${activeArea.name}`}
                    className="w-full h-full object-cover object-center"
                  />
                  <div className="absolute top-4 left-4 rounded-full bg-white/95 border border-slate-200 px-3.5 py-1.5 text-xs font-extrabold text-slate-900 shadow-sm">
                    {activeArea.badge}
                  </div>
                  <div className="absolute bottom-4 right-4 rounded-full bg-emerald-50/95 border border-emerald-200 px-3.5 py-1.5 font-mono text-xs font-bold text-emerald-800 shadow-sm">
                    ETA {activeArea.eta} · {activeArea.engineers}
                  </div>
                </div>

                <div className="mt-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-2xl font-extrabold text-slate-900">
                      Plumbers &amp; Heating Engineers in {activeArea.name}
                    </h3>
                    <span className="font-mono text-xs font-bold text-sky-700 bg-sky-50 border border-sky-200 px-3 py-1 rounded-full">
                      {activeArea.postcode}
                    </span>
                  </div>

                  <p className="mt-3 text-base text-slate-700 leading-relaxed">
                    {activeArea.localNote}
                  </p>

                  <div className="mt-4 rounded-2xl bg-white border border-slate-200 p-4">
                    <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      Towns &amp; Neighbourhoods Covered
                    </div>
                    <div className="mt-1 text-xs sm:text-sm font-semibold text-slate-800">
                      {activeArea.includes}
                    </div>
                    {activeArea.subPages && activeArea.subPages.length > 0 && (
                      <div className="mt-3 pt-3 border-t border-slate-100 flex flex-wrap gap-1.5">
                        {activeArea.subPages.map((sp) => (
                          <Link
                            key={sp.path}
                            to={sp.path}
                            className="inline-flex items-center gap-1 rounded-full bg-sky-50 hover:bg-sky-100 border border-sky-200 px-2.5 py-1 text-[11px] font-bold text-sky-800"
                          >
                            <span>{sp.title}</span>
                            <ArrowUpRight className="w-3 h-3" />
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>

              <div className="mt-5 pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => onOpenQuote('boiler-repair', activeArea.postcode)}
                    className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-orange-600 to-amber-500 px-6 py-2.5 text-xs font-bold text-white shadow-sm hover:brightness-105 transition-all cursor-pointer"
                  >
                    <span>Book Engineer in {activeArea.name.split(' ')[0]}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                  <Link
                    to={activeArea.path}
                    className="inline-flex items-center gap-1.5 rounded-full bg-sky-50 hover:bg-sky-100 border border-sky-200 px-4 py-2.5 text-xs font-bold text-sky-900 transition-colors"
                  >
                    <span>View {activeArea.name.split(' ')[0]} Page</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="inline-flex items-center gap-2 rounded-full bg-white border border-slate-200 hover:border-sky-300 px-5 py-2.5 text-xs font-bold text-slate-900 transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-sky-600" />
                  <span>Call {BUSINESS_INFO.phoneDisplay}</span>
                </a>
              </div>
            </motion.div>
          </div>

          {/* Surrounding Towns Pill Cloud */}
          <div className="mt-10 rounded-3xl bg-gradient-to-r from-sky-50/80 via-white to-orange-50/50 border border-slate-200 p-6 sm:p-8 text-center">
            <div className="font-mono text-[10.5px] font-bold uppercase tracking-[0.16em] text-sky-700 mb-2">
              Also Regularly Covering Surrounding Towns
            </div>
            <p className="text-sm sm:text-base text-slate-600 max-w-2xl mx-auto mb-5 leading-relaxed">
              Not sure if we cover your street? Ring {BUSINESS_INFO.phoneDisplay} and we will tell
              you in ten seconds — we would rather tell you honestly than leave you waiting.
            </p>
            <div className="flex flex-wrap justify-center gap-2">
              {SURROUNDING_TOWNS.map((town) => (
                <button
                  key={town}
                  type="button"
                  onClick={() => onOpenQuote('boiler-repair', town)}
                  className="rounded-full bg-white hover:bg-sky-50 border border-slate-200 hover:border-sky-300 px-3.5 py-1.5 text-xs font-semibold text-slate-800 shadow-2xs transition-colors cursor-pointer"
                >
                  {town}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          VERIFIED CUSTOMER TESTIMONIALS (LIGHT CARDS)
      ==================================================================== */}
      <section className="relative py-16 sm:py-20 bg-[#F8FAFC] border-t border-slate-200/80">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 border border-amber-200 px-3 py-1 font-mono text-[10.5px] font-bold uppercase tracking-[0.16em] text-amber-800">
                <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-500" />
                5.0 Rated Across West Yorkshire
              </span>
              <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
                What Local Customers Say
              </h2>
            </div>

            <a
              href={BUSINESS_INFO.googleReviewsUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-white border border-slate-200 hover:border-sky-300 px-5 py-2.5 text-xs font-bold text-slate-900 shadow-xs transition-all self-start sm:self-auto"
            >
              <span>Read More Google Reviews</span>
              <ExternalLink className="w-3.5 h-3.5 text-sky-600" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {TESTIMONIALS.map((t, idx) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="flex flex-col justify-between rounded-3xl bg-white border border-slate-200/90 p-6 shadow-xs hover:shadow-md transition-shadow"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <div className="flex items-center gap-0.5 text-amber-400">
                      {[...Array(5)].map((_, sIdx) => (
                        <Star key={sIdx} className="w-4 h-4 fill-amber-400 text-amber-500" />
                      ))}
                    </div>
                    <Quote className="w-5 h-5 text-sky-200" />
                  </div>
                  <p className="text-base text-slate-700 leading-relaxed">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between">
                  <div>
                    <div className="text-sm font-extrabold text-slate-900">
                      {t.name}
                    </div>
                    <div className="text-[11px] text-slate-500 font-medium">
                      {t.location} · {t.service}
                    </div>
                  </div>
                  <span className="font-mono text-[10px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full">
                    Verified
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
