import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useTransform,
  useMotionTemplate,
} from 'framer-motion';
import {
  Flame,
  Droplets,
  Wrench,
  ShieldCheck,
  Phone,
  Mail,
  MapPin,
  Clock,
  ChevronDown,
  ChevronRight,
  ChevronLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Check,
  X,
  Menu,
  MessageCircle,
  Gauge,
  Thermometer,
  AlertTriangle,
  FileCheck2,
  Sparkles,
  Star,
  Zap,
  Navigation,
  Plus,
  Minus,
  Send,
  Award,
  Radio,
  Waves,
  ShowerHead,
} from 'lucide-react';

// ============================================================================
// BUSINESS DATA & SERVICE CATALOG — A.S. PLUMBING & HEATING ENGINEERS
// ============================================================================
export const HERO_BUSINESS_INFO = {
  name: 'A.S. Plumbing & Heating Engineers',
  shortName: 'A.S. Plumbing',
  address: '17 Thornleigh, Dewsbury WF12 9LB, UK',
  phoneDisplay: '07866 623870',
  phoneHref: 'tel:+447866623870',
  whatsappHref:
    'https://wa.me/447866623870?text=Hi%20A.S.%20Plumbing%2C%20I%20would%20like%20to%20request%20a%20quote.',
  email: 'info@a-s-plumbing.co.uk',
  gasSafeId: '211549',
  hours: 'Open 24/7',
};

export const HERO_SERVICES = [
  {
    id: 'boiler-installation',
    name: 'Boiler Installation',
    shortDesc: 'A-rated gas boiler supply & fitting with free survey and fixed written quote.',
    tag: 'Up to 10yr Warranty',
    category: 'heating',
    icon: Flame,
  },
  {
    id: 'boiler-repair',
    name: 'Boiler Repair & Breakdown',
    shortDesc: 'Rapid fault diagnostics & first-visit fixes with stocked engineer vans.',
    tag: 'Same-Day Fix',
    category: 'emergency',
    icon: Wrench,
  },
  {
    id: 'boiler-service',
    name: 'Boiler Service',
    shortDesc: 'Comprehensive annual safety & efficiency servicing to protect warranties.',
    tag: 'Annual Check',
    category: 'heating',
    icon: Gauge,
  },
  {
    id: 'landlord-cp12',
    name: 'Landlord Gas Safety (CP12)',
    shortDesc: 'Legally required annual gas safety inspections & same-day digital certificates.',
    tag: 'Fast Turnaround',
    category: 'heating',
    icon: FileCheck2,
  },
  {
    id: 'gas-central-heating',
    name: 'Gas Central Heating',
    shortDesc: 'Full heating design, radiator upgrades, and smart thermostat controls.',
    tag: 'Smart Controls',
    category: 'heating',
    icon: Thermometer,
  },
  {
    id: 'unvented-cylinders',
    name: 'Unvented Cylinder Installation',
    shortDesc: 'High-pressure mains hot water cylinder installations & G3 servicing.',
    tag: 'G3 Certified',
    category: 'plumbing',
    icon: Waves,
  },
  {
    id: 'power-flushing',
    name: 'Power Flushing',
    shortDesc: 'Deep chemical sludge removal to eliminate radiator cold spots & noise.',
    tag: 'Restore Flow',
    category: 'heating',
    icon: Zap,
  },
  {
    id: 'toilet-sink-repairs',
    name: 'Toilet & Sink Repairs',
    shortDesc: 'Leaking taps, cistern valves, burst pipes, traps, and bathroom plumbing.',
    tag: 'No Callout Surprises',
    category: 'plumbing',
    icon: ShowerHead,
  },
  {
    id: 'emergency-plumber',
    name: 'Emergency Plumber',
    shortDesc: '24/7 rapid response for leaks, burst pipes, and no-heat breakdowns.',
    tag: '24/7 Rapid ETA',
    category: 'emergency',
    icon: AlertTriangle,
  },
];

export interface HeroModeConfig {
  id: 'heating' | 'plumbing' | 'emergency';
  label: string;
  mobileLabel: string;
  icon: typeof Flame;
  accentHex: string;
  secondaryHex: string;
  spotlightRgba: string;
  borderGlow: string;
  beamGradient: string;
  telemetryTitle: string;
  telemetryBadge: string;
  pressureBar: number;
  pressureLabel: string;
  pressurePercent: number;
  statusText: string;
  defaultServiceId: string;
}

export const HERO_MODES: Record<'heating' | 'plumbing' | 'emergency', HeroModeConfig> = {
  heating: {
    id: 'heating',
    label: 'Heating & Boilers',
    mobileLabel: 'Heating',
    icon: Flame,
    accentHex: '#EA580C',
    secondaryHex: '#F97316',
    spotlightRgba: 'rgba(249, 115, 22, 0.12)',
    borderGlow: 'rgba(234, 88, 12, 0.35)',
    beamGradient:
      'conic-gradient(from 0deg, transparent 0deg, transparent 255deg, rgba(249,115,22,0.22) 295deg, #F97316 330deg, #FBBF24 348deg, transparent 360deg)',
    telemetryTitle: 'Smart Boiler Diagnostics',
    telemetryBadge: 'ErP A-RATED · GAS SAFE',
    pressureBar: 1.5,
    pressureLabel: '1.5 BAR — Optimal',
    pressurePercent: 62,
    statusText: 'Combustion & Flow Nominal',
    defaultServiceId: 'boiler-installation',
  },
  plumbing: {
    id: 'plumbing',
    label: 'Plumbing & Leaks',
    mobileLabel: 'Plumbing',
    icon: Droplets,
    accentHex: '#0284C7',
    secondaryHex: '#00A3E0',
    spotlightRgba: 'rgba(14, 165, 233, 0.12)',
    borderGlow: 'rgba(2, 132, 199, 0.35)',
    beamGradient:
      'conic-gradient(from 0deg, transparent 0deg, transparent 255deg, rgba(14,165,233,0.22) 295deg, #00A3E0 330deg, #38BDF8 348deg, transparent 360deg)',
    telemetryTitle: 'Mains Pressure & Flow',
    telemetryBadge: 'CRYO FLOW · G3 UNVENTED',
    pressureBar: 3.2,
    pressureLabel: '3.2 BAR — Mains Strong',
    pressurePercent: 78,
    statusText: 'Zero-Leak Seal Verified',
    defaultServiceId: 'unvented-cylinders',
  },
  emergency: {
    id: 'emergency',
    label: '24/7 Emergency',
    mobileLabel: 'Emergency',
    icon: AlertTriangle,
    accentHex: '#E11D48',
    secondaryHex: '#F43F5E',
    spotlightRgba: 'rgba(225, 29, 72, 0.11)',
    borderGlow: 'rgba(225, 29, 72, 0.35)',
    beamGradient:
      'conic-gradient(from 0deg, transparent 0deg, transparent 255deg, rgba(244,63,94,0.24) 295deg, #E11D48 330deg, #FB923C 348deg, transparent 360deg)',
    telemetryTitle: '24/7 Rapid Dispatch',
    telemetryBadge: 'PRIORITY CALLOUT · LIVE',
    pressureBar: 0.4,
    pressureLabel: 'LOW PRESSURE — Alert',
    pressurePercent: 22,
    statusText: 'Engineer Ready for Immediate Dispatch',
    defaultServiceId: 'emergency-plumber',
  },
};

const FLIP_WORDS = [
  'Boiler Breakdowns',
  'New Installations',
  'Central Heating',
  '24/7 Emergencies',
];

const WEST_YORKSHIRE_AREAS = [
  {
    id: 'dewsbury',
    name: 'Dewsbury WF12',
    postcode: 'WF12 9LB',
    eta: '20–30 mins',
    engineers: '2 Engineers Nearby',
    distance: 'HQ Base',
  },
  {
    id: 'batley',
    name: 'Batley',
    postcode: 'WF17',
    eta: '25–35 mins',
    engineers: '2 Engineers Nearby',
    distance: '2.4 miles',
  },
  {
    id: 'mirfield',
    name: 'Mirfield',
    postcode: 'WF14',
    eta: '25–35 mins',
    engineers: '1 Engineer Active',
    distance: '3.8 miles',
  },
  {
    id: 'wakefield',
    name: 'Wakefield',
    postcode: 'WF1',
    eta: '30–40 mins',
    engineers: '2 Engineers Nearby',
    distance: '6.1 miles',
  },
  {
    id: 'huddersfield',
    name: 'Huddersfield',
    postcode: 'HD1',
    eta: '35–45 mins',
    engineers: '1 Engineer Active',
    distance: '8.2 miles',
  },
  {
    id: 'halifax',
    name: 'Halifax & Bradford',
    postcode: 'HX1 / BD1',
    eta: '35–50 mins',
    engineers: 'On-Call Van Ready',
    distance: '11.4 miles',
  },
];

const BOILER_BRANDS = [
  { name: 'Worcester Bosch', tag: 'Accredited Fit', logo: '/images/worcester.png' },
  { name: 'Vaillant', tag: 'High Efficiency', logo: '/images/Vaillant.png' },
  { name: 'Ideal Heating', tag: 'UK Engineered', logo: '/images/idealheatinglogo.jpg' },
  { name: 'Baxi', tag: 'Parts Stocked', logo: '/images/baxi_new.jpg' },
  { name: 'Viessmann', tag: 'German Precision', logo: '/images/viessmann_new_logo.jpg' },
  { name: 'Glow-worm', tag: 'Service & Repair', logo: '/images/glow_worm_nbew.jpg' },
  { name: 'Potterton', tag: 'Parts & Service', logo: '/images/potterton.png' },
  { name: 'Ariston', tag: 'Combi & Cylinders', logo: '/images/logo-ariston_new.png' },
  { name: 'Ferroli', tag: 'Diagnostics', logo: '/images/ferroli.jpg' },
  { name: 'Ravenheat', tag: 'Local Support', logo: '/images/ravenheat_new.png' },
];

