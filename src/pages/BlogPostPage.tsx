import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Home,
  Calendar,
  ShieldCheck,
  Phone,
  MessageCircle,
  ArrowRight,
  ArrowLeft,
} from 'lucide-react';
import { BLOG_POSTS, BUSINESS_INFO, type BlogPost } from '../data/siteData';

interface BlogPostPageProps {
  post: BlogPost;
  onOpenQuote: (serviceId?: string) => void;
}

export function BlogPostPage({ post, onOpenQuote }: BlogPostPageProps) {
  useEffect(() => {
    document.title = `${post.seoTitle} | ${BUSINESS_INFO.shortName}`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [post]);

  const related = BLOG_POSTS.filter((p) => p.id !== post.id).slice(0, 3);

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900">
      <section className="bg-gradient-to-br from-sky-50 via-white to-orange-50/50 border-b border-slate-200 py-10 sm:py-14">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs font-semibold text-slate-500 mb-4">
            <Link to="/" className="inline-flex items-center gap-1 hover:text-sky-700">
              <Home className="w-3.5 h-3.5" /> Home
            </Link>
            <span>»</span>
            <Link to="/blog/" className="hover:text-sky-700">
              Blog
            </Link>
            <span>»</span>
            <span className="text-slate-900 truncate max-w-md">{post.title}</span>
          </nav>

          <div className="flex flex-wrap items-center gap-3 mb-3">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 border border-amber-200 px-3 py-1 font-mono text-[10.5px] font-bold text-amber-900">
              <ShieldCheck className="w-3.5 h-3.5 text-amber-600" />
              Gas Safe #{BUSINESS_INFO.gasSafeId}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white border border-slate-200 px-3 py-1 font-mono text-[10.5px] font-semibold text-slate-600">
              <Calendar className="w-3.5 h-3.5 text-sky-600" />
              {post.date}
            </span>
          </div>

          <h1 className="max-w-4xl text-2xl sm:text-4xl font-extrabold tracking-tight text-slate-900 leading-tight">
            {post.title}
          </h1>
        </div>
      </section>

      <section className="py-12">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Article Content */}
          <article className="lg:col-span-8 rounded-3xl bg-white border border-slate-200/90 p-6 sm:p-10 shadow-xs">
            <div className="rounded-2xl overflow-hidden bg-slate-100 border border-slate-200 mb-8">
              <img
                src={post.image}
                alt={post.title}
                className="w-full max-h-[420px] object-cover object-center"
              />
            </div>

            <div className="space-y-4 text-base sm:text-[17px] text-slate-700 leading-[1.75]">
              {post.blocks.map((block, idx) => {
                if (block.tag === 'h1' || block.tag === 'h2') {
                  return (
                    <h2
                      key={idx}
                      className="pt-4 text-xl sm:text-2xl font-extrabold text-slate-900"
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
                    <div key={idx} className="flex items-start gap-2.5 pl-2">
                      <span className="mt-2 h-2 w-2 rounded-full bg-orange-500 shrink-0" />
                      <span>{block.text}</span>
                    </div>
                  );
                }
                return <p key={idx}>{block.text}</p>;
              })}
            </div>

            <div className="mt-10 pt-6 border-t border-slate-200 flex items-center justify-between">
              <Link
                to="/blog/"
                className="inline-flex items-center gap-2 rounded-full bg-slate-100 hover:bg-slate-200 px-5 py-2.5 text-xs font-bold text-slate-800"
              >
                <ArrowLeft className="w-4 h-4" />
                Back to All {BLOG_POSTS.length} Guides
              </Link>
            </div>
          </article>

          {/* Sticky Engineer Sidebar */}
          <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
            <div className="rounded-3xl bg-white border border-slate-200 p-6 shadow-sm">
              <div className="font-mono text-[10.5px] font-bold uppercase tracking-wider text-orange-600">
                24/7 Local Engineer Support
              </div>
              <h3 className="mt-1.5 text-xl font-extrabold text-slate-900">
                Need Help With Your Boiler or Heating?
              </h3>
              <p className="mt-2 text-sm sm:text-[15px] text-slate-600 leading-relaxed">
                Speak directly with Mr. Mullah (Gas Safe #{BUSINESS_INFO.gasSafeId}) serving
                Dewsbury, Wakefield, Huddersfield, Bradford &amp; Halifax.
              </p>

              <div className="mt-5 space-y-2.5">
                <button
                  type="button"
                  onClick={() => onOpenQuote('boiler-repair')}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-orange-600 to-amber-500 px-5 py-3 text-xs font-bold text-white shadow-sm hover:brightness-105 cursor-pointer"
                >
                  <span>Request Fixed Written Quote</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-sky-50 border border-sky-200 hover:bg-sky-100 px-5 py-3 text-xs font-bold text-sky-900"
                >
                  <Phone className="w-4 h-4 text-sky-600" />
                  <span>Call {BUSINESS_INFO.phoneDisplay}</span>
                </a>
                <a
                  href={BUSINESS_INFO.whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-emerald-50 border border-emerald-200 hover:bg-emerald-600 px-5 py-3 text-xs font-bold text-emerald-800 hover:text-white transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp Engineer</span>
                </a>
              </div>
            </div>

            <div className="rounded-3xl bg-white border border-slate-200 p-6 shadow-xs">
              <div className="font-mono text-[10.5px] font-bold uppercase tracking-wider text-sky-700 mb-4">
                More Heating Guides
              </div>
              <div className="space-y-4">
                {related.map((rel) => (
                  <Link
                    key={rel.id}
                    to={rel.path}
                    className="group flex items-start gap-3"
                  >
                    <img
                      src={rel.image}
                      alt={rel.title}
                      className="w-16 h-16 rounded-xl object-cover border border-slate-200 shrink-0"
                    />
                    <div className="min-w-0">
                      <div className="text-xs font-bold text-slate-900 group-hover:text-sky-700 line-clamp-2">
                        {rel.title}
                      </div>
                      <div className="mt-1 font-mono text-[10px] text-slate-400">
                        {rel.date}
                      </div>
                    </div>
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
