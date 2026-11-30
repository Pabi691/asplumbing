import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronDown,
  ArrowRight,
  BookOpen,
  Calendar,
  X,
  Phone,
  ShieldCheck,
  HelpCircle,
} from 'lucide-react';
import {
  FAQS,
  BLOG_POSTS,
  HERO_IMAGES,
  BUSINESS_INFO,
  type BlogPost,
} from '../data/siteData';

interface GuidesAndFaqSectionProps {
  onOpenQuote: (serviceId?: string) => void;
}

export function GuidesAndFaqSection({ onOpenQuote }: GuidesAndFaqSectionProps) {
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const [activePost, setActivePost] = useState<BlogPost | null>(null);

  useEffect(() => {
    if (!activePost) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActivePost(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activePost]);

  return (
    <>
      {/* ====================================================================
          FREQUENTLY ASKED QUESTIONS (LIGHT ACCORDION)
      ==================================================================== */}
      <section id="faq" className="relative py-16 sm:py-20 bg-white border-t border-slate-200/80">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left Image */}
            <div className="lg:col-span-5">
              <div className="rounded-3xl bg-slate-50 border border-slate-200 p-3 shadow-sm">
                <div className="relative rounded-2xl overflow-hidden bg-white">
                  <img
                    src={HERO_IMAGES.faqImage}
                    alt="A.S. Plumbing & Heating Boiler Inspection FAQ"
                    loading="lazy"
                    className="w-full h-80 sm:h-96 object-cover object-center"
                  />
                  <div className="absolute bottom-4 left-4 right-4 rounded-2xl bg-white/95 backdrop-blur-md border border-slate-200 p-4 shadow-sm">
                    <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-orange-600">
                      Straight Answers · No Jargon
                    </div>
                    <div className="mt-1 text-sm font-extrabold text-slate-900">
                      Need immediate advice on a boiler fault or leak?
                    </div>
                    <a
                      href={BUSINESS_INFO.phoneHref}
                      className="mt-2 inline-flex items-center gap-1.5 text-xs font-bold text-sky-700 hover:text-orange-600"
                    >
                      <Phone className="w-3.5 h-3.5" />
                      Ring {BUSINESS_INFO.phoneDisplay}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Accordion */}
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-50 border border-sky-200 px-3 py-1 font-mono text-[10.5px] font-bold uppercase tracking-[0.16em] text-sky-700">
                <HelpCircle className="w-3.5 h-3.5 text-sky-600" />
                Frequently Asked Questions
              </span>
              <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
                Got Questions? Ask Us Directly
              </h2>
              <p className="mt-2.5 text-base sm:text-lg text-slate-600 leading-relaxed">
                Plumbing and boiler issues can be stressful — especially when you are unsure of the
                cause or cost. Here are straight answers to the most common questions we get asked.
              </p>

              <div className="mt-6 space-y-3">
                {FAQS.map((faq, idx) => {
                  const isOpen = openFaqIdx === idx;
                  return (
                    <div
                      key={faq.question}
                      className={`rounded-2xl border transition-colors ${
                        isOpen
                          ? 'bg-sky-50/45 border-sky-300 shadow-xs'
                          : 'bg-white border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                        className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left cursor-pointer"
                      >
                        <span className="text-sm sm:text-base font-bold text-slate-900">
                          {faq.question}
                        </span>
                        <ChevronDown
                          className={`w-4 h-4 text-sky-600 shrink-0 transition-transform duration-200 ${
                            isOpen ? 'rotate-180 text-orange-600' : ''
                          }`}
                        />
                      </button>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.22 }}
                            className="overflow-hidden"
                          >
                            <div className="px-5 pb-4 text-sm sm:text-base text-slate-600 leading-relaxed">
                              {faq.answer}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          WEST YORKSHIRE HEATING & PLUMBING GUIDES (BLOG FROM WP DATABASE)
      ==================================================================== */}
      <section id="guides" className="relative py-16 sm:py-20 bg-[#F8FAFC] border-t border-slate-200/80">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-orange-50 border border-orange-200 px-3 py-1 font-mono text-[10.5px] font-bold uppercase tracking-[0.16em] text-orange-700">
                <BookOpen className="w-3.5 h-3.5 text-orange-600" />
                Local Heating &amp; Plumbing Guides
              </span>
              <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
                Practical Advice for Homeowners &amp; Landlords
              </h2>
              <p className="mt-2.5 text-base sm:text-lg text-slate-600 leading-relaxed">
                Written from real callouts across Dewsbury, Wakefield, Huddersfield &amp; Bradford —
                checks you can try safely and when to call a Gas Safe engineer.
              </p>
            </div>
            <Link
              to="/blog/"
              className="inline-flex items-center gap-2 rounded-full bg-white border border-slate-200 hover:border-sky-300 px-5 py-2.5 text-xs font-bold text-slate-900 shadow-xs transition-all self-start md:self-auto"
            >
              <span>Browse All {BLOG_POSTS.length} Guides</span>
              <ArrowRight className="w-3.5 h-3.5 text-sky-600" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {BLOG_POSTS.slice(0, 6).map((post, idx) => (
              <motion.article
                key={post.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="group flex flex-col rounded-3xl bg-white border border-slate-200/90 hover:border-sky-300 shadow-xs hover:shadow-lg transition-all overflow-hidden"
              >
                <div className="relative h-48 w-full overflow-hidden bg-slate-100">
                  <img
                    src={post.image}
                    alt={post.title}
                    loading="lazy"
                    className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-white/95 border border-slate-200 px-2.5 py-1 font-mono text-[10px] font-bold text-slate-700 shadow-2xs">
                    <Calendar className="w-3 h-3 text-sky-600" />
                    <span>{post.date}</span>
                  </div>
                </div>

                <div className="flex-1 p-5 sm:p-6 flex flex-col justify-between">
                  <div>
                    <h3 className="text-base sm:text-lg font-extrabold text-slate-900 group-hover:text-sky-700 transition-colors leading-snug line-clamp-2">
                      {post.title}
                    </h3>
                    <p className="mt-2.5 text-sm sm:text-base text-slate-600 leading-relaxed line-clamp-3">
                      {post.excerpt}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between">
                    <Link
                      to={post.path}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-sky-700 hover:text-orange-600 transition-colors"
                    >
                      <span>Read Full Guide</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                    </Link>
                    <button
                      type="button"
                      onClick={() => setActivePost(post)}
                      className="font-mono text-[10px] font-bold text-slate-500 hover:text-sky-700 cursor-pointer"
                    >
                      Quick Read
                    </button>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* ARTICLE READER MODAL (LIGHT THEME) */}
      <AnimatePresence>
        {activePost && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="blog-modal-title"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActivePost(null)}
              className="absolute inset-0 bg-slate-900/35 backdrop-blur-sm"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              className="relative z-10 w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-[24px] bg-white border border-slate-200 shadow-2xl"
            >
              <div className="relative h-56 w-full overflow-hidden bg-slate-100">
                <img
                  src={activePost.image}
                  alt={activePost.title}
                  className="w-full h-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-white via-white/15 to-transparent" />
                <button
                  type="button"
                  onClick={() => setActivePost(null)}
                  aria-label="Close guide"
                  className="absolute top-4 right-4 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/95 border border-slate-200 text-slate-700 hover:text-slate-950 shadow-sm cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-6 sm:p-8">
                <div className="flex flex-wrap items-center gap-2 font-mono text-[10.5px] font-bold text-sky-700 mb-2">
                  <ShieldCheck className="w-3.5 h-3.5 text-amber-500" />
                  <span>A.S. Plumbing Field Guide · {activePost.date}</span>
                </div>
                <h3
                  id="blog-modal-title"
                  className="text-xl sm:text-2xl font-extrabold text-slate-900 leading-snug"
                >
                  {activePost.title}
                </h3>

                <div className="mt-5 space-y-3.5 text-base text-slate-700 leading-[1.75]">
                  {activePost.blocks.map((block, bIdx) => {
                    if (block.tag === 'h2') {
                      return (
                        <h4
                          key={bIdx}
                          className="pt-3 text-base sm:text-lg font-extrabold text-slate-900"
                        >
                          {block.text}
                        </h4>
                      );
                    }
                    if (block.tag === 'h3') {
                      return (
                        <h5
                          key={bIdx}
                          className="pt-2 text-sm sm:text-base font-bold text-sky-800"
                        >
                          {block.text}
                        </h5>
                      );
                    }
                    if (block.tag === 'li') {
                      return (
                        <div key={bIdx} className="flex items-start gap-2 pl-2">
                          <span className="mt-2 h-1.5 w-1.5 rounded-full bg-orange-500 shrink-0" />
                          <span>{block.text}</span>
                        </div>
                      );
                    }
                    return <p key={bIdx}>{block.text}</p>;
                  })}
                </div>

                <div className="mt-7 pt-5 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setActivePost(null);
                      onOpenQuote('boiler-repair');
                    }}
                    className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-orange-600 to-amber-500 px-5 py-2.5 text-xs font-bold text-white shadow-sm hover:brightness-105 cursor-pointer"
                  >
                    <span>Book a Local Engineer</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                  <a
                    href={BUSINESS_INFO.phoneHref}
                    className="inline-flex items-center gap-2 rounded-full bg-slate-100 border border-slate-200 px-5 py-2.5 text-xs font-bold text-slate-900"
                  >
                    <Phone className="w-3.5 h-3.5 text-sky-600" />
                    <span>{BUSINESS_INFO.phoneDisplay}</span>
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
