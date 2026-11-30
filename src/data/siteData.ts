import blogPostsRaw from './blogPosts.json';
import pagesDataRaw from './pagesData.json';

export interface ContentBlock {
  tag: 'h1' | 'h2' | 'h3' | 'h4' | 'p' | 'li' | string;
  text: string;
}

export interface PageRecord {
  id: number;
  slug: string;
  path: string;
  title: string;
  seoTitle: string;
  seoDescription: string;
  template: string;
  category: 'home' | 'page' | 'service' | 'area' | 'area-service' | 'legal' | string;
  featuredImage: string;
  images: string[];
  blocks: ContentBlock[];
}

export interface BlogPost {
  id: number;
  slug: string;
  path: string;
  title: string;
  seoTitle: string;
  seoDescription: string;
  date: string;
  categories: string[];
  image: string;
  excerpt: string;
  blocks: ContentBlock[];
}

export interface ServiceItem {
  id: string;
  path: string;
  name: string;
  shortDesc: string;
  fullDesc: string;
  typicalUseCase: string;
  highlights: string[];
  tag: string;
  badgeText: string;
  category: 'heating' | 'plumbing' | 'emergency';
  image: string;
  iconName:
    | 'Flame'
    | 'Wrench'
    | 'Gauge'
    | 'FileCheck2'
    | 'Thermometer'
    | 'Waves'
    | 'Zap'
    | 'ShowerHead'
    | 'AlertTriangle';
}

export interface AreaItem {
  id: string;
  path: string;
  name: string;
  shortName: string;
  postcode: string;
  eta: string;
  engineers: string;
  distance: string;
  image: string;
  badge: string;
  includes: string;
  localNote: string;
  subPages?: { title: string; path: string }[];
}