const GAS_SAFE_CAPABILITIES = [
  'Natural Gas Domestic Boilers (Install, Service & Repair)',
  'Gas Central Heating Systems & Smart Controls',
  'Landlord Gas Safety Records (CP12 Inspections)',
  'Unvented Hot Water Storage Systems (G3)',
  'Gas Pipework Testing, Purging & Leak Detection',
  'Vented & Unvented Flue Integrity Diagnostics',
];

// ============================================================================
// BRAND LOGO — LIGHT THEME WITH ORIGINAL A.S. PLUMBING ASSET + MARK
// ============================================================================
export const ASBrandLogo = ({ compact = false }: { compact?: boolean }) => (
  <div className="flex items-center gap-2 sm:gap-2.5 min-w-0 select-none">
    <div className="relative flex items-center justify-center h-9 sm:h-10 px-1.5 sm:px-2 rounded-xl bg-white border border-slate-200/90 shadow-sm shrink-0">
      <img
        src="/images/logo.png"
        alt="A.S. Plumbing and Heating Engineers"
        className="h-6 sm:h-7 w-auto object-contain"
        onError={(e) => {
          (e.currentTarget as HTMLImageElement).style.display = 'none';
        }}
      />
    </div>
    {!compact && (
      <div className="flex flex-col leading-none min-w-0">
        <span className="truncate text-[13px] sm:text-[15px] font-extrabold tracking-tight text-slate-900">
          A.S. Plumbing <span className="text-orange-600">&amp;</span> Heating
        </span>
        <span className="mt-1 font-mono text-[10.5px] sm:text-[11px] uppercase tracking-[0.1em] sm:tracking-[0.14em] text-slate-500 truncate">
          <span className="hidden sm:inline">Engineers · Dewsbury WF12</span>
          <span className="sm:hidden">Dewsbury · WF12</span>
        </span>
      </div>
    )}
  </div>
);

// ============================================================================
// MAGIC UI / ACETERNITY / 21ST.DEV INSPIRED PRIMITIVES (LIGHT THEME)
// ============================================================================

export const NumberTicker = ({
  target,
  decimals = 0,
  suffix = '',
  prefix = '',
}: {
  target: number;
  decimals?: number;
  suffix?: string;
  prefix?: string;
}) => {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    let startTimestamp: number | null = null;
    const duration = 1250;
    let rafId: number;

    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const elapsed = timestamp - startTimestamp;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(target * eased);
      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [target]);

  const formatted =
    decimals > 0 ? displayValue.toFixed(decimals) : Math.round(displayValue).toString();

  return (
    <span>
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
};

