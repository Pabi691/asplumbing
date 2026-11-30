import React, { useState, useMemo, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Search,
  Calendar,
  ArrowRight,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Home,
} from 'lucide-react';
import { BLOG_POSTS, BUSINESS_INFO } from '../data/siteData';

const POSTS_PER_PAGE = 12;

export function BlogArchivePage() {
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [page, setPage] = useState(1);

  useEffect(() => {
    document.title = `Blog & Heating Guides | ${BUSINESS_INFO.name}`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const categories = useMemo(() => {
    const set = new Set<string>(['All']);
    BLOG_POSTS.forEach((p) => p.categories.forEach((c) => set.add(c)));
    return Array.from(set).slice(0, 10);
  }, []);

  const filteredPosts = useMemo(() => {
    const q = query.trim().toLowerCase();
    return BLOG_POSTS.filter((p) => {
      const catOk =
        selectedCategory === 'All' || p.categories.includes(selectedCategory);
      const qOk =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.excerpt.toLowerCase().includes(q) ||
        p.slug.toLowerCase().includes(q);
      return catOk && qOk;
    });
  }, [query, selectedCategory]);

  const totalPages = Math.max(1, Math.ceil(filteredPosts.length / POSTS_PER_PAGE));
  const currentPage = Math.min(page, totalPages);
  const visiblePosts = filteredPosts.slice(
    (currentPage - 1) * POSTS_PER_PAGE,
    currentPage * POSTS_PER_PAGE
  );

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900">
      {/* Light Page Banner */}
      <section className="relative bg-gradient-to-br from-sky-50 via-white to-orange-50/60 border-b border-slate-200 py-12 sm:py-16">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-semibold text-slate-500 mb-4">
            <Link to="/" className="inline-flex items-center gap-1 hover:text-sky-700">
              <Home className="w-3.5 h-3.5" /> Home
            </Link>
            <span>»</span>
            <span className="text-slate-900">Blog &amp; Heating Guides</span>
          </nav>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-orange-50 border border-orange-200 px-3 py-1 font-mono text-[10.5px] font-bold uppercase tracking-[0.16em] text-orange-700">
                <BookOpen className="w-3.5 h-3.5" />
                {BLOG_POSTS.length} Local West Yorkshire Guides
              </span>
              <h1 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900">
                Plumbing &amp; Heating Knowledge Base
              </h1>
              <p className="mt-3 text-base sm:text-lg text-slate-600 leading-relaxed">
                Every guide from our West Yorkshire archive — covering boiler troubleshooting,
                CP12 rules, winter frost checks, and heating upgrades across Dewsbury, Wakefield,
                Huddersfield, Bradford, and Halifax.
              </p>
            </div>

            <div className="w-full lg:w-80">
              <div className="relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setPage(1);
                  }}
                  placeholder="Search all 102 guides..."
                  className="w-full rounded-2xl bg-white border border-slate-200 pl-10 pr-4 py-3 text-sm text-slate-900 shadow-xs focus:border-sky-500 focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* Category Filter Pills */}
          <div className="mt-6 flex flex-wrap gap-2">
            {categories.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setSelectedCategory(cat);
                    setPage(1);
                  }}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-bold border transition-colors cursor-pointer ${
                    active
                      ? 'bg-sky-600 border-sky-600 text-white'
                      : 'bg-white border-slate-200 text-slate-700 hover:border-sky-300'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Blog Grid */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <div className="mb-6 flex items-center justify-between text-xs font-mono text-slate-500">
            <span>
              Showing {visiblePosts.length} of {filteredPosts.length} articles (Page {currentPage} of {totalPages})
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {visiblePosts.map((post, idx) => (
              <motion.article
                key={post.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: Math.min(idx * 0.03, 0.2) }}
                className="group flex flex-col rounded-3xl bg-white border border-slate-200/90 hover:border-sky-300 shadow-xs hover:shadow-lg transition-all overflow-hidden"
              >
                <Link to={post.path} className="relative h-48 w-full overflow-hidden bg-slate-100 block">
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
                </Link>

                <div className="flex-1 p-5 sm:p-6 flex flex-col justify-between">
                  <div>
                    <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-orange-600 mb-1.5">
                      {post.categories[0]}
                    </div>
                    <h2 className="text-base sm:text-lg font-extrabold text-slate-900 group-hover:text-sky-700 transition-colors leading-snug line-clamp-2">
                      <Link to={post.path}>{post.title}</Link>
                    </h2>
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
                    <span className="font-mono text-[10px] text-slate-400 truncate max-w-[130px]">
                      {post.slug}
                    </span>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="mt-12 flex flex-wrap items-center justify-center gap-2">
              <button
                type="button"
                disabled={currentPage <= 1}
                onClick={() => {
                  setPage((p) => Math.max(1, p - 1));
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-1 rounded-full bg-white border border-slate-200 px-4 py-2 text-xs font-bold text-slate-700 disabled:opacity-40 cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" /> Prev
              </button>

              {Array.from({ length: totalPages }, (_, i) => i + 1).map((pNum) => (
                <button
                  key={pNum}
                  type="button"
                  onClick={() => {
                    setPage(pNum);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className={`h-9 w-9 rounded-full font-mono text-xs font-bold border transition-colors cursor-pointer ${
                    pNum === currentPage
                      ? 'bg-sky-600 border-sky-600 text-white'
                      : 'bg-white border-slate-200 text-slate-700 hover:border-sky-300'
                  }`}
                >
                  {pNum}
                </button>
              ))}

              <button
                type="button"
                disabled={currentPage >= totalPages}
                onClick={() => {
                  setPage((p) => Math.min(totalPages, p + 1));
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-1 rounded-full bg-white border border-slate-200 px-4 py-2 text-xs font-bold text-slate-700 disabled:opacity-40 cursor-pointer"
              >
                Next <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