export interface TestimonialItem {
  name: string;
  location: string;
  service: string;
  quote: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const BUSINESS_INFO = {
  name: 'A.S. Plumbing & Heating Engineers',
  shortName: 'A.S. Plumbing',
  leadEngineer: 'Mr. Mullah',
  address: '17 Thornleigh, Dewsbury WF12 9LB, UK',
  phoneDisplay: '07866 623870',
  phoneHref: 'tel:+447866623870',
  whatsappHref:
    'https://wa.me/447866623870?text=Hi%20A.S.%20Plumbing%2C%20I%20would%20like%20to%20request%20a%20quote.',
  email: 'info@a-s-plumbing.co.uk',
  gasSafeId: '211549',
  hours: 'Open 24/7',
  yearsExperience: '15+ Years',
  facebookUrl: 'https://www.facebook.com/asplumbing.dewsbury',
  googleMapsUrl: 'https://maps.app.goo.gl/ExedZMrKdp6aizuR6',
  googleReviewsUrl:
    'https://www.google.com/search?q=as+plumbing+%26+heating+engineers+dewsbury#lrd=0x48796034cd41a2d7:0x71db14dd061f7965,1,,,,',
  crmApiUrl: 'http://localhost:4000/api',
};

export const HERO_IMAGES = {
  desktopBanner: '/images/asBackk.webp',
  mobileBanner: '/images/asbanner_ph_resize_1_50.webp',
  logo: '/images/logo.png',
  logoAlt: '/images/logo1.png',
  aboutTeam: '/images/new_about1.webp',
  engineerHome: '/images/asNewImg_1.webp',
  faqImage: '/images/10026-min.jpg',
  van: '/images/ASVAN.png',
  city: '/images/ASCITY.png',
  road: '/images/ASROAD.png',
};

export const SERVICES_CATALOG: ServiceItem[] = [
  {
    id: 'boiler-installation',
    path: '/services/boiler-installation/',
    name: 'Boiler Installation & Replacement',
    shortDesc:
      'Full property survey, correct sizing, fixed written quote, Building Control notification & manufacturer warranty registration.',
    fullDesc:
      'A new boiler is one of the larger investments in your home, and it should be specified properly rather than sold off a price list. We survey your property, size the boiler to your actual hot water demand, explain the options in plain English, and give you a fixed written quote before any work starts. We install combi, system, and regular boilers, plus back boiler removals and system conversions.',
    typicalUseCase:
      'Your boiler is 12 to 15 years old, has needed two or three repairs recently, and your energy bills have crept up.',
    highlights: [
      'Free home survey & heat-loss sizing',
      'Fixed written quote with no hidden extras',
      'Combi, system & regular conversions',
      'Gas Safe & Building Control certification',
    ],
    tag: 'Up to 10yr Warranty',
    badgeText: 'Fixed Written Quote',
    category: 'heating',
    image: '/images/boileristallation.jpg',
    iconName: 'Flame',
  },
  {
    id: 'boiler-repair',
    path: '/services/boiler-repair/',
    name: 'Boiler Repair & Breakdown',
    shortDesc:
      'Fault diagnosis and repair on all common domestic makes. Most faults are diagnosed and fixed on the first visit.',
    fullDesc:
      'We diagnose properly rather than guessing, carry the parts that fail most often in our stocked vans, and complete most repairs on the first visit. If your boiler is old and a replacement part is expensive, we tell you honestly so you can weigh repair against replacement.',
    typicalUseCase:
      'No hot water, no heating, a fault code on the display, or a boiler that keeps locking out.',
    highlights: [
      'First-visit diagnostics with stocked vans',
      'All major makes (Worcester, Vaillant, Ideal, Baxi)',
      'Clear pricing before work begins',
      'Honest repair-vs-replace advice',
    ],
    tag: 'Same-Day Fix',
    badgeText: 'First Visit Fix',
    category: 'emergency',
    image: '/images/asNewImg_2.webp',
    iconName: 'Wrench',
  },
  {
    id: 'boiler-service',
    path: '/services/boiler-servicing/',
    name: 'Boiler Servicing',
    shortDesc:
      'Annual check of combustion, gas pressure, seals, safety devices & flue integrity with completed Benchmark logbook.',
    fullDesc:
      'An annual boiler service is not a five-minute look and a sticker. Done properly, it checks combustion efficiency with a calibrated flue gas analyser, verifies gas pressure, inspects seals and safety devices, cleans condensate traps, and keeps your manufacturer warranty valid.',
    typicalUseCase:
      'Keeping your manufacturer warranty valid and catching a wearing component before it fails in December.',
    highlights: [
      'Flue gas combustion & CO safety test',
      'Operating gas pressure & burner check',
      'Magnetic filter & condensate trap clean',
      'Completed Benchmark logbook record',
    ],
    tag: 'Annual Check',
    badgeText: 'Warranty Protection',
    category: 'heating',
    image: '/images/10042-min.jpg',
    iconName: 'Gauge',
  },
  {
    id: 'landlord-cp12',
    path: '/services/landlord-gas-safety-certificate/',
    name: 'Landlord Gas Safety (CP12)',
    shortDesc:
      'Legally required annual gas safety checks for landlords with same-day digital certificates and direct tenant coordination.',
    fullDesc:
      'If you let a property with gas appliances, you are legally required to hold a valid CP12 every twelve months. We test every gas appliance and pipework, issue your digital certificate the same day, and liaise directly with tenants to arrange convenient access.',
    typicalUseCase:
      'Your existing certificate expires in a few weeks, or you manage a single rental or multi-property portfolio.',
    highlights: [
      'Gas Safe #211549 registered inspection',
      'Same-day digital CP12 certificate',
      'Direct tenant access scheduling',
      'Multi-property landlord portfolio support',
    ],
    tag: 'Same-Day Digital',
    badgeText: 'Legal Requirement',
    category: 'heating',
    image: '/images/GSC.jpg',
    iconName: 'FileCheck2',
  },
  {
    id: 'gas-central-heating',
    path: '/services/gas-central-heating/',
    name: 'Gas Central Heating',
    shortDesc:
      'New systems, radiator upgrades, system balancing, smart thermostats and repairs to heating that underperforms.',
    fullDesc:
      'Your boiler is only part of the heating system. Radiators, pipework, pumps, motorised valves, and controls all need to work together. We design and install full central heating systems, extend heating to new extensions, balance cold radiators, and fit smart thermostats.',
    typicalUseCase:
      'Upstairs is warm while downstairs stays cold, or you are adding an extension and need extra radiators.',
    highlights: [
      'Full heating installations & extensions',
      'Designer & high-output radiator upgrades',
      'Precision hydraulic system balancing',
      'Smart thermostat & TRV controls',
    ],
    tag: 'Smart Controls',
    badgeText: 'Radiators & Controls',
    category: 'heating',
    image: '/images/gasheating.jpg',
    iconName: 'Thermometer',
  },
  {
    id: 'unvented-cylinders',
    path: '/services/unvented-cylinder-installation/',
    name: 'Unvented Cylinder Installation',
    shortDesc:
      'High-pressure mains hot water cylinders installed and serviced by G3-qualified engineers.',
    fullDesc:
      'An unvented cylinder delivers hot water at mains pressure to every tap and shower simultaneously without needing a loft header tank. Unvented work is legally restricted to G3-qualified engineers — Mr. Mullah holds full G3 certification for safe installation, discharge pipework, and annual servicing.',
    typicalUseCase:
      'Poor shower pressure upstairs, multiple bathrooms running at once, or replacing an old vented loft tank.',
    highlights: [
      'G3-certified installation & servicing',
      'Balanced mains-pressure showers & baths',
      'Expansion vessel & safety relief checks',
      'Clean pipework & loft tank removal',
    ],
    tag: 'G3 Certified',
    badgeText: 'Mains Pressure Hot Water',
    category: 'plumbing',
    image: '/images/unvented.webp',
    iconName: 'Waves',
  },
  {
    id: 'power-flushing',
    path: '/services/power-flushing/',
    name: 'Power Flushing',
    shortDesc:
      'High-flow chemical circulation to clear magnetite sludge and rust, restoring radiator warmth and protecting your boiler.',
    fullDesc:
      'Over years of operation, water inside steel radiators produces black magnetite sludge that restricts flow and damages boiler heat exchangers. Our power flush circulates cleaning chemicals at high velocity, dislodges deposits, adds corrosion inhibitor, and can include a magnetic filter fit.',
    typicalUseCase:
      'Radiators cold at the bottom and hot at the top, noisy pipework, or a boiler overheating and cutting out.',
    highlights: [
      'High-velocity sludge & rust extraction',
      'Thermal imaging / temperature verification',
      'System inhibitor protection dose',
      'Optional magnetic filter installation',
    ],
    tag: 'Restore Flow',
    badgeText: 'Clear Sludge & Rust',
    category: 'heating',
    image: '/images/powerflushing.webp',
    iconName: 'Zap',
  },
  {
    id: 'toilet-sink-repairs',
    path: '/services/toilet-and-sink-repairs/',
    name: 'Toilet & Sink Repairs',
    shortDesc:
      'Running or leaking toilets, blocked sinks, dripping taps, leaking waste traps and sanitaryware replacements.',
    fullDesc:
      'Small jobs done properly and quickly across Dewsbury and West Yorkshire. Whether it is a cistern that will not stop running, a seized kitchen mixer tap, a leaking trap under the basin, or a blocked sink waste, we carry common valves, seals, and cartridges on board.',
    typicalUseCase:
      'A toilet that will not stop filling, a dripping tap wasting water, or a kitchen sink draining slowly.',
    highlights: [
      'Cistern valves, syphons & flush repairs',
      'Kitchen & bathroom tap replacements',
      'Trap, waste & pipe leak sealing',
      'No callout surprises on standard jobs',
    ],
    tag: 'Quick Sanitary Fix',
    badgeText: 'Taps, Toilets & Sinks',
    category: 'plumbing',
    image: '/images/toiletandsink.jpg',
    iconName: 'ShowerHead',
  },
  {
    id: 'emergency-plumber',
    path: '/services/emergency-plumbing/',
    name: '24/7 Emergency Plumber',
    shortDesc:
      'Burst pipes, major leaks, total loss of heating or hot water — call any hour for direct engineer response.',
    fullDesc:
      'If water is coming through a ceiling at eleven at night or your heating fails completely in freezing weather, you speak directly to an experienced local engineer. We guide you on isolating the stopcock or gas supply immediately and give you an honest arrival window.',
    typicalUseCase:
      'Burst pipe, active ceiling leak, gas smell concerns, or total heating loss in winter.',
    highlights: [
      'Direct phone dispatch 24 hours a day',
      'Immediate isolation guidance by phone',
      'Transparent out-of-hours pricing upfront',
      'Rapid local ETA from Dewsbury WF12',
    ],
    tag: '24/7 Rapid ETA',
    badgeText: '24/7 Emergency Response',
    category: 'emergency',
    image: '/images/plumbing1.webp',
    iconName: 'AlertTriangle',
  },
];

export const WEST_YORKSHIRE_AREAS: AreaItem[] = [
  {
    id: 'dewsbury',
    path: '/plumbers-dewsbury/',
    name: 'Dewsbury & Batley',
    shortName: 'Dewsbury WF12',
    postcode: 'WF12, WF13, WF16, WF17',
    eta: '20–30 mins',
    engineers: '2 Engineers Nearby',
    distance: 'HQ Base',
    image: '/images/asNewImg_1.webp',
    badge: '17 Thornleigh HQ · WF12 9LB',
    includes:
      'Dewsbury, Batley, Thornhill, Ravensthorpe, Savile Town, Earlsheaton, Heckmondwike',
    localNote:
      'Based right here at 17 Thornleigh, Dewsbury — knowing which local merchants hold parts on the shelf at 4:30pm on a Friday gets breakdowns fixed fast.',
  },
  {
    id: 'wakefield',
    path: '/plumbers-wakefield/',
    name: 'Wakefield',
    shortName: 'Wakefield WF1',
    postcode: 'WF1 – WF5',
    eta: '25–35 mins',
    engineers: '2 Engineers Nearby',
    distance: '6.1 miles',
    image: '/images/asNewImg_2.webp',
    badge: '20 Mins from Dewsbury',
    includes:
      'Wakefield, Sandal, Lupset, Outwood, Stanley, Horbury, Ossett, Wrenthorpe',
    localNote:
      'Twenty minutes up the road from Dewsbury, covering 1930s semis, modern estates, and terraces without city-centre callout rates.',
    subPages: [
      { title: 'Boiler Installation in Wakefield', path: '/plumbers-wakefield/boiler-installation/' },
      { title: 'Boiler Breakdown Repair in Wakefield', path: '/plumbers-wakefield/boiler-breakdown-repair/' },
      { title: 'Boiler Repairing in Wakefield', path: '/plumbers-wakefield/boiler-repairing-in-wakefield/' },
      { title: 'Heating Installation in Wakefield', path: '/plumbers-wakefield/heating-installation/' },
      { title: 'Central Heating Repairs in Wakefield', path: '/plumbers-wakefield/central-heating-repairs-in-wakefield/' },
    ],
  },
  {
    id: 'huddersfield',
    path: '/plumbers-huddersfield/',
    name: 'Huddersfield',
    shortName: 'Huddersfield HD1',
    postcode: 'HD1 – HD5',
    eta: '30–45 mins',
    engineers: '1 Engineer Active',
    distance: '8.2 miles',
    image: '/images/asNewImg_3.webp',
    badge: 'Stone Property Specialist',
    includes:
      'Huddersfield, Lindley, Almondbury, Marsh, Paddock, Dalton, Birkby, Salendine Nook',
    localNote:
      'Experienced with thick 600mm Yorkshire stone walls, awkward flue terminations, and converted mill pipe runs across the Kirklees valleys.',
    subPages: [
      { title: 'Boiler Installation in Huddersfield', path: '/plumbers-huddersfield/boiler-installation/' },
      { title: 'Heating Installation in Huddersfield', path: '/plumbers-huddersfield/heating-installation/' },
    ],
  },
  {
    id: 'bradford',
    path: '/plumbers-bradford/',
    name: 'Bradford',
    shortName: 'Bradford BD1',
    postcode: 'BD1 – BD10',
    eta: '35–45 mins',
    engineers: '1 Engineer Active',
    distance: '11.5 miles',
    image: '/images/asNewImg_4.webp',
    badge: 'BD1 – BD10 Coverage',
    includes:
      'Bradford, Great Horton, Manningham, Heaton, Wibsey, Eccleshill, Idle, Thornton',
    localNote:
      'Familiar with Bradford back-to-back terraces where three shared walls require careful flue routing and compliant ventilation sizing.',
    subPages: [
      { title: 'Boiler Installation in Bradford', path: '/plumbers-bradford/boiler-installation/' },
      { title: 'Heating Installation in Bradford', path: '/plumbers-bradford/heating-installation/' },
    ],
  },
  {
    id: 'halifax',
    path: '/plumbers-halifax/',
    name: 'Halifax & Calder Valley',
    shortName: 'Halifax HX1',
    postcode: 'HX1 – HX3',
    eta: '35–50 mins',
    engineers: 'On-Call Van Ready',
    distance: '12.4 miles',
    image: '/images/asNewImg_5.webp',
    badge: 'Calder Valley Heating',
    includes:
      'Halifax, King Cross, Skircoat Green, Boothtown, Ovenden, Northowram',
    localNote:
      'Specialist knowledge of hillside mains water pressure drops around Ovenden, Illingworth, and Boothtown when specifying combis and unvented cylinders.',
  },
];

export const SURROUNDING_TOWNS = [
  'Mirfield',
  'Cleckheaton',
  'Birstall',
  'Gomersal',
  'Brighouse',
  'Elland',
  'Sowerby Bridge',
  'Shipley',
  'Bingley',
  'Baildon',
  'Pontefract',
  'Castleford',
  'Normanton',
  'Featherstone',
  'Holmfirth',
  'Meltham',
];

export const BOILER_BRANDS = [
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

export const TESTIMONIALS: TestimonialItem[] = [
  {
    name: 'Alison Blackburn',
    location: 'Dewsbury',
    service: 'Emergency Leak Repair',
    quote:
      'Very happy with the service — came within 1 hour. Very friendly, found the leak and repaired it cleanly. I will definitely use this company again.',
  },
  {
    name: 'Imran Shaikh',
    location: 'Wakefield',
    service: 'Boiler Installation',
    quote:
      'Quick installation by a qualified engineer. Provided clear advice from the survey onwards and completed all the work to a very high standard. Highly recommend.',
  },
  {
    name: 'Pauline Quigley',
    location: 'Batley',
    service: 'Kitchen Tap & Plumbing',
    quote:
      'Mr. Mullah replaced an old kitchen tap. Very high standard work ethic, tidy and polite throughout. Would use again — highly recommended.',
  },
  {
    name: 'Zabir Ismail',
    location: 'Huddersfield',
    service: 'Central Heating Diagnostics',
    quote:
      'Very professional and honest. Gave proper advice rather than just pushing a quick fix. Very happy with the end result.',
  },
  {
    name: 'Andrew Walker',
    location: 'Bradford',
    service: 'Fault Resolution',
    quote:
      'Very pleasant and clearly experienced. Solved a long-standing heating problem that other engineers had failed to fix.',
  },
];

export const FAQS: FaqItem[] = [
  {
    question: 'How quickly can you get to me?',
    answer:
      'For emergencies in Dewsbury, Batley and Wakefield we are usually with you within a couple of hours (often 20–40 minutes locally). Huddersfield, Bradford and Halifax are typically 35–50 minutes or within a few hours depending on traffic and workload. When you ring we will give you a realistic window rather than an optimistic one.',
  },
  {
    question: 'Are you Gas Safe registered?',
    answer:
      'Yes. Our registration number is 211549 and you can verify it on the official Gas Safe Register website. Every engineer carries their photo ID card showing certified categories and will show it at your door without being asked.',
  },
  {
    question: 'Do you charge a callout fee?',
    answer:
      'We offer free, no-obligation quotes and surveys for boiler installations and planned work, and do not charge a callout fee for standard enquiries. Out-of-hours emergency callout rates are always confirmed transparently on the phone before dispatch.',
  },
  {
    question: 'Do you work on all boiler makes?',
    answer:
      'We work on all common domestic makes including Worcester Bosch, Vaillant, Ideal, Baxi, Viessmann, Glow-worm, Potterton, Ariston and Vokera. If you tell us the make, model and fault code when you ring, we can often bring the likely replacement part with us.',
  },
  {
    question: 'Can you help if my boiler is very old?',
    answer:
      'Usually, yes. Parts for some older models are no longer manufactured, and where that is the case we will tell you honestly rather than charging you to find out. If replacement genuinely is the better option we will explain why and give a fixed written quote.',
  },
  {
    question: 'Do you do landlord gas safety certificates (CP12)?',
    answer:
      'Yes, for single rental properties or whole portfolios across West Yorkshire. We can liaise with your tenants directly to arrange access and email your digital CP12 certificate the same day.',
  },
];

export const PRICING_TIERS = [
  {
    title: 'Repairs & Diagnostics',
    summary:
      'Quoted clearly after diagnosis. We confirm the full price for the job, including parts, before starting work.',
    badge: 'No hidden extras',
    accent: 'sky',
  },
  {
    title: 'Servicing & CP12',
    summary:
      'Annual boiler servicing and landlord gas safety certificates are fixed price with full checklist & digital paperwork.',
    badge: 'Fixed upfront price',
    accent: 'emerald',
  },
  {
    title: 'New Installations',
    summary:
      'Quoted in writing after an on-site survey. Price stays fixed unless scope changes and you agree to it first.',
    badge: 'Free on-site survey',
    accent: 'orange',
  },
  {
    title: '24/7 Emergency Callouts',
    summary:
      'Transparent out-of-hours pricing structure confirmed with you over the phone before our van is dispatched.',
    badge: '24/7 Rapid response',
    accent: 'rose',
  },
];

export const ALL_PAGES: PageRecord[] = pagesDataRaw as PageRecord[];
export const BLOG_POSTS: BlogPost[] = blogPostsRaw as BlogPost[];

export function normalizeSlugPath(path: string): string {
  if (!path || path === '/') return '/';
  const cleaned = '/' + path.replace(/^\/+|\/+$/g, '') + '/';
  return cleaned;
}

export function submitLeadToCrm(payload: {
  name: string;
  phone: string;
  email: string;
  postcode?: string;
  serviceId: string;
  urgency?: string;
  boilerType?: string;
  notes?: string;
  sourcePage?: string;
}) {
  // Fire-and-forget sync to local CRM server when running (gracefully ignored if offline)
  fetch(`${BUSINESS_INFO.crmApiUrl}/leads`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  }).catch(() => {
    // Offline fallback — website still confirms receipt cleanly
  });
}