export const FlipWords = ({
  words,
  accentHex,
  duration = 3000,
}: {
  words: string[];
  accentHex: string;
  duration?: number;
}) => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % words.length);
    }, duration);
    return () => clearInterval(timer);
  }, [words.length, duration]);

  return (
    <span className="relative inline-grid align-baseline overflow-visible">
      <span
        aria-hidden="true"
        className="col-start-1 row-start-1 invisible select-none font-extrabold"
      >
        Boiler Breakdowns
      </span>
      <AnimatePresence mode="wait">
        <motion.span
          key={words[index]}
          initial={{ opacity: 0, y: 18, filter: 'blur(8px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          exit={{ opacity: 0, y: -18, filter: 'blur(8px)' }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          style={{
            backgroundImage: `linear-gradient(100deg, #0F172A 4%, ${accentHex} 52%, #0284C7 100%)`,
          }}
          className="col-start-1 row-start-1 bg-clip-text text-transparent font-extrabold pb-0.5"
        >
          {words[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
};

const PressureGaugeSVG = ({
  pressureBar,
  percent,
  accentHex,
}: {
  pressureBar: number;
  percent: number;
  accentHex: string;
}) => {
  const radius = 36;
  const circumference = Math.PI * radius;
  const dashOffset =
    circumference - (Math.min(100, Math.max(0, percent)) / 100) * circumference;

  return (
    <div className="relative flex flex-col items-center justify-center w-[86px] sm:w-[108px] shrink-0">
      <svg viewBox="0 0 100 62" className="w-full h-auto overflow-visible">
        <path
          d="M 14 52 A 36 36 0 0 1 86 52"
          fill="none"
          stroke="rgba(148, 163, 184, 0.28)"
          strokeWidth="7"
          strokeLinecap="round"
        />
        {[0, 25, 50, 75, 100].map((tick) => {
          const angle = Math.PI - (tick / 100) * Math.PI;
          const x1 = 50 + 27 * Math.cos(angle);
          const y1 = 52 - 27 * Math.sin(angle);
          const x2 = 50 + 30.5 * Math.cos(angle);
          const y2 = 52 - 30.5 * Math.sin(angle);
          return (
            <line
              key={tick}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke="rgba(100, 116, 139, 0.45)"
              strokeWidth="1.2"
              strokeLinecap="round"
            />
          );
        })}
        <motion.path
          d="M 14 52 A 36 36 0 0 1 86 52"
          fill="none"
          stroke={accentHex}
          strokeWidth="7"
          strokeLinecap="round"
          strokeDasharray={circumference}
          animate={{ strokeDashoffset: dashOffset }}
          transition={{ type: 'spring', stiffness: 120, damping: 20 }}
          style={{ filter: `drop-shadow(0 2px 5px ${accentHex}44)` }}
        />
        <text
          x="50"
          y="46"
          textAnchor="middle"
          className="fill-slate-900 font-mono text-[15px] font-bold"
        >
          {pressureBar.toFixed(1)}
        </text>
        <text
          x="50"
          y="58"
          textAnchor="middle"
          className="fill-slate-500 font-mono text-[9px] uppercase tracking-widest"
        >
          BAR
        </text>
      </svg>
    </div>
  );
};

// ============================================================================
// SHARED SMART BOILER & SYSTEM TELEMETRY MODULE
// ============================================================================
const BoilerTelemetryModule = ({
  activeMode,
  boilerTemp,
  setBoilerTemp,
}: {
  activeMode: HeroModeConfig;
  boilerTemp: number;
  setBoilerTemp: React.Dispatch<React.SetStateAction<number>>;
}) => {
  const efficiencyPct = Math.round(97 - (boilerTemp - 55) * 0.25);

  return (
    <div className="rounded-2xl bg-slate-50/95 border border-slate-200/90 p-3.5">
      <div className="flex items-center justify-between gap-2 mb-2.5">
        <div className="flex items-center gap-2 min-w-0">
          <activeMode.icon
            className="w-4 h-4 shrink-0"
            style={{ color: activeMode.accentHex }}
          />
          <h3 className="text-sm sm:text-[15px] font-bold text-slate-900 truncate">
            {activeMode.telemetryTitle}
          </h3>
        </div>
        <span className="font-mono text-xs font-semibold px-2.5 py-0.5 rounded-md bg-emerald-50 border border-emerald-200 text-emerald-700 shrink-0">
          {efficiencyPct}% ErP A
        </span>
      </div>

      <div className="flex flex-row items-center gap-3 sm:gap-4">
        <PressureGaugeSVG
          pressureBar={activeMode.pressureBar}
          percent={activeMode.pressurePercent}
          accentHex={activeMode.accentHex}
        />

        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-2">
            <div className="min-w-0">
              <div className="text-xs sm:text-[13px] font-medium text-slate-500 truncate">
                Condensing Flow Target
              </div>
              <div className="mt-0.5 flex flex-wrap items-baseline gap-x-1.5">
                <span className="font-mono text-xl sm:text-2xl font-extrabold text-slate-900">
                  {boilerTemp}°C
                </span>
                <span
                  className="font-mono text-[11px] sm:text-xs font-semibold uppercase"
                  style={{ color: activeMode.accentHex }}
                >
                  {boilerTemp <= 62 ? 'Eco Condensing' : 'Boost Output'}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                aria-label="Decrease target temperature"
                onClick={() => setBoilerTemp((t) => Math.max(55, t - 1))}
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-white border border-slate-200 text-slate-700 hover:border-slate-300 hover:bg-slate-100 transition-colors cursor-pointer shadow-xs"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                aria-label="Increase target temperature"
                onClick={() => setBoilerTemp((t) => Math.min(75, t + 1))}
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-white border border-slate-200 text-slate-700 hover:border-slate-300 hover:bg-slate-100 transition-colors cursor-pointer shadow-xs"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <div className="mt-2 flex items-center gap-2">
            <span className="font-mono text-xs text-slate-400">55°C</span>
            <input
              type="range"
              min={55}
              max={75}
              value={boilerTemp}
              aria-label="Boiler flow temperature slider"
              onChange={(e) => setBoilerTemp(Number(e.target.value))}
              style={{ accentColor: activeMode.accentHex }}
              className="w-full h-1.5 rounded-lg bg-slate-200 cursor-pointer"
            />
            <span className="font-mono text-xs text-slate-400">75°C</span>
          </div>

          <div className="mt-2 flex items-center justify-between gap-2 text-xs font-mono text-slate-600">
            <span className="truncate font-medium">{activeMode.pressureLabel}</span>
            <span className="flex items-center gap-1.5 shrink-0 text-slate-700">
              <span
                className="inline-block h-1.5 w-1.5 rounded-full animate-pulse"
                style={{ backgroundColor: activeMode.accentHex }}
              />
              {activeMode.id === 'plumbing' ? 'Flow 18 L/min' : 'Modulating'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// RIGHT COLUMN 3D TILT ENGINEERING COMMAND SHOWCASE (LIGHT ARCHITECTURAL GLASS)
// ============================================================================
const EngineeringCommandCard = ({
  activeMode,
  selectedArea,
  boilerTemp,
  setBoilerTemp,
  onSelectArea,
  onBookInArea,
  onOpenWhatsApp,
}: {
  activeMode: HeroModeConfig;
  selectedArea: (typeof WEST_YORKSHIRE_AREAS)[number];
  boilerTemp: number;
  setBoilerTemp: React.Dispatch<React.SetStateAction<number>>;
  onSelectArea: (area: (typeof WEST_YORKSHIRE_AREAS)[number]) => void;
  onBookInArea: (area: (typeof WEST_YORKSHIRE_AREAS)[number]) => void;
  onOpenWhatsApp: () => void;
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [chatStep, setChatStep] = useState(0);

  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);
  const rotateX = useSpring(useTransform(mouseY, [0, 1], [4, -4]), {
    stiffness: 180,
    damping: 22,
  });
  const rotateY = useSpring(useTransform(mouseX, [0, 1], [-4, 4]), {
    stiffness: 180,
    damping: 22,
  });
  const glareX = useSpring(useTransform(mouseX, [0, 1], [0, 100]), {
    stiffness: 180,
    damping: 24,
  });
  const glareY = useSpring(useTransform(mouseY, [0, 1], [0, 100]), {
    stiffness: 180,
    damping: 24,
  });
  const glareBg = useMotionTemplate`radial-gradient(360px circle at ${glareX}% ${glareY}%, ${activeMode.spotlightRgba}, transparent 68%)`;

  useEffect(() => {
    const t1 = setTimeout(() => setChatStep(1), 650);
    const t2 = setTimeout(() => setChatStep(2), 1850);
    const t3 = setTimeout(() => setChatStep(3), 2850);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, []);

  const replayWhatsApp = () => {
    setChatStep(0);
    setTimeout(() => setChatStep(1), 350);
    setTimeout(() => setChatStep(2), 1250);
    setTimeout(() => setChatStep(3), 2100);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    mouseX.set(Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width)));
    mouseY.set(Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height)));
  };

  const handleMouseLeave = () => {
    mouseX.set(0.5);
    mouseY.set(0.5);
  };

  return (
    <div className="relative w-full" style={{ perspective: 1300 }}>
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
        }}
        className="group relative rounded-[26px] p-[1.5px] overflow-hidden shadow-[0_28px_70px_-18px_rgba(15,23,42,0.16)]"
      >
        {/* Magic UI Rotating Conic Border Beam */}
        <div
          aria-hidden="true"
          className="absolute inset-[-110%] animate-border-beam opacity-85 transition-all duration-500"
          style={{ background: activeMode.beamGradient }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 rounded-[26px] border border-slate-200/80 pointer-events-none"
        />

        {/* Light Glass Command Surface */}
        <div className="relative rounded-[24.5px] bg-white/95 backdrop-blur-2xl p-4 sm:p-5 overflow-hidden">
          <motion.div
            aria-hidden="true"
            style={{ background: glareBg }}
            className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          />

          {/* Top Previous Hero Visual Strip inside Showcase */}
          <div className="relative z-10 mb-3.5 rounded-2xl overflow-hidden border border-slate-200/90 bg-slate-50 shadow-sm">
            <img
              src="/images/asBackk.webp"
              alt="A.S. Plumbing & Heating Engineers West Yorkshire"
              className="hidden sm:block w-full h-36 md:h-40 object-cover object-center transition-transform duration-700 group-hover:scale-[1.02]"
            />
            <img
              src="/images/asbanner_ph_resize_1_50.webp"
              alt="A.S. Plumbing & Heating Engineers West Yorkshire"
              className="block sm:hidden w-full h-36 object-cover object-center"
            />
            <div className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-white/95 via-white/70 to-transparent pointer-events-none" />
            <div className="absolute top-2.5 left-2.5 inline-flex items-center gap-1.5 rounded-full bg-white/95 border border-slate-200 px-2.5 py-1 text-[10px] font-bold text-slate-900 shadow-sm">
              <ShieldCheck className="w-3.5 h-3.5 text-amber-500" />
              Gas Safe #211549 · 15+ Yrs
            </div>
            <div className="absolute bottom-2 right-2.5 inline-flex items-center gap-1.5 rounded-full bg-emerald-50/95 border border-emerald-200 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-emerald-700 shadow-sm">
              <Radio className="w-3 h-3 animate-pulse text-emerald-600" />
              WF12 LIVE
            </div>
          </div>

          {/* Top Console Header */}
          <div className="hidden lg:flex relative z-10 items-center justify-between gap-2 pb-3 border-b border-slate-200/80">
            <div className="flex items-center gap-2">
              <span
                className="flex h-2.5 w-2.5 rounded-full"
                style={{
                  backgroundColor: activeMode.accentHex,
                  boxShadow: `0 0 8px ${activeMode.accentHex}66`,
                }}
              />
              <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.15em] text-slate-600">
                {activeMode.telemetryBadge}
              </span>
            </div>
            <span className="font-mono text-[10px] font-semibold text-sky-700 bg-sky-50 border border-sky-200 px-2.5 py-0.5 rounded-full">
              {activeMode.statusText}
            </span>
          </div>

          <div className="relative z-10 mt-3.5 flex flex-col gap-3">
            {/* MODULE A: INTERACTIVE SMART BOILER & SYSTEM TELEMETRY (Desktop — on mobile shown right below Mode Switcher) */}
            <div className="hidden lg:block">
              <BoilerTelemetryModule
                activeMode={activeMode}
                boilerTemp={boilerTemp}
                setBoilerTemp={setBoilerTemp}
              />
            </div>

            {/* MODULE B: LIVE WEST YORKSHIRE AREA & ETA CHECKER */}
            <div className="rounded-2xl bg-slate-50/90 border border-slate-200/90 p-3.5 sm:p-4">
              <div className="flex items-center justify-between gap-2 mb-2.5">
                <div className="flex items-center gap-2">
                  <Navigation className="w-4 h-4 text-sky-600 shrink-0" />
                  <span className="text-sm sm:text-[15px] font-bold text-slate-900">
                    West Yorkshire Live Engineer ETA
                  </span>
                </div>
                <span className="font-mono text-xs font-medium text-slate-500 shrink-0">
                  {selectedArea.distance}
                </span>
              </div>

              <div className="flex flex-wrap gap-1.5 sm:gap-2">
                {WEST_YORKSHIRE_AREAS.map((area) => {
                  const active = area.id === selectedArea.id;
                  return (
                    <button
                      key={area.id}
                      type="button"
                      onClick={() => onSelectArea(area)}
                      className={`rounded-lg px-3 py-1.5 text-[13px] font-semibold border transition-all cursor-pointer ${
                        active
                          ? 'bg-sky-50 border-sky-400 text-sky-900 shadow-xs'
                          : 'bg-white border-slate-200 text-slate-700 hover:text-slate-900 hover:border-slate-300'
                      }`}
                    >
                      {area.name}
                    </button>
                  );
                })}
              </div>

              <div className="mt-3 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-white border border-slate-200 px-3.5 py-2.5 shadow-2xs">
                <div className="flex items-center gap-3.5">
                  <div>
                    <div className="text-[11px] font-mono uppercase tracking-wider text-slate-500">
                      Est. Arrival
                    </div>
                    <div className="font-mono text-sm sm:text-[15px] font-bold text-slate-900">
                      {selectedArea.eta}
                    </div>
                  </div>
                  <div className="h-7 w-px bg-slate-200" />
                  <div>
                    <div className="text-[11px] font-mono uppercase tracking-wider text-slate-500">
                      Local Van Status
                    </div>
                    <div className="flex items-center gap-1.5 text-[13px] sm:text-sm font-semibold text-emerald-700">
                      <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse shrink-0" />
                      {selectedArea.engineers}
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onBookInArea(selectedArea)}
                  className="inline-flex items-center gap-1 rounded-lg bg-orange-50 hover:bg-orange-600 border border-orange-200 hover:border-orange-600 px-3.5 py-1.5 text-[13px] font-bold text-orange-700 hover:text-white transition-all cursor-pointer"
                >
                  <span>Book in {selectedArea.name.split(' ')[0]}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* MODULE C: MODERNIZED LIVE WHATSAPP DISPATCH PREVIEW */}
            <div className="rounded-2xl bg-gradient-to-br from-emerald-50/75 via-white to-sky-50/40 border border-emerald-200/80 p-3.5 sm:p-4">
              <div className="flex items-center justify-between gap-2 mb-2.5">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-100 border border-emerald-300 text-emerald-700 shrink-0">
                    <MessageCircle className="w-4 h-4" />
                  </div>
                  <div className="leading-tight">
                    <div className="text-sm font-bold text-slate-900">
                      A.S. Plumbing Dispatch
                    </div>
                    <div className="text-xs font-medium text-emerald-700 flex items-center gap-1.5 mt-0.5">
                      <span className="h-2 w-2 rounded-full bg-emerald-500 shrink-0" />
                      Online now · Replies in ~2 mins
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={replayWhatsApp}
                  className="font-mono text-xs font-semibold text-slate-500 hover:text-emerald-700 transition-colors cursor-pointer"
                >
                  Replay
                </button>
              </div>

              <div className="space-y-2 min-h-[88px]">
                <AnimatePresence>
                  {chatStep >= 1 && (
                    <motion.div
                      initial={{ opacity: 0, x: 14, scale: 0.96 }}
                      animate={{ opacity: 1, x: 0, scale: 1 }}
                      transition={{ duration: 0.3 }}
                      className="ml-auto max-w-[88%] rounded-2xl rounded-tr-sm bg-sky-50 border border-sky-200 px-3.5 py-2 text-[13.5px] text-slate-800 shadow-2xs"
                    >
                      Hi, I need a quote to replace my boiler.
                      <span className="ml-2 font-mono text-[11px] text-sky-700 whitespace-nowrap">
                        3:40 PM ✓✓
                      </span>
                    </motion.div>
                  )}

                  {chatStep === 2 && (
                    <motion.div
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="inline-flex items-center gap-1 rounded-2xl rounded-tl-sm bg-white border border-slate-200 px-3 py-2"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-bounce" />
                      <span
                        className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-bounce"
                        style={{ animationDelay: '0.15s' }}
                      />
                      <span
                        className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-bounce"
                        style={{ animationDelay: '0.3s' }}
                      />
                    </motion.div>
                  )}

                  {chatStep >= 3 && (
                    <motion.div
                      initial={{ opacity: 0, x: -14, scale: 0.96 }}
                      animate={{ opacity: 1, x: 0, scale: 1 }}
                      transition={{ duration: 0.35 }}
                      className="mr-auto max-w-[94%] rounded-2xl rounded-tl-sm bg-white border border-emerald-200 px-3.5 py-2 text-[13.5px] text-slate-800 leading-relaxed shadow-2xs"
                    >
                      No worries! Calling you now to arrange a free survey &amp; fixed written quote.
                      <span className="ml-2 font-mono text-[11px] font-semibold text-emerald-700 whitespace-nowrap">
                        3:41 PM
                      </span>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <div className="mt-2.5 pt-2.5 border-t border-emerald-200/70 flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-xs text-slate-500">
                  Direct to Gas Safe engineer
                </span>
                <button
                  type="button"
                  onClick={onOpenWhatsApp}
                  className="inline-flex items-center gap-1.5 rounded-full bg-emerald-600 hover:bg-emerald-700 px-4 py-1.5 text-[13px] font-bold text-white shadow-xs transition-all cursor-pointer"
                >
                  <Send className="w-3 h-3" />
                  <span>Message on WhatsApp</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

// ============================================================================
// SHADCN-STYLE 3-STEP INSTANT FIXED QUOTE & EMERGENCY CALLBACK MODAL (LIGHT)
// ============================================================================
export const QuoteModal = ({
  isOpen,
  onClose,
  initialServiceId,
  initialPostcode,
  onShowToast,
}: {
  isOpen: boolean;
  onClose: () => void;
  initialServiceId?: string;
  initialPostcode?: string;
  onShowToast: (msg: string) => void;
}) => {
  const [step, setStep] = useState(1);
  const [serviceId, setServiceId] = useState(initialServiceId || 'boiler-installation');
  const [urgency, setUrgency] = useState('Within 48 Hours');
  const [postcode, setPostcode] = useState(initialPostcode || '');
  const [boilerType, setBoilerType] = useState('Combi');
  const [notes, setNotes] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [reference, setReference] = useState<string | null>(null);

  useEffect(() => {
    if (initialServiceId) setServiceId(initialServiceId);
  }, [initialServiceId]);

  useEffect(() => {
    if (initialPostcode) setPostcode(initialPostcode);
  }, [initialPostcode]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  const selectedService =
    HERO_SERVICES.find((s) => s.id === serviceId) || HERO_SERVICES[0];

  const handleResetAndClose = () => {
    setReference(null);
    setStep(1);
    onClose();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const refId = `AS-2115-${Math.floor(1000 + Math.random() * 9000)}`;
    setReference(refId);
    fetch('http://localhost:4000/api/leads', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        reference: refId,
        name,
        phone,
        email,
        postcode: postcode || 'WF12 9LB',
        serviceId,
        urgency,
        boilerType,
        notes,
        sourcePage: typeof window !== 'undefined' ? window.location.pathname : '/',
      }),
    }).catch(() => {});
    onShowToast(`Quote request ${refId} dispatched to our Dewsbury engineers.`);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="quote-dialog-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleResetAndClose}
            className="absolute inset-0 bg-slate-900/35 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 14 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-xl max-h-[92vh] overflow-y-auto rounded-[24px] bg-white border border-slate-200 shadow-[0_32px_90px_-15px_rgba(15,23,42,0.28)]"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 left-1/4 h-44 w-56 rounded-full bg-orange-200/45 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 right-1/4 h-44 w-56 rounded-full bg-sky-200/45 blur-3xl"
            />

            <div className="relative p-5 sm:p-7">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] font-bold uppercase tracking-[0.16em] text-orange-600">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    Gas Safe #{HERO_BUSINESS_INFO.gasSafeId} · Fixed Written Quote
                  </span>
                  <h2
                    id="quote-dialog-title"
                    className="mt-1 text-xl sm:text-2xl font-extrabold text-slate-900"
                  >
                    {reference ? 'Dispatch Request Confirmed' : 'Instant Quote & Callback'}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={handleResetAndClose}
                  aria-label="Close quote modal"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 border border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-200 transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {!reference && (
                <div className="mt-5 grid grid-cols-3 gap-2">
                  {[
                    { num: 1, label: 'Service & Urgency' },
                    { num: 2, label: 'Postcode & System' },
                    { num: 3, label: 'Contact Details' },
                  ].map((s) => {
                    const active = step === s.num;
                    const done = step > s.num;
                    return (
                      <button
                        key={s.num}
                        type="button"
                        onClick={() => {
                          if (s.num < step) setStep(s.num);
                        }}
                        className={`flex items-center gap-2 rounded-xl border px-2.5 py-2 text-left transition-all ${
                          active
                            ? 'bg-orange-50 border-orange-300 text-slate-900'
                            : done
                            ? 'bg-emerald-50 border-emerald-300 text-emerald-800 cursor-pointer'
                            : 'bg-slate-50 border-slate-200 text-slate-400'
                        }`}
                      >
                        <span
                          className={`flex h-5 w-5 items-center justify-center rounded-full font-mono text-[10px] font-bold shrink-0 ${
                            active
                              ? 'bg-orange-600 text-white'
                              : done
                              ? 'bg-emerald-600 text-white'
                              : 'bg-slate-200 text-slate-600'
                          }`}
                        >
                          {done ? <Check className="w-3 h-3" /> : s.num}
                        </span>
                        <span className="text-[11px] font-semibold truncate">{s.label}</span>
                      </button>
                    );
                  })}
                </div>
              )}

              {reference ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.96, y: 12 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{ type: 'spring', stiffness: 260, damping: 24 }}
                  className="mt-6 rounded-2xl bg-emerald-50/70 border border-emerald-200 p-6 text-center"
                >
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 border border-emerald-300 text-emerald-700">
                    <CheckCircle2 className="w-7 h-7" />
                  </div>
                  <h3 className="mt-4 text-xl font-bold text-slate-900">
                    We&apos;re On It{name ? `, ${name}` : ''}!
                  </h3>
                  <p className="mt-1.5 text-sm sm:text-base text-slate-600 leading-relaxed">
                    Your enquiry for{' '}
                    <span className="text-orange-700 font-semibold">
                      {selectedService.name}
                    </span>{' '}
                    ({urgency}) in{' '}
                    <span className="font-mono font-semibold text-sky-700">
                      {postcode || 'WF12'}
                    </span>{' '}
                    has been prepared for our Dewsbury engineer team.
                  </p>

                  <div className="mt-4 grid grid-cols-2 gap-2.5 text-left rounded-xl bg-white border border-slate-200 p-3.5 font-mono text-xs">
                    <div>
                      <div className="text-[10px] text-slate-400 uppercase">
                        Job Reference
                      </div>
                      <div className="mt-0.5 text-orange-600 font-bold">
                        {reference}
                      </div>
                    </div>
                    <div>
                      <div className="text-[10px] text-slate-400 uppercase">
                        Expected Callback
                      </div>
                      <div className="mt-0.5 text-emerald-700 font-bold">
                        {urgency === 'Emergency Now' ? 'Under 10 mins' : 'Within 30 mins'}
                      </div>
                    </div>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
                    <a
                      href={HERO_BUSINESS_INFO.phoneHref}
                      className="inline-flex items-center gap-2 rounded-full bg-orange-600 hover:bg-orange-700 px-5 py-2.5 text-xs font-bold text-white transition-colors"
                    >
                      <Phone className="w-3.5 h-3.5" />
                      Call {HERO_BUSINESS_INFO.phoneDisplay} Now
                    </a>
                    <a
                      href={HERO_BUSINESS_INFO.whatsappHref}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-emerald-600 hover:bg-emerald-700 px-5 py-2.5 text-xs font-bold text-white transition-colors"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      WhatsApp Engineer
                    </a>
                  </div>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-5">
                  <AnimatePresence mode="wait">
                    {step === 1 && (
                      <motion.div
                        key="step-1"
                        initial={{ opacity: 0, x: 12 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -12 }}
                        transition={{ duration: 0.22 }}
                        className="space-y-4"
                      >
                        <div>
                          <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                            1. Select Required Service
                          </label>
                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                            {HERO_SERVICES.map((svc) => {
                              const Icon = svc.icon;
                              const active = svc.id === serviceId;
                              return (
                                <button
                                  key={svc.id}
                                  type="button"
                                  onClick={() => setServiceId(svc.id)}
                                  className={`flex items-center gap-2 rounded-xl border px-3 py-2.5 text-left transition-all cursor-pointer ${
                                    active
                                      ? 'bg-sky-50 border-sky-500 text-sky-950 shadow-xs'
                                      : 'bg-slate-50 border-slate-200 text-slate-700 hover:border-slate-300'
                                  }`}
                                >
                                  <Icon
                                    className={`w-4 h-4 shrink-0 ${
                                      active ? 'text-sky-600' : 'text-slate-400'
                                    }`}
                                  />
                                  <span className="text-xs font-semibold leading-tight">
                                    {svc.name}
                                  </span>
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        <div>
                          <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                            2. Urgency Level
                          </label>
                          <div className="grid grid-cols-3 gap-2">
                            {[
                              {
                                label: 'Emergency Now',
                                sub: '24/7 Rapid Callout',
                                activeCls: 'bg-rose-50 border-rose-400 text-rose-900',
                              },
                              {
                                label: 'Within 48 Hours',
                                sub: 'Priority Booking',
                                activeCls: 'bg-orange-50 border-orange-400 text-orange-900',
                              },
                              {
                                label: 'Planned Quote',
                                sub: 'Free Site Survey',
                                activeCls: 'bg-sky-50 border-sky-400 text-sky-900',
                              },
                            ].map((u) => {
                              const isSelected = urgency === u.label;
                              return (
                                <button
                                  key={u.label}
                                  type="button"
                                  onClick={() => setUrgency(u.label)}
                                  className={`rounded-xl border px-3 py-2.5 text-left transition-all cursor-pointer ${
                                    isSelected
                                      ? u.activeCls
                                      : 'bg-slate-50 border-slate-200 text-slate-700 hover:border-slate-300'
                                  }`}
                                >
                                  <div className="text-xs font-bold">{u.label}</div>
                                  <div className="mt-0.5 text-[10px] opacity-80">
                                    {u.sub}
                                  </div>
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        <div className="pt-2 flex justify-end">
                          <button
                            type="button"
                            onClick={() => setStep(2)}
                            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-orange-600 to-amber-500 px-6 py-2.5 text-xs font-bold text-white shadow-sm hover:brightness-105 transition-all cursor-pointer"
                          >
                            <span>Continue to Property Details</span>
                            <ChevronRight className="w-4 h-4" />
                          </button>
                        </div>
                      </motion.div>
                    )}

                    {step === 2 && (
                      <motion.div
                        key="step-2"
                        initial={{ opacity: 0, x: 12 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -12 }}
                        transition={{ duration: 0.22 }}
                        className="space-y-4"
                      >
                        <div>
                          <label
                            htmlFor="quote-postcode"
                            className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5"
                          >
                            UK Postcode (West Yorkshire)
                          </label>
                          <input
                            id="quote-postcode"
                            type="text"
                            required
                            placeholder="WF12 9LB"
                            value={postcode}
                            onChange={(e) => setPostcode(e.target.value.toUpperCase())}
                            className="w-full rounded-xl bg-slate-50 border border-slate-200 px-3.5 py-2.5 font-mono text-sm text-slate-900 placeholder:text-slate-400 focus:border-sky-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-500/20"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                            Current Boiler / System Type
                          </label>
                          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                            {['Combi', 'System', 'Regular', 'Unsure'].map((type) => {
                              const active = boilerType === type;
                              return (
                                <button
                                  key={type}
                                  type="button"
                                  onClick={() => setBoilerType(type)}
                                  className={`rounded-xl border px-3 py-2 text-xs font-semibold transition-all cursor-pointer ${
                                    active
                                      ? 'bg-orange-50 border-orange-400 text-orange-900'
                                      : 'bg-slate-50 border-slate-200 text-slate-700 hover:border-slate-300'
                                  }`}
                                >
                                  {type}
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        <div>
                          <label
                            htmlFor="quote-notes"
                            className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5"
                          >
                            Brief Notes or Fault Code (Optional)
                          </label>
                          <textarea
                            id="quote-notes"
                            rows={3}
                            placeholder="e.g. Worcester boiler showing EA error, or quote for 3-bed semi combi upgrade..."
                            value={notes}
                            onChange={(e) => setNotes(e.target.value)}
                            className="w-full rounded-xl bg-slate-50 border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-sky-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-500/20 resize-none"
                          />
                        </div>

                        <div className="pt-2 flex items-center justify-between">
                          <button
                            type="button"
                            onClick={() => setStep(1)}
                            className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-200 cursor-pointer"
                          >
                            <ChevronLeft className="w-4 h-4" />
                            Back
                          </button>
                          <button
                            type="button"
                            onClick={() => setStep(3)}
                            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-orange-600 to-amber-500 px-6 py-2.5 text-xs font-bold text-white shadow-sm hover:brightness-105 transition-all cursor-pointer"
                          >
                            <span>Continue to Contact</span>
                            <ChevronRight className="w-4 h-4" />
                          </button>
                        </div>
                      </motion.div>
                    )}

                    {step === 3 && (
                      <motion.div
                        key="step-3"
                        initial={{ opacity: 0, x: 12 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -12 }}
                        transition={{ duration: 0.22 }}
                        className="space-y-3.5"
                      >
                        <div className="rounded-xl bg-slate-50 border border-slate-200 px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs">
                          <span className="text-slate-700">
                            <strong className="text-orange-600">
                              {selectedService.name}
                            </strong>{' '}
                            · {urgency}
                          </span>
                          <span className="font-mono font-semibold text-sky-700">
                            {postcode || 'WF12 9LB'} · {boilerType}
                          </span>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <div>
                            <label
                              htmlFor="quote-name"
                              className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5"
                            >
                              Full Name
                            </label>
                            <input
                              id="quote-name"
                              type="text"
                              required
                              placeholder="e.g. David Wilson"
                              value={name}
                              onChange={(e) => setName(e.target.value)}
                              className="w-full rounded-xl bg-slate-50 border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-sky-500 focus:bg-white focus:outline-none"
                            />
                          </div>
                          <div>
                            <label
                              htmlFor="quote-phone"
                              className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5"
                            >
                              UK Phone Number
                            </label>
                            <input
                              id="quote-phone"
                              type="tel"
                              required
                              placeholder="07xxx xxxxxx"
                              value={phone}
                              onChange={(e) => setPhone(e.target.value)}
                              className="w-full rounded-xl bg-slate-50 border border-slate-200 px-3.5 py-2.5 font-mono text-sm text-slate-900 placeholder:text-slate-400 focus:border-sky-500 focus:bg-white focus:outline-none"
                            />
                          </div>
                        </div>

                        <div>
                          <label
                            htmlFor="quote-email"
                            className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5"
                          >
                            Email Address (For Written Quote)
                          </label>
                          <input
                            id="quote-email"
                            type="email"
                            required
                            placeholder="name@example.co.uk"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full rounded-xl bg-slate-50 border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-sky-500 focus:bg-white focus:outline-none"
                          />
                        </div>

                        <div className="pt-2 flex items-center justify-between gap-3">
                          <button
                            type="button"
                            onClick={() => setStep(2)}
                            className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 border border-slate-200 px-4 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-200 cursor-pointer"
                          >
                            <ChevronLeft className="w-4 h-4" />
                            Back
                          </button>
                          <button
                            type="submit"
                            className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-orange-600 via-orange-500 to-amber-500 px-6 py-3 text-xs sm:text-sm font-bold text-white shadow-md hover:brightness-105 transition-all cursor-pointer"
                          >
                            <CheckCircle2 className="w-4 h-4" />
                            <span>Request Fixed Written Quote</span>
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

// ============================================================================
// GAS SAFE #211549 OFFICIAL VERIFICATION MODAL (LIGHT THEME)
// ============================================================================
export const GasSafeModal = ({
  isOpen,
  onClose,
  onBookSafetyCheck,
}: {
  isOpen: boolean;
  onClose: () => void;
  onBookSafetyCheck: () => void;
}) => {
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="gassafe-dialog-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-900/35 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.25 }}
            className="relative z-10 w-full max-w-md rounded-[24px] bg-white border border-amber-300 shadow-[0_32px_80px_-15px_rgba(15,23,42,0.28)] overflow-hidden"
          >
            <div className="bg-gradient-to-r from-amber-400 via-yellow-300 to-amber-400 px-6 py-4 text-slate-950 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/90 text-amber-600 shadow-xs">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <div>
                  <div className="font-mono text-[10px] font-bold uppercase tracking-widest opacity-80">
                    Gas Safe Register Verification
                  </div>
                  <h2
                    id="gassafe-dialog-title"
                    className="text-lg font-extrabold tracking-tight"
                  >
                    Registration #{HERO_BUSINESS_INFO.gasSafeId}
                  </h2>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close Gas Safe modal"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/60 hover:bg-white text-slate-900 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 space-y-4">
              <div className="rounded-xl bg-slate-50 border border-slate-200 p-3.5 space-y-1.5">
                <div className="text-sm font-bold text-slate-900">
                  {HERO_BUSINESS_INFO.name}
                </div>
                <div className="flex items-center gap-2 text-xs text-slate-600">
                  <MapPin className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                  <span>{HERO_BUSINESS_INFO.address}</span>
                </div>
                <div className="flex items-center gap-2 text-xs font-mono font-semibold text-emerald-700">
                  <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                  <span>Active Domestic Gas &amp; G3 Certification</span>
                </div>
              </div>

              <div>
                <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-slate-500 mb-2">
                  Certified Scope of Domestic Work
                </div>
                <ul className="space-y-2">
                  {GAS_SAFE_CAPABILITIES.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-xs text-slate-700 leading-relaxed"
                    >
                      <Check className="w-3.5 h-3.5 text-amber-600 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-2 flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onBookSafetyCheck();
                  }}
                  className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-amber-400 hover:bg-amber-500 px-4 py-2.5 text-xs font-bold text-slate-950 transition-colors cursor-pointer"
                >
                  <FileCheck2 className="w-4 h-4" />
                  Book CP12 / Boiler Service
                </button>
                <a
                  href={HERO_BUSINESS_INFO.phoneHref}
                  className="inline-flex items-center justify-center gap-1.5 rounded-full bg-slate-100 border border-slate-200 px-4 py-2.5 text-xs font-bold text-slate-800 hover:border-amber-400 transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-amber-600" />
                  Call
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

// ============================================================================
// MAIN HERO COMPONENT — A.S. PLUMBING & HEATING ENGINEERS (LIGHT THEME)
// ============================================================================
export interface ASPlumbingHeroProps {
  onOpenQuote?: (serviceId?: string, postcode?: string) => void;
  onOpenGasSafe?: () => void;
  onNavigateSection?: (sectionId: string) => void;
  onNavigatePath?: (path: string) => void;
  onShowToast?: (msg: string) => void;
}

export function ASPlumbingHero({
  onOpenQuote,
  onOpenGasSafe,
  onNavigateSection,
  onNavigatePath,
  onShowToast,
}: ASPlumbingHeroProps) {
  const [modeKey, setModeKey] = useState<'heating' | 'plumbing' | 'emergency'>('heating');
  const [boilerTemp, setBoilerTemp] = useState(64);
  const [selectedArea, setSelectedArea] = useState(WEST_YORKSHIRE_AREAS[0]);
  const [activeNav, setActiveNav] = useState('Home');
  const [hoveredNav, setHoveredNav] = useState<string | null>(null);
  const [servicesMegaOpen, setServicesMegaOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Fallback internal modal states when rendered standalone
  const [internalQuoteOpen, setInternalQuoteOpen] = useState(false);
  const [internalQuoteServiceId, setInternalQuoteServiceId] = useState('boiler-installation');
  const [internalQuotePostcode, setInternalQuotePostcode] = useState('');
  const [internalGasSafeOpen, setInternalGasSafeOpen] = useState(false);
  const [internalToast, setInternalToast] = useState<string | null>(null);

  const heroContainerRef = useRef<HTMLDivElement>(null);
  const megaMenuRef = useRef<HTMLDivElement>(null);

  const activeMode = HERO_MODES[modeKey];

  const pointerX = useMotionValue(700);
  const pointerY = useMotionValue(280);
  const smoothX = useSpring(pointerX, { stiffness: 110, damping: 24 });
  const smoothY = useSpring(pointerY, { stiffness: 110, damping: 24 });

  const cursorSpotlightBg = useMotionTemplate`radial-gradient(640px circle at ${smoothX}px ${smoothY}px, ${activeMode.spotlightRgba}, transparent 68%)`;

  const triggerToast = useCallback(
    (msg: string) => {
      if (onShowToast) {
        onShowToast(msg);
      } else {
        setInternalToast(msg);
      }
    },
    [onShowToast]
  );

  useEffect(() => {
    if (!internalToast) return;
    const t = setTimeout(() => setInternalToast(null), 3400);
    return () => clearTimeout(t);
  }, [internalToast]);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (megaMenuRef.current && !megaMenuRef.current.contains(e.target as Node)) {
        setServicesMegaOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const handleHeroMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!heroContainerRef.current) return;
    const rect = heroContainerRef.current.getBoundingClientRect();
    pointerX.set(e.clientX - rect.left);
    pointerY.set(e.clientY - rect.top);
  };

  const openQuoteForService = (svcId?: string, areaPostcode = '') => {
    const resolvedId = svcId || activeMode.defaultServiceId;
    setServicesMegaOpen(false);
    setMobileMenuOpen(false);
    if (onOpenQuote) {
      onOpenQuote(resolvedId, areaPostcode);
    } else {
      setInternalQuoteServiceId(resolvedId);
      if (areaPostcode) setInternalQuotePostcode(areaPostcode);
      setInternalQuoteOpen(true);
    }
  };

  const openGasSafe = () => {
    setMobileMenuOpen(false);
    if (onOpenGasSafe) {
      onOpenGasSafe();
    } else {
      setInternalGasSafeOpen(true);
    }
  };

  const scrollToSection = (sectionId: string, navLabel: string) => {
    setActiveNav(navLabel);
    setServicesMegaOpen(false);
    setMobileMenuOpen(false);
    if (onNavigateSection) {
      onNavigateSection(sectionId);
    } else {
      const el = document.getElementById(sectionId);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleBookInArea = (area: (typeof WEST_YORKSHIRE_AREAS)[number]) => {
    openQuoteForService(activeMode.defaultServiceId, area.postcode);
  };

  const handleOpenWhatsApp = () => {
    triggerToast(
      `Opening WhatsApp Dispatch (${HERO_BUSINESS_INFO.phoneDisplay}) — Replies in ~2 mins`
    );
    window.open(HERO_BUSINESS_INFO.whatsappHref, '_blank', 'noopener,noreferrer');
  };

  const navItems = [
    { label: 'Home', target: 'top', path: '/' },
    { label: 'About Us', target: 'about-us', path: '/about/' },
    { label: 'Services', target: 'services', path: '/services/' },
    { label: 'Areas', target: 'areas', path: '/areas/' },
    { label: 'Blog', target: 'guides', path: '/blog/' },
    { label: 'Contact', target: 'contact', path: '/contact/' },
  ];

  const handleNavClick = (item: { label: string; target: string; path: string }) => {
    setActiveNav(item.label);
    setServicesMegaOpen(false);
    setMobileMenuOpen(false);
    if (onNavigatePath && item.path !== '/') {
      onNavigatePath(item.path);
    } else {
      scrollToSection(item.target, item.label);
    }
  };

  const dockServices = HERO_SERVICES.slice(0, 8);

  return (
    <div
      id="top"
      ref={heroContainerRef}
      onMouseMove={handleHeroMouseMove}
      className="relative w-full bg-[#F8FAFC] text-slate-900 font-sans selection:bg-orange-500/20 selection:text-slate-950 overflow-x-clip"
    >
      {/* PREVIOUS HERO PHOTOGRAPH LAYER — SOFT LIGHT ARCHITECTURAL VEIL */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        <img
          src="/images/asBackk.webp"
          alt=""
          className="hidden md:block w-full h-full object-cover object-top opacity-[0.12] scale-[1.02]"
        />
        <img
          src="/images/asbanner_ph_resize_1_50.webp"
          alt=""
          className="block md:hidden w-full h-full object-cover object-top opacity-[0.12]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-white/85 via-[#F8FAFC]/88 to-[#F8FAFC]" />
      </div>

      {/* LIGHT BLUEPRINT ENGINEERING GRID + DOT INTERSECTION PATTERN */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 opacity-[0.65]"
        style={{
          backgroundImage: `
            radial-gradient(circle at 1px 1px, rgba(100, 116, 139, 0.25) 1px, transparent 0),
            linear-gradient(to right, rgba(14, 165, 233, 0.06) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(14, 165, 233, 0.06) 1px, transparent 1px)
          `,
          backgroundSize: '36px 36px, 72px 72px, 72px 72px',
          maskImage:
            'radial-gradient(ellipse 90% 80% at 50% 25%, black 20%, transparent 88%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 90% 80% at 50% 25%, black 20%, transparent 88%)',
        }}
      />

      {/* Mode-Reactive Soft Thermal Ambient Corner Aura */}
      <motion.div
        aria-hidden="true"
        animate={{
          background: `radial-gradient(ellipse 55% 48% at 78% 26%, ${activeMode.spotlightRgba}, transparent 72%)`,
        }}
        transition={{ duration: 0.85, ease: 'easeOut' }}
        className="pointer-events-none absolute inset-0 z-0"
      />

      {/* Subtle Counter-Energy Cryo Cyan Lower Left Aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 -left-32 h-[420px] w-[420px] rounded-full bg-sky-200/45 blur-[110px] z-0"
      />

      {/* Cursor-Reactive Dual-Thermal Light Spotlight */}
      <motion.div
        aria-hidden="true"
        style={{ background: cursorSpotlightBg }}
        className="pointer-events-none absolute inset-0 z-0"
      />

      {/* ====================================================================
          TOP ENGINEERING STATUS BAR (LIGHT THEME)
      ==================================================================== */}
      <div className="relative z-40 border-b border-slate-200/90 bg-white/90 backdrop-blur-md">
        <div className="mx-auto max-w-[1380px] px-3 sm:px-6 lg:px-8 py-1.5 sm:py-2 flex items-center justify-between gap-2 sm:gap-x-5 text-[11.5px] sm:text-xs">
          <div className="flex items-center gap-x-3 sm:gap-x-4 text-slate-700 min-w-0">
            <span className="hidden sm:inline-flex items-center gap-1.5 font-medium">
              <MapPin className="w-3.5 h-3.5 text-sky-600 shrink-0" />
              <span className="hidden md:inline">{HERO_BUSINESS_INFO.address}</span>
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
              onClick={openGasSafe}
              className="inline-flex items-center gap-1 sm:gap-1.5 rounded-md bg-amber-50 hover:bg-amber-100 border border-amber-300 px-2 sm:px-2.5 py-0.5 font-mono text-[11px] sm:text-xs font-bold text-amber-900 whitespace-nowrap transition-colors cursor-pointer"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-amber-600 shrink-0" />
              <span>GAS SAFE #{HERO_BUSINESS_INFO.gasSafeId}</span>
            </button>

            <a
              href={`mailto:${HERO_BUSINESS_INFO.email}`}
              className="hidden lg:inline-flex items-center gap-1.5 text-slate-600 hover:text-sky-700 font-medium transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-slate-400" />
              <span>{HERO_BUSINESS_INFO.email}</span>
            </a>

            <a
              href={HERO_BUSINESS_INFO.phoneHref}
              className="hidden sm:inline-flex items-center gap-1.5 font-mono font-bold text-slate-900 hover:text-orange-600 whitespace-nowrap transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-orange-600" />
              <span>{HERO_BUSINESS_INFO.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </div>

      {/* ====================================================================
          FLOATING 21ST.DEV LIGHT GLASS NAVBAR WITH 9-SERVICE MEGA-MENU
      ==================================================================== */}
      <header className="sticky top-2.5 sm:top-3 z-40 px-3 sm:px-6 lg:px-8 mt-2.5 sm:mt-3">
        <div className="mx-auto max-w-[1380px]">
          <nav
            aria-label="Primary Navigation"
            className="flex items-center justify-between gap-2 sm:gap-4 rounded-2xl bg-white/90 backdrop-blur-xl border border-slate-200/90 px-2.5 sm:px-5 py-2 sm:py-2.5 shadow-[0_18px_45px_-16px_rgba(15,23,42,0.14)]"
          >
            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('top', 'Home');
              }}
              className="min-w-0 flex-1 xl:flex-initial"
            >
              <ASBrandLogo />
            </a>

            {/* Desktop Nav Pills with Shared Framer Motion layoutId */}
            <div
              className="hidden xl:flex items-center gap-1"
              onMouseLeave={() => setHoveredNav(null)}
            >
              {navItems.map((item) => {
                const isServices = item.label === 'Services';
                const isHighlighted = hoveredNav
                  ? hoveredNav === item.label
                  : activeNav === item.label;

                if (isServices) {
                  return (
                    <div key={item.label} ref={megaMenuRef} className="relative">
                      <button
                        type="button"
                        onMouseEnter={() => setHoveredNav(item.label)}
                        onClick={() => {
                          setActiveNav(item.label);
                          setServicesMegaOpen((prev) => !prev);
                        }}
                        aria-expanded={servicesMegaOpen}
                        className="relative inline-flex items-center gap-1.5 px-3.5 py-2 text-[13px] font-bold text-slate-700 hover:text-slate-950 transition-colors cursor-pointer"
                      >
                        {isHighlighted && (
                          <motion.span
                            layoutId="navActivePill"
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

                      {/* SHADCN/UI STYLE 9-SERVICE LIGHT MEGA-MENU */}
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
                                  Select any service below to request an instant fixed written quote or jump to full details.
                                </div>
                              </div>
                              <button
                                type="button"
                                onClick={() =>
                                  handleNavClick({
                                    label: 'Services',
                                    target: 'services',
                                    path: '/services/',
                                  })
                                }
                                className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 border border-amber-200 px-2.5 py-1 font-mono text-[10px] font-bold text-amber-800 hover:bg-amber-100 transition-colors cursor-pointer"
                              >
                                <ShieldCheck className="w-3 h-3 text-amber-600" />
                                View All Services
                              </button>
                            </div>

                            <div className="grid grid-cols-3 gap-2">
                              {HERO_SERVICES.map((svc) => {
                                const Icon = svc.icon;
                                const isEmerg = svc.category === 'emergency';
                                const isPlumb = svc.category === 'plumbing';
                                const svcPathMap: Record<string, string> = {
                                  'boiler-installation': '/services/boiler-installation/',
                                  'boiler-repair': '/services/boiler-repair/',
                                  'boiler-service': '/services/boiler-servicing/',
                                  'landlord-cp12': '/services/landlord-gas-safety-certificate/',
                                  'gas-central-heating': '/services/gas-central-heating/',
                                  'unvented-cylinders': '/services/unvented-cylinder-installation/',
                                  'power-flushing': '/services/power-flushing/',
                                  'toilet-sink-repairs': '/services/toilet-and-sink-repairs/',
                                  'emergency-plumber': '/services/emergency-plumbing/',
                                };
                                return (
                                  <button
                                    key={svc.id}
                                    type="button"
                                    onClick={() => {
                                      setServicesMegaOpen(false);
                                      if (onNavigatePath && svcPathMap[svc.id]) {
                                        onNavigatePath(svcPathMap[svc.id]);
                                      } else {
                                        openQuoteForService(svc.id);
                                      }
                                    }}
                                    className="group flex flex-col items-start rounded-xl p-3 text-left bg-slate-50/70 hover:bg-sky-50/60 border border-slate-200/80 hover:border-sky-300 transition-all cursor-pointer"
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
                                      <span className="font-mono text-[9.5px] font-semibold text-slate-500 group-hover:text-slate-700">
                                        {svc.tag}
                                      </span>
                                    </div>
                                    <div className="mt-2 text-xs font-bold text-slate-900 group-hover:text-sky-700 transition-colors">
                                      {svc.name}
                                    </div>
                                    <p className="mt-1 text-xs leading-snug text-slate-500 line-clamp-2">
                                      {svc.shortDesc}
                                    </p>
                                  </button>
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
                  <button
                    key={item.label}
                    type="button"
                    onMouseEnter={() => setHoveredNav(item.label)}
                    onClick={() => handleNavClick(item)}
                    className="relative px-3.5 py-2 text-[13px] font-bold text-slate-700 hover:text-slate-950 transition-colors cursor-pointer"
                  >
                    {isHighlighted && (
                      <motion.span
                        layoutId="navActivePill"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-sky-50 border border-sky-200"
                      />
                    )}
                    <span className="relative z-10">{item.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Right: Magic UI Shimmer Phone Button + Mobile Toggle */}
            <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
              <a
                href={HERO_BUSINESS_INFO.phoneHref}
                aria-label={`Call ${HERO_BUSINESS_INFO.phoneDisplay}`}
                className="relative overflow-hidden inline-flex items-center gap-1.5 sm:gap-2 rounded-full bg-gradient-to-r from-sky-50 via-white to-orange-50 border border-sky-300 hover:border-orange-400 px-3 sm:px-4 py-2 text-xs sm:text-sm font-mono font-bold text-slate-900 whitespace-nowrap shrink-0 shadow-sm transition-all"
              >
                <span
                  aria-hidden="true"
                  className="animate-shimmer pointer-events-none absolute inset-y-0 w-12 bg-gradient-to-r from-transparent via-sky-200/55 to-transparent"
                />
                <Phone className="relative z-10 w-3.5 h-3.5 text-orange-600 shrink-0" />
                <span className="relative z-10 hidden sm:inline">
                  {HERO_BUSINESS_INFO.phoneDisplay}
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

          {/* Responsive Light Mobile Drawer */}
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
                    <button
                      key={nav.label}
                      type="button"
                      onClick={() => handleNavClick(nav)}
                      className="rounded-lg bg-slate-50 border border-slate-200 px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-sky-50 hover:text-sky-800 cursor-pointer"
                    >
                      {nav.label}
                    </button>
                  ))}
                </div>
                <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400 mb-2">
                  All 9 Services (Tap to Quote)
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 mb-4">
                  {HERO_SERVICES.map((svc) => {
                    const Icon = svc.icon;
                    return (
                      <button
                        key={svc.id}
                        type="button"
                        onClick={() => openQuoteForService(svc.id)}
                        className="flex items-center gap-2.5 rounded-xl bg-slate-50 border border-slate-200 px-3 py-2 text-left text-xs font-semibold text-slate-800 hover:border-orange-400 transition-colors cursor-pointer"
                      >
                        <Icon className="w-3.5 h-3.5 text-orange-600 shrink-0" />
                        <span className="truncate">{svc.name}</span>
                      </button>
                    );
                  })}
                </div>
                <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-200 text-xs">
                  <button
                    type="button"
                    onClick={openGasSafe}
                    className="inline-flex items-center gap-1.5 font-mono font-bold text-amber-800 cursor-pointer"
                  >
                    <ShieldCheck className="w-4 h-4 text-amber-600" />
                    Verify Gas Safe #{HERO_BUSINESS_INFO.gasSafeId}
                  </button>
                  <button
                    type="button"
                    onClick={() => openQuoteForService(activeMode.defaultServiceId)}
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

      {/* ====================================================================
          HERO 12-COLUMN PRECISION ENGINEERING SPLIT (LIGHT THEME)
      ==================================================================== */}
      <div className="relative z-10 mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8 pt-8 sm:pt-12 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 xl:gap-12 items-center">
          {/* LEFT HERO COLUMN (6 COLS) */}
          <div className="lg:col-span-6 flex flex-col items-start">
            <motion.button
              type="button"
              onClick={openGasSafe}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
              className="group relative overflow-hidden inline-flex items-center gap-2 rounded-full bg-white/95 border border-amber-300/90 hover:border-amber-400 px-3.5 py-1.5 shadow-sm backdrop-blur-md transition-colors cursor-pointer"
            >
              <span
                aria-hidden="true"
                className="animate-shimmer pointer-events-none absolute inset-y-0 w-14 bg-gradient-to-r from-transparent via-amber-200/55 to-transparent"
              />
              <Award className="relative z-10 w-4 h-4 text-amber-600 shrink-0" />
              <span className="relative z-10 font-mono text-xs sm:text-[13px] font-bold text-slate-800">
                Gas Safe #{HERO_BUSINESS_INFO.gasSafeId} • 15+ Yrs West Yorkshire
              </span>
              <ArrowUpRight className="relative z-10 w-3 h-3 text-slate-400 group-hover:text-amber-700 transition-colors" />
            </motion.button>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.06 }}
              className="mt-5 text-[2.3rem] sm:text-[3.1rem] xl:text-[3.5rem] font-extrabold tracking-[-0.03em] leading-[1.08] text-slate-900"
            >
              <span className="block">Precision Plumbing</span>
              <span className="block">&amp; Heating for</span>
              <span className="block mt-1">
                <FlipWords
                  words={FLIP_WORDS}
                  accentHex={activeMode.accentHex}
                />
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.12 }}
              className="mt-5 max-w-xl text-base sm:text-[17px] leading-[1.75] text-slate-600"
            >
              Cold radiators, no hot water, or a boiler that has given up on a freezing morning?
              No call centres and no three-day waits — speak directly with local Gas Safe engineers
              serving{' '}
              <span className="text-slate-900 font-semibold">
                Dewsbury, Wakefield, Huddersfield, Bradford, Halifax &amp; Batley
              </span>
              .
            </motion.p>

            {/* Interactive Mode Switcher */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.18 }}
              className="mt-6 w-full sm:w-auto"
            >
              <div className="text-xs font-mono font-bold uppercase tracking-[0.12em] text-slate-500 mb-2">
                Select Service Mode — Live Diagnostics
              </div>
              <div className="inline-grid grid-cols-3 gap-1 w-full sm:w-auto rounded-2xl bg-white/90 border border-slate-200 p-1.5 shadow-sm backdrop-blur-xl">
                {Object.values(HERO_MODES).map((m) => {
                  const Icon = m.icon;
                  const active = modeKey === m.id;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setModeKey(m.id)}
                      className={`relative inline-flex items-center justify-center gap-1.5 rounded-xl px-2.5 sm:px-4 py-2.5 text-[13px] sm:text-sm font-bold transition-colors cursor-pointer ${
                        active ? 'text-slate-950' : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="heroModeActiveTab"
                          transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                          style={{
                            backgroundColor: `${m.accentHex}16`,
                            borderColor: `${m.accentHex}66`,
                            boxShadow: `0 4px 14px ${m.accentHex}18`,
                          }}
                          className="absolute inset-0 rounded-xl border"
                        />
                      )}
                      <Icon
                        className="relative z-10 w-4 h-4 shrink-0"
                        style={{ color: active ? m.accentHex : undefined }}
                      />
                      <span className="relative z-10 hidden sm:inline whitespace-nowrap">
                        {m.label}
                      </span>
                      <span className="relative z-10 sm:hidden whitespace-nowrap">
                        {m.mobileLabel}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Mobile Live Diagnostics Card — positioned right below the Mode Switcher */}
              <div className="lg:hidden mt-3 relative rounded-[22px] p-[1.5px] overflow-hidden shadow-[0_18px_45px_-16px_rgba(15,23,42,0.14)]">
                <div
                  aria-hidden="true"
                  className="absolute inset-[-110%] animate-border-beam opacity-85 transition-all duration-500"
                  style={{ background: activeMode.beamGradient }}
                />
                <div className="relative rounded-[20.5px] bg-white/95 backdrop-blur-xl p-2.5 sm:p-3 space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2 px-1">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-slate-600">
                      <span
                        className="h-2 w-2 rounded-full"
                        style={{ backgroundColor: activeMode.accentHex }}
                      />
                      {activeMode.telemetryBadge}
                    </span>
                    <span className="font-mono text-[11px] font-semibold text-sky-700 bg-sky-50 border border-sky-200 px-2.5 py-0.5 rounded-full">
                      {activeMode.statusText}
                    </span>
                  </div>
                  <BoilerTelemetryModule
                    activeMode={activeMode}
                    boilerTemp={boilerTemp}
                    setBoilerTemp={setBoilerTemp}
                  />
                </div>
              </div>
            </motion.div>

            {/* High-Conversion Action Row */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.24 }}
              className="mt-7 flex flex-wrap items-center gap-3 w-full"
            >
              <button
                type="button"
                onClick={() => openQuoteForService(activeMode.defaultServiceId)}
                style={{
                  boxShadow: `0 14px 32px -10px ${activeMode.borderGlow}`,
                }}
                className="group relative overflow-hidden inline-flex items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-orange-600 via-orange-500 to-amber-500 px-6 sm:px-7 py-3.5 text-sm font-extrabold text-white hover:brightness-105 transition-all cursor-pointer"
              >
                <span
                  aria-hidden="true"
                  className="animate-shimmer pointer-events-none absolute inset-y-0 w-16 bg-gradient-to-r from-transparent via-white/40 to-transparent"
                />
                <Sparkles className="relative z-10 w-4 h-4" />
                <span className="relative z-10">Get Fixed Written Quote</span>
                <ArrowRight className="relative z-10 w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>

              <a
                href={HERO_BUSINESS_INFO.phoneHref}
                className="inline-flex items-center gap-3 rounded-full bg-white/95 hover:bg-sky-50/70 backdrop-blur-xl border border-slate-200 hover:border-sky-300 px-5 py-2.5 shadow-sm transition-all"
              >
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-sky-50 border border-sky-200 text-sky-600">
                  <Phone className="w-4 h-4" />
                </div>
                <div className="flex flex-col leading-tight">
                  <span className="font-mono text-sm font-bold text-slate-900">
                    Call {HERO_BUSINESS_INFO.phoneDisplay}
                  </span>
                  <span className="text-xs text-emerald-700 font-semibold">
                    Direct to Engineer • 24/7
                  </span>
                </div>
              </a>

              <button
                type="button"
                onClick={handleOpenWhatsApp}
                aria-label="Message A.S. Plumbing on WhatsApp"
                title="Instant WhatsApp Dispatch"
                className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-emerald-50 hover:bg-emerald-600 border border-emerald-200 text-emerald-700 hover:text-white shadow-sm transition-all cursor-pointer"
              >
                <MessageCircle className="w-5 h-5" />
              </button>
            </motion.div>

            {/* Magic UI Animated NumberTicker Trust Strip */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.3 }}
              className="mt-8 w-full grid grid-cols-2 sm:grid-cols-4 gap-2.5"
            >
              {[
                {
                  content: (
                    <>
                      <NumberTicker target={24} />/7
                    </>
                  ),
                  label: 'Emergency Cover',
                },
                {
                  content: <NumberTicker target={45} suffix=" min" />,
                  label: 'Avg. Local ETA',
                },
                {
                  content: <NumberTicker target={100} suffix="%" />,
                  label: 'Fixed Written Quotes',
                },
                {
                  content: (
                    <span className="inline-flex items-center gap-1">
                      <NumberTicker target={5.0} decimals={1} />
                      <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-500" />
                    </span>
                  ),
                  label: 'Local Reviews',
                },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl bg-white/90 backdrop-blur-md border border-slate-200/90 px-3.5 py-3 shadow-xs"
                >
                  <div className="font-mono text-xl sm:text-2xl font-extrabold text-slate-900 leading-none">
                    {stat.content}
                  </div>
                  <div className="mt-1.5 text-xs sm:text-[13px] text-slate-600 font-semibold">
                    {stat.label}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* RIGHT HERO COLUMN (6 COLS) — PREVIOUS HERO IMAGE + 3D TELEMETRY SHOWCASE */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <EngineeringCommandCard
              activeMode={activeMode}
              selectedArea={selectedArea}
              boilerTemp={boilerTemp}
              setBoilerTemp={setBoilerTemp}
              onSelectArea={setSelectedArea}
              onBookInArea={handleBookInArea}
              onOpenWhatsApp={handleOpenWhatsApp}
            />
          </motion.div>
        </div>

        {/* ====================================================================
            BOTTOM INTERACTIVE SERVICE SELECTOR DOCK
        ==================================================================== */}
        <section aria-label="Quick Service Selector" className="mt-12 sm:mt-16">
          <div className="flex flex-wrap items-end justify-between gap-3 mb-4">
            <div>
              <span className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-sky-600">
                Rapid Triage · Select Your Requirement
              </span>
              <h2 className="mt-1 text-xl sm:text-2xl font-extrabold text-slate-900">
                Direct West Yorkshire Plumbing &amp; Heating Services
              </h2>
            </div>
            <button
              type="button"
              onClick={() => scrollToSection('services', 'Services')}
              className="inline-flex items-center gap-1.5 text-sm font-bold text-sky-700 hover:text-orange-600 transition-colors cursor-pointer"
            >
              <span>Explore All 9 Services &amp; Pricing</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 xl:grid-cols-8 gap-2.5">
            {dockServices.map((svc) => {
              const Icon = svc.icon;
              const isEmerg = svc.category === 'emergency';
              const isPlumb = svc.category === 'plumbing';
              return (
                <button
                  key={svc.id}
                  type="button"
                  onClick={() => openQuoteForService(svc.id)}
                  className="group relative flex flex-col items-start justify-between rounded-2xl bg-white/95 hover:bg-white backdrop-blur-xl border border-slate-200/90 hover:border-orange-300 p-3.5 text-left transition-all duration-200 hover:-translate-y-0.5 shadow-xs hover:shadow-md cursor-pointer"
                >
                  <div className="flex w-full items-center justify-between">
                    <div
                      className={`flex h-9 w-9 items-center justify-center rounded-xl border transition-transform duration-200 group-hover:scale-105 ${
                        isEmerg
                          ? 'bg-rose-50 border-rose-200 text-rose-600'
                          : isPlumb
                          ? 'bg-sky-50 border-sky-200 text-sky-600'
                          : 'bg-orange-50 border-orange-200 text-orange-600'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                    </div>
                    <ArrowUpRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-orange-600 transition-colors" />
                  </div>

                  <div className="mt-3">
                    <div className="text-sm font-bold text-slate-900 leading-snug">
                      {svc.name}
                    </div>
                    <div className="mt-1 font-mono text-[11px] font-medium text-slate-500 group-hover:text-sky-700 transition-colors">
                      {svc.tag}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* ====================================================================
            MAGIC UI INFINITE SEAMLESS BOILER BRAND MARQUEE (REAL BRAND LOGOS)
        ==================================================================== */}
        <section
          aria-label="Leading Boiler Brands Supported"
          className="mt-10 sm:mt-12 rounded-2xl bg-white/90 border border-slate-200/90 py-4 shadow-xs overflow-hidden"
        >
          <div className="text-center font-mono text-xs font-bold uppercase tracking-[0.16em] text-slate-500 mb-3.5 px-4">
            We Install, Service &amp; Repair All Leading Boiler &amp; Heating Brands
          </div>

          <div className="relative overflow-hidden">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-28 z-10 bg-gradient-to-r from-white to-transparent"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-28 z-10 bg-gradient-to-l from-white to-transparent"
            />

            <div className="animate-brand-marquee flex w-max items-center gap-4">
              {[...BOILER_BRANDS, ...BOILER_BRANDS].map((brand, idx) => (
                <div
                  key={`${brand.name}-${idx}`}
                  className="inline-flex items-center gap-2.5 rounded-xl bg-slate-50/90 border border-slate-200 px-4 py-2 shrink-0"
                >
                  <img
                    src={brand.logo}
                    alt={brand.name}
                    className="h-5 w-auto max-w-[74px] object-contain"
                  />
                  <span className="text-sm sm:text-base font-bold tracking-tight text-slate-800">
                    {brand.name}
                  </span>
                  <span className="font-mono text-xs text-slate-500 border-l border-slate-200 pl-2">
                    {brand.tag}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>

      {/* Standalone Fallback Modals (only mounted if parent doesn't supply handlers) */}
      {!onOpenQuote && (
        <QuoteModal
          isOpen={internalQuoteOpen}
          onClose={() => setInternalQuoteOpen(false)}
          initialServiceId={internalQuoteServiceId}
          initialPostcode={internalQuotePostcode}
          onShowToast={triggerToast}
        />
      )}

      {!onOpenGasSafe && (
        <GasSafeModal
          isOpen={internalGasSafeOpen}
          onClose={() => setInternalGasSafeOpen(false)}
          onBookSafetyCheck={() => openQuoteForService('landlord-cp12')}
        />
      )}

      <AnimatePresence>
        {!onShowToast && internalToast && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            className="fixed bottom-20 right-4 z-50 max-w-sm rounded-2xl bg-white border border-emerald-200 px-4 py-3 text-xs text-slate-800 shadow-xl flex items-center gap-2.5"
          >
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>{internalToast}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default ASPlumbingHero;
