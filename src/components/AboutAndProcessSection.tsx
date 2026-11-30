import React from 'react';
import { motion } from 'framer-motion';
import {
  ShieldCheck,
  UserCheck,
  Home,
  Receipt,
  Phone,
  Award,
  CheckCircle2,
  MessageCircle,
} from 'lucide-react';
import { BUSINESS_INFO, HERO_IMAGES } from '../data/siteData';

interface AboutAndProcessSectionProps {
  onOpenGasSafe: () => void;
  onOpenQuote: (serviceId?: string) => void;
}

export function AboutAndProcessSection({
  onOpenGasSafe,
  onOpenQuote,
}: AboutAndProcessSectionProps) {
  const pillars = [
    {
      icon: ShieldCheck,
      title: 'Check our credentials in 30 seconds',
      body: 'Our Gas Safe registration number is 211549. Enter it on gassaferegister.co.uk to inspect every domestic gas category we hold. Our engineer shows his ID card at the door without being asked.',
      accent: 'text-amber-600 bg-amber-50 border-amber-200',
    },
    {
      icon: UserCheck,
      title: 'The same engineer, not a call-centre rota',
      body: 'We are an owner-led team led by Mr. Mullah, so you deal directly with the engineer doing the work — straight answers, zero upselling, and someone who remembers your heating system.',
      accent: 'text-sky-600 bg-sky-50 border-sky-200',
    },
    {
      icon: Home,
      title: 'We know West Yorkshire housing stock',
      body: '600mm stone terraces in Halifax & Huddersfield, back-to-backs in Bradford, 1930s semis around Wakefield, and converted mills with tricky pipe runs — we have worked on them all.',
      accent: 'text-orange-600 bg-orange-50 border-orange-200',
    },
    {
      icon: Receipt,
      title: 'Straight pricing before any work starts',
      body: 'We diagnose first and give you a clear fixed price including parts. It does not change unless we uncover something hidden and agree it with you beforehand.',
      accent: 'text-emerald-600 bg-emerald-50 border-emerald-200',
    },
  ];

  const strengths = [
    {
      img: '/images/10019-min.png',
      title: 'Heating Engineers',
      desc: 'Gas Safe #211549 & G3 certified boiler and central heating specialists.',
    },
    {
      img: '/images/10020-min.png',
      title: 'Friendly & Tidy',
      desc: 'Dust sheets, boot covers, respectful communication and clean work.',
    },
    {
      img: '/images/10021-min.png',
      title: '15+ Years Local',
      desc: 'Trusted across Dewsbury and West Yorkshire by returning homeowners & landlords.',
    },
  ];

  const steps = [
    {
      num: '01',
      img: '/images/expert1.png',
      title: 'Ring or message us',
      desc: 'Tell us what the problem is on 07866 623870 or WhatsApp. If it is an emergency, we tell you straight away when we can get to you.',
    },
    {
      num: '02',
      img: '/images/expert2.png',
      title: 'We diagnose & quote clearly',
      desc: 'For repairs we diagnose properly and aim to fix on the first visit. For boiler installations we survey and send a fixed written quote.',
    },
    {
      num: '03',
      img: '/images/expert3.png',
      title: 'Completed & certified',
      desc: 'We leave your home spotless and hand over all paperwork — Gas Safe certification, CP12 record, Benchmark logbook & Building Control notice.',
    },
  ];

  return (
    <section id="about-us" className="relative py-16 sm:py-20 bg-[#F8FAFC] border-t border-slate-200/80">
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
        {/* TOP SPLIT: WHY PEOPLE IN WEST YORKSHIRE CALL US + LEAD ENGINEER */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 xl:gap-12 items-center">
          {/* Left Visual Collage */}
          <motion.div
            initial={{ opacity: 0, x: -18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-5 space-y-4"
          >
            <div className="relative rounded-3xl bg-white p-3 border border-slate-200 shadow-[0_24px_60px_-20px_rgba(15,23,42,0.16)]">
              <div className="relative rounded-2xl overflow-hidden bg-slate-100">
                <img
                  src={HERO_IMAGES.engineerHome}
                  alt="A.S. Plumbing and Heating Engineers in West Yorkshire"
                  loading="lazy"
                  className="w-full h-72 sm:h-80 object-cover object-center"
                />
                <div className="absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-white/95 border border-slate-200 px-3 py-1.5 text-xs font-extrabold text-slate-900 shadow-sm">
                  <Award className="w-4 h-4 text-amber-500" />
                  <span>Mr. Mullah · Lead Engineer</span>
                </div>
                <div className="absolute bottom-4 right-4 rounded-xl bg-white/95 border border-slate-200 px-3.5 py-2 shadow-sm">
                  <div className="font-mono text-[10px] font-bold uppercase text-sky-600">
                    15+ Years Local
                  </div>
                  <div className="text-xs font-extrabold text-slate-900">
                    Dewsbury WF12 Base
                  </div>
                </div>
              </div>
            </div>

            {/* Lead Engineer Qualification Card */}
            <div className="rounded-2xl bg-white border border-slate-200/90 p-5 shadow-xs flex flex-col sm:flex-row items-start sm:items-center gap-4">
              <img
                src={HERO_IMAGES.aboutTeam}
                alt="Gas Safe & G3 Certified Engineer"
                loading="lazy"
                className="w-20 h-20 rounded-2xl object-cover border border-slate-200 shrink-0"
              />
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-orange-600">
                    Gas Safe #211549 · G3 Certified
                  </span>
                </div>
                <h3 className="mt-1 text-base font-extrabold text-slate-900">
                  Owner-Led Accountability
                </h3>
                <p className="mt-1 text-sm text-slate-600 leading-relaxed">
                  Qualified for all domestic natural gas appliances, unvented hot water pressure vessels (G3), and fully covered by public liability insurance.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Narrative & 4 Pillars */}
          <motion.div
            initial={{ opacity: 0, x: 18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-7"
          >
            <span className="inline-flex items-center gap-1.5 rounded-full bg-orange-50 border border-orange-200 px-3 py-1 font-mono text-[10.5px] font-bold uppercase tracking-[0.16em] text-orange-700">
              About A.S. Plumbing &amp; Heating Engineers
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
              Why People Across West Yorkshire Call Us
            </h2>
            <p className="mt-3 text-base sm:text-lg text-slate-600 leading-relaxed">
              We are an owner-led plumbing and heating business based at 17 Thornleigh in Dewsbury.
              Most of our work comes from repeat customers and word-of-mouth recommendations because
              we turn up when we say we will and tell you honestly what needs doing.
            </p>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {pillars.map((p) => {
                const Icon = p.icon;
                return (
                  <div
                    key={p.title}
                    className="rounded-2xl bg-white border border-slate-200/90 p-5 shadow-xs hover:border-sky-300 transition-colors"
                  >
                    <div
                      className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border ${p.accent} mb-3`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-base font-extrabold text-slate-900">
                      {p.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                      {p.body}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Strengths Row + Emergency CTA */}
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3">
              {strengths.map((st) => (
                <div
                  key={st.title}
                  className="flex items-start gap-3 rounded-2xl bg-white border border-slate-200/80 p-3.5"
                >
                  <img
                    src={st.img}
                    alt={st.title}
                    className="w-11 h-11 object-contain shrink-0"
                    loading="lazy"
                  />
                  <div>
                    <div className="text-sm font-extrabold text-sky-700">
                      {st.title}
                    </div>
                    <p className="mt-0.5 text-xs sm:text-[13px] text-slate-600 leading-snug">
                      {st.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 rounded-2xl bg-gradient-to-r from-orange-50 via-amber-50/70 to-sky-50 border border-orange-200/80 p-5 flex flex-wrap items-center justify-between gap-4">
              <div>
                <h3 className="text-base font-extrabold text-slate-900">
                  Round-the-clock for genuine emergencies
                </h3>
                <p className="mt-0.5 text-sm text-slate-600">
                  Water coming through a ceiling or zero heating? Ring us directly at any hour.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={onOpenGasSafe}
                  className="rounded-full bg-white border border-amber-300 px-4 py-2 text-xs font-bold text-amber-900 hover:bg-amber-50 transition-colors cursor-pointer"
                >
                  Verify Gas Safe #211549
                </button>
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="inline-flex items-center gap-2 rounded-full bg-orange-600 hover:bg-orange-700 px-5 py-2 text-xs font-bold text-white shadow-sm transition-colors"
                >
                  <Phone className="w-3.5 h-3.5" />
                  Call {BUSINESS_INFO.phoneDisplay}
                </a>
              </div>
            </div>
          </motion.div>
        </div>

        {/* HOW IT WORKS — 3 SIMPLE STEPS (LIGHT ARCHITECTURAL TIMELINE) */}
        <div className="mt-20">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="font-mono text-[10.5px] font-bold uppercase tracking-[0.16em] text-sky-600">
              3-Step Engineering Workflow
            </span>
            <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold text-slate-900">
              How It Works — From First Call to Certified Finish
            </h2>
          </div>

          <div className="relative grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            <div
              aria-hidden="true"
              className="hidden md:block absolute top-16 left-[18%] right-[18%] h-0.5 bg-gradient-to-r from-sky-200 via-orange-300 to-emerald-200"
            />
            {steps.map((step, idx) => (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="relative z-10 flex flex-col items-center text-center rounded-3xl bg-white border border-slate-200/90 p-7 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="relative mb-5">
                  <div className="w-28 h-28 rounded-full overflow-hidden border-4 border-white shadow-md ring-2 ring-sky-100">
                    <img
                      src={step.img}
                      alt={step.title}
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <span className="absolute -bottom-1 -right-1 flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-sky-600 to-sky-500 font-mono text-xs font-extrabold text-white shadow-sm ring-2 ring-white">
                    {step.num}
                  </span>
                </div>
                <h3 className="text-lg font-extrabold text-slate-900">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm sm:text-base text-slate-600 leading-relaxed">
                  {step.desc}
                </p>
              </motion.div>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => onOpenQuote('boiler-installation')}
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-orange-600 to-amber-500 hover:brightness-105 px-6 py-3 text-xs font-bold text-white shadow-sm transition-all cursor-pointer"
            >
              <CheckCircle2 className="w-4 h-4 text-white" />
              <span>Book Your Survey or Repair</span>
            </button>
            <a
              href={BUSINESS_INFO.whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-emerald-50 hover:bg-emerald-600 border border-emerald-200 px-6 py-3 text-xs font-bold text-emerald-800 hover:text-white transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Message on WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
