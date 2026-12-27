export type ProjectCategory = 'All' | 'Websites' | 'E-Commerce' | '3D & Audio' | 'AI & Tools';

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  shortTitle: string;
  watermark: string;
  category: Exclude<ProjectCategory, 'All'>;
  status: 'Showcase' | 'Client Work' | 'In Progress' | 'In Deployment';
  year: string;
  tagline: string;
  summary: string;
  objective: string;
  intervention: string[];
  stack: string[];
  image: string;
  accentHex: string;
  glowGradient: string;
  metrics: ProjectMetric[];
  liveNote: string;
  liveUrl?: string;
  repoUrl?: string;
  linkLabel?: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  gradient: string;
  accent: string;
  highlights: string[];
  icon: 'globe' | 'workflow' | 'chart' | 'sparkles';
}

export interface CredentialItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  featured?: boolean;
  badge: string;
  description: string;
  image: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Portraits' | 'Certificates' | 'Builds';
  image: string;
  caption: string;
  aspect?: string;
}

export const PROFILE = {
  fullName: 'Swaraj Deepak Patil',
  brandName: 'Swaraj Patil',
  role: 'Web Developer, UI/UX Designer & AI Builder',
  location: 'Nashik, Maharashtra, India',
  age: 16,
  grade: 'Grade 10 Student',
  email: 'jayshripatil5815@gmail.com',
  phoneDisplay: '+91 93700 12996',
  phoneRaw: '919370012996',
  instagramHandle: '@swaraj.frr',
  instagramUrl: 'https://instagram.com/swaraj.frr',
  whatsappUrl:
    'https://wa.me/919370012996?text=Hi%20Swaraj!%20I%20saw%20your%20portfolio%20and%20want%20to%20build%20a%20website%20or%20digital%20system.',
  availability: 'Available for Freelance',
  credentialsHighlight: [
    'Trinity Certified Acoustic Guitarist',
    'Grade B â€” Intermediate Drawing Exam',
    'Godavari Conclave Exhibitor (Hon. Collector, Nashik)',
    'AI & Technical Excellence Distinction, 2026',
  ],
};

export const SERVICES: ServiceItem[] = [
  {
    id: 'websites',
    title: 'High-Converting Websites',
    subtitle: 'Local Businesses, Schools & Creators',
    description:
      'Fast, mobile-first websites engineered to build instant trust, rank cleanly, and turn visitors into WhatsApp inquiries and paying clients.',
    gradient: 'from-[#F26430] via-[#D94F2B] to-[#6E1F13]',
    accent: '#F26430',
    highlights: ['Sub-second Vite/React builds', 'SEO & mobile-first UX', 'Direct WhatsApp lead flows'],
    icon: 'globe',
  },
  {
    id: 'automation',
    title: 'AI & Workflow Automation',
    subtitle: 'Connected Business Systems',
    description:
      'Turn repetitive manual work â€” WhatsApp orders, stock checks, confirmations, and reporting â€” into reliable, automated digital pipelines.',
    gradient: 'from-[#29B6D8] via-[#137A96] to-[#0B2C38]',
    accent: '#29B6D8',
    highlights: ['Automated WhatsApp ordering', 'Embedded AI chat assistants', 'Serverless Netlify + Node'],
    icon: 'workflow',
  },
  {
    id: 'dashboards',
    title: 'Business Dashboards',
    subtitle: 'Real-Time Operations Control',
    description:
      'Clean, actionable owner dashboards displaying live revenue, channel-wise orders, inventory status, and customer activity in one place.',
    gradient: 'from-[#7C4DFF] via-[#4C2A9E] to-[#1D123D]',
    accent: '#9E7BFF',
    highlights: ['Live revenue & KPI tracking', 'Supabase backend & auth', 'Role-ready admin panels'],
    icon: 'chart',
  },
  {
    id: 'uiux',
    title: 'UI/UX & 3D Experiences',
    subtitle: 'Interactive & Animated Web Craft',
    description:
      'Memorable product showcases with kinetic typography, smooth motion systems, WebGL 3D scenes, and interactive Web Audio sound design.',
    gradient: 'from-[#E5B567] via-[#9E6E28] to-[#3B2609]',
    accent: '#E5B567',
    highlights: ['Three.js & 3D interactivity', 'Framer Motion choreography', 'Web Audio API soundscapes'],
    icon: 'sparkles',
  },
];

export const SKILL_GROUPS = [
  {
    label: 'Frontend & Motion',
    color: '#F26430',
    skills: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Framer Motion', 'UI/UX Systems'],
  },
  {
    label: '3D, Sound & Creative',
    color: '#E5B567',
    skills: ['Three.js (WebGL)', 'MediaPipe Hand Tracking', 'Web Audio API', 'Kinetic Typography', 'Intermediate Drawing (Grade B)'],
  },
  {
    label: 'Backend & Automation',
    color: '#29B6D8',
    skills: ['Node.js', 'Express', 'Netlify Functions', 'Supabase', 'WhatsApp Order Flows', 'Python / PySide6'],
  },
  {
    label: 'AI-Native Engineering',
    color: '#9E7BFF',
    skills: ['AI Agent Architecture', 'Multi-LLM (Gemini, Claude, Grok)', 'Prompt & Workflow Design', 'AI-Assisted Rapid Shipping', 'Live Web Grounding', 'Mobile-First Building'],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'jarvis-ai-workspace',
    index: '01',
    title: 'J.A.R.V.I.S. AI Workspace',
    shortTitle: 'J.A.R.V.I.S.',
    watermark: 'JARVIS',
    category: 'AI & Tools',
    status: 'Showcase',
    year: '2026',
    tagline: 'Holographic AI command center with particle neural globe, voice/chat & camera scan.',
    summary:
      'A J.A.R.V.I.S.-inspired personal AI command interface featuring an interconnected cyan particle neural globe, 7 workspace modes (Companion, Build, Research, Sentinel, Focus, Creator, Eng), voice & text input, and a live camera scanning overlay.',
    objective:
      'Create a cinematic, functional AI companion workspace that feels alive and unites chat, research, focus, and vision inside one futuristic shell.',
    intervention: [
      'Real-time interconnected cyan particle neural globe centerpiece',
      '7 dedicated workspace modes: Companion, Build, Research, Sentinel, Focus, Creator & Eng',
      'Integrated voice/audio controls with live chat ("Standing by, sir. All Swaraj Industries systems online.")',
      'Live corner camera SCANNING overlay for future computer-vision workflows',
    ],
    stack: ['AI Agents', 'WebGL / Particles', 'Voice UI', 'Computer Vision', 'React'],
    image: './images/hero-jarvis.webp',
    accentHex: '#22D3EE',
    glowGradient: 'radial-gradient(circle at 50% 45%, rgba(34,211,238,0.34), rgba(14,116,144,0.14) 48%, transparent 74%)',
    metrics: [
      { label: 'Modes', value: '07' },
      { label: 'Core UI', value: 'Globe AI' },
      { label: 'Input', value: 'Voice+Chat' },
      { label: 'Vision', value: 'Scanning' },
    ],
    liveNote: 'Featured AI invention build â€” desktop & web companion showcase.',
  },
  {
    id: 'physica360',
    index: '02',
    title: 'Physica360',
    shortTitle: 'Physica360',
    watermark: 'PHYSICA',
    category: '3D & Audio',
    status: 'Showcase',
    year: '2026',
    tagline: 'Interactive WebGL2 3D physics, anatomy & engineering lab with AI 3D Studio.',
    summary:
      'Interactive WebGL2 3D model explainer and lab for physics, anatomy, space, and engineering â€” orbit, dissect, and simulate 34+ curated 3D models with live sliders, GSAP camera flights, or generate custom 3D apparatuses with Gemini AI.',
    objective:
      'Make complex science and engineering concepts tangible for Class 8â€“12 students, educators, and institutes directly in the browser.',
    intervention: [
      '34+ curated interactive 3D models with WebGL2 + UnrealBloomPass & cutaway views',
      '2-stage Gemini AI 3D Studio for prompt-to-Three.js synthesis with GLB export',
      'Student Build Lab with 15 working models, â‚¹ parts lists, and viva Q&A',
      'Planetary Gravity & Multi-Bounce Simulator (Moon, Mars, Earth, Jupiter)',
    ],
    stack: ['Three.js', 'WebGL2', 'GSAP', 'Gemini AI', 'GLB Export'],
    image: './images/hero-physica360.webp',
    accentHex: '#38BDF8',
    glowGradient: 'radial-gradient(circle at 55% 42%, rgba(56,189,248,0.32), rgba(79,70,229,0.16) 50%, transparent 75%)',
    metrics: [
      { label: '3D Models', value: '34+' },
      { label: 'Build Lab', value: '15 Models' },
      { label: 'Renderer', value: 'WebGL2' },
      { label: 'AI Studio', value: 'Gemini' },
    ],
    liveUrl: 'https://physica360.github.io/',
    linkLabel: 'Visit Live Site',
    liveNote: 'Live deployment at physica360.github.io',
  },
  {
    id: 'pureframe-studio',
    index: '03',
    title: 'PureFrame Studio',
    shortTitle: 'PureFrame',
    watermark: 'PURE',
    category: 'AI & Tools',
    status: 'Showcase',
    year: '2026',
    tagline: '100% browser-local Gemini AI watermark remover with Magic Eraser synthesis.',
    summary:
      'Zero-upload, on-device Gemini AI watermark remover using HTML5 Canvas reverse-alpha guidance, texture-preserving exemplar patch synthesis, and a locked 6px outline eraser â€” processing images in under 60ms at full resolution.',
    objective:
      'Give creators and designers fast, lossless AI watermark cleanup with complete privacy and zero cloud uploads.',
    intervention: [
      'Multi-scale corner snap (48pxâ€“128px) with 2-pass reverse-alpha guide & 6px lock',
      '100% local processing in <60ms across JPG, PNG, WebP, batch ZIP & Video Beta',
      '4Ã— Corner Pixel Loupe, clipboard paste & Google Cloud History',
      'Companion Chrome Extension (Manifest V3), Userscript, CLI & AI Agent SKILL.md',
    ],
    stack: ['HTML5 Canvas', 'TypeScript', 'Image Processing', 'Chrome MV3', 'Zero-Upload'],
    image: './images/hero-pureframe.webp',
    accentHex: '#10B981',
    glowGradient: 'radial-gradient(circle at 50% 45%, rgba(16,185,129,0.32), rgba(6,95,70,0.14) 50%, transparent 75%)',
    metrics: [
      { label: 'Speed', value: '<60ms' },
      { label: 'Privacy', value: '100% Local' },
      { label: 'Lock Mask', value: '6px' },
      { label: 'Formats', value: 'Img+Vid' },
    ],
    liveUrl: 'https://pureframe.netlify.app/',
    linkLabel: 'Visit Live Site',
    liveNote: 'Live deployment at pureframe.netlify.app',
  },
  {
    id: 'pforpix-live',
    index: '04',
    title: 'PforPIX',
    shortTitle: 'PforPIX',
    watermark: 'PIXELS',
    category: 'E-Commerce',
    status: 'Showcase',
    year: '2026',
    tagline: 'AI-generated, CTR-optimized YouTube thumbnail marketplace for creators.',
    summary:
      'Premium marketplace for pre-made and custom 4K AI-generated YouTube thumbnails across Gaming, Finance, Tech, AI, Education, Vlogs, and Business â€” rated 4.9/5 by 100+ happy creators.',
    objective:
      'Let video creators discover, preview, and order scroll-stopping thumbnails in seconds with direct social ordering.',
    intervention: [
      'Instant-delivery catalog of 17+ niche-categorized 4K thumbnail designs',
      'Floating hero collage highlighting high-CTR visual concepts',
      'Custom thumbnail design workflow with direct WhatsApp, IG & Telegram links',
      'Dark glassmorphism interface tuned for creator artwork contrast',
    ],
    stack: ['React', 'Tailwind CSS', 'Glassmorphism UI', 'Marketplace UX', 'Vite'],
    image: './images/hero-pforpix.webp',
    accentHex: '#EC4899',
    glowGradient: 'radial-gradient(circle at 55% 42%, rgba(236,72,153,0.32), rgba(41,182,216,0.16) 50%, transparent 75%)',
    metrics: [
      { label: 'Catalog', value: '17+ Cards' },
      { label: 'Rating', value: '4.9/5' },
      { label: 'Quality', value: '4K Ready' },
      { label: 'Delivery', value: 'Instant' },
    ],
    liveUrl: 'https://pforpix.netlify.app/',
    linkLabel: 'Visit Live Site',
    liveNote: 'Live deployment at pforpix.netlify.app',
  },
  {
    id: 'nees1-live',
    index: '05',
    title: 'NEES1 â€” New Era English School',
    shortTitle: 'NEES1 School',
    watermark: 'ACADEMIA',
    category: 'Websites',
    status: 'Client Work',
    year: '2026',
    tagline: 'Official website for New Era English School, Nashik (Nurseryâ€“Grade X, SSC).',
    summary:
      'Official institutional website for New Era English School in Govind Nagar, Nashik (1,500+ students, Maharashtra State Board SSC), combining modern technology with Bharatiya Sanskriti values.',
    objective:
      'Give Nashik parents a trustworthy digital campus covering admissions notices, academics, facilities, uniform guidelines, and offline counseling directions.',
    intervention: [
      'Top admissions announcement strip, direct phone & WhatsApp chat access',
      'Campus life gallery carousel, facilities, activities & house sports guidelines',
      'Dedicated offline in-person counseling & embedded Govind Nagar map',
      'Responsive SSC school architecture tailored for mobile parents',
    ],
    stack: ['React', 'Vite', 'Tailwind CSS', 'Institutional UX', 'SEO'],
    image: './images/hero-nees1.webp',
    accentHex: '#F26430',
    glowGradient: 'radial-gradient(circle at 55% 45%, rgba(242,100,48,0.34), rgba(145,58,18,0.14) 50%, transparent 75%)',
    metrics: [
      { label: 'Students', value: '1,500+' },
      { label: 'Classes', value: 'Nurâ€“X' },
      { label: 'Board', value: 'SSC' },
      { label: 'City', value: 'Nashik' },
    ],
    liveUrl: 'https://nees1.netlify.app/',
    linkLabel: 'Visit Live Site',
    liveNote: 'Live deployment at nees1.netlify.app',
  },
  {
    id: 'deeps-in-market-live',
    index: '06',
    title: 'Deeps In Market',
    shortTitle: 'Deeps In Market',
    watermark: 'MARKET',
    category: 'Websites',
    status: 'Client Work',
    year: '2026',
    tagline: 'Multilingual stock market training & financial advisory platform in Nashik.',
    summary:
      'Website for Deeps In Market (Deepak Patil) offering classroom & live online stock market training, market counselling, and demat support in English, Hindi, and Marathi.',
    objective:
      'Build trust for aspiring traders in Nashik with clear course tracks, live market hours practice, and instant demo-class booking.',
    intervention: [
      'Multilingual UI switcher supporting English, Hindi (à¤¹à¤¿à¤‚), and Marathi (à¤®à¤°à¤¾)',
      '3 structured course tracks: Foundation, Technical/Fundamental & Options',
      'Free demo class reservation, topic ticker & 200+ alumni WhatsApp community',
      'Direct phone, Google Maps directions & market-risk disclaimer footer',
    ],
    stack: ['React', 'Tailwind CSS', 'i18n (EN/HI/MR)', 'Conversion UX', 'WhatsApp'],
    image: './images/hero-deepsinmarket.webp',
    accentHex: '#EF4444',
    glowGradient: 'radial-gradient(circle at 52% 48%, rgba(239,68,68,0.28), rgba(16,185,129,0.14) 50%, transparent 75%)',
    metrics: [
      { label: 'Languages', value: 'EN/HI/MR' },
      { label: 'Students', value: '200+' },
      { label: 'Tracks', value: '03' },
      { label: 'Experience', value: '5+ Yrs' },
    ],
    liveUrl: 'https://deepsinmarket.netlify.app/',
    linkLabel: 'Visit Live Site',
    liveNote: 'Live deployment at deepsinmarket.netlify.app',
  },
  {
    id: 'rainatek',
    index: '07',
    title: 'Rainatek',
    shortTitle: 'Rainatek',
    watermark: 'RAINATEK',
    category: 'Websites',
    status: 'Client Work',
    year: '2026',
    tagline: 'Enterprise IT, SAP/ERP consulting & senior tech staffing website (Frisco, TX).',
    summary:
      'Corporate website for Raina Technology Consulting LLC (Rainatek) featuring enterprise SAP/ERP consulting, Delivery Triad model, interactive 7-stage ERP roadmap, platform engineering telemetry, and corporate inquiry flows.',
    objective:
      'Establish Fortune-100 executive credibility across North America, New York, and London with clear consulting practices and talent engagement CTAs.',
    intervention: [
      'Interactive 7-stage ERP Consulting Practice roadmap (01 Discovery â†’ 07 Live & Beyond)',
      'Delivery Triad model & 8-Point Candidate Evaluation Rubric showcase',
      'Digital Solutions & Platform Engineering telemetry readout + industry verticals',
      'IT Advisory contract re-evaluation, FAQ accordion & Frisco HQ map inquiry form',
    ],
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Enterprise UI', 'Interactive Roadmap'],
    image: './images/hero-rainatek.webp',
    accentHex: '#3B82F6',
    glowGradient: 'radial-gradient(circle at 55% 45%, rgba(59,130,246,0.32), rgba(30,64,175,0.14) 50%, transparent 75%)',
    metrics: [
      { label: 'SLA', value: '98.4%' },
      { label: 'ERP Stages', value: '07' },
      { label: 'Hubs', value: 'US / UK' },
      { label: 'Focus', value: 'Enterprise' },
    ],
    liveUrl: 'https://rainatek.netlify.app/',
    linkLabel: 'Visit Live Site',
    liveNote: 'Live deployment at rainatek.netlify.app',
  },
  {
    id: 'unicus-estate',
    index: '08',
    title: 'Unicus Estate',
    shortTitle: 'Unicus Estate',
    watermark: 'UNICUS',
    category: 'Websites',
    status: 'Showcase',
    year: '2026',
    tagline: '18-acre, 101-plot weekend hill estate concept in Igatpuri with SVG masterplan.',
    summary:
      'Hand-written concept website for Unicus Real Estate â€” an 18-acre, 101-plot gated weekend-home development in the Sahyadri hills near Igatpuri (0.6 km from Camel Valley Point) featuring a tappable SVG masterplan.',
    objective:
      'Give Mumbai and Nashik buyers an atmospheric, serene hill-estate browsing experience with interactive plot inspection and direct WhatsApp site-visit booking.',
    intervention: [
      'Hand-written HTML/CSS/JS with zero bloat and fast mobile performance',
      'Tappable interactive SVG masterplan showing Available, Reserved & Booked plots',
      '4 plot size tiers (2,500â€“5,000 sq ft) with instant WhatsApp enquiry',
      'Sahyadri regional photo gallery and transparent concept-proposal framing',
    ],
    stack: ['HTML5', 'CSS3', 'JavaScript', 'Interactive SVG', 'WhatsApp API'],
    image: './images/hero-unicus.webp',
    accentHex: '#22C55E',
    glowGradient: 'radial-gradient(circle at 50% 45%, rgba(34,197,94,0.28), rgba(20,83,45,0.16) 50%, transparent 75%)',
    metrics: [
      { label: 'Estate', value: '18 Acres' },
      { label: 'NA Plots', value: '101' },
      { label: 'Plot Sizes', value: '2.5â€“5k' },
      { label: 'Landmark', value: '0.6 km' },
    ],
    liveUrl: 'https://swarajpatil-tech.github.io/unicus-estate/',
    linkLabel: 'Visit Live Site',
    liveNote: 'Live deployment at swarajpatil-tech.github.io/unicus-estate',
  },
  {
    id: 'nashik-demos',
    index: '09',
    title: 'Nashik Demos Collection',
    shortTitle: 'Nashik Demos',
    watermark: 'NASHIK',
    category: 'Websites',
    status: 'Showcase',
    year: '2026',
    tagline: '39 self-contained demo websites built for small businesses across Nashik.',
    summary:
      'A curated open-source collection of 39 working, single-file HTML/CSS/JS demo websites crafted for local Nashik businesses that had no website or a broken bio link â€” spanning CAs, advocates, dental & physio clinics, architects, gyms, and coaching academies.',
    objective:
      'Show local Nashik business owners what a real, fast, tailored web presence looks like with zero templates and zero framework overhead.',
    intervention: [
      '39 individual self-contained business sites under demos/<slug>/index.html',
      'Filterable gallery index powered by manifest.json metadata',
      'Covers CAs, advocates, dentists, architects, gyms, event planners & UPSC/MPSC academies',
      'Zero build step, zero dependencies â€” hosted cleanly on GitHub Pages',
    ],
    stack: ['HTML5', 'CSS3', 'JavaScript', 'GitHub Pages', 'manifest.json'],
    image: './images/hero-nashik-demos.svg',
    accentHex: '#F97316',
    glowGradient: 'radial-gradient(circle at 50% 45%, rgba(249,115,22,0.34), rgba(154,52,18,0.14) 50%, transparent 75%)',
    metrics: [
      { label: 'Demo Sites', value: '39' },
      { label: 'City', value: 'Nashik' },
      { label: 'Stack', value: 'Pure Web' },
      { label: 'Hosting', value: 'GH Pages' },
    ],
    repoUrl: 'https://github.com/swarajpatil-tech/nashik-demos',
    liveUrl: 'https://swarajpatil-tech.github.io/nashik-demos/',
    linkLabel: 'View GitHub Repo',
    liveNote: 'Collection repository on GitHub (39 local business demos).',
  },
  {
    id: 'madly-wholesale',
    index: '10',
    title: 'Madly Wholesale',
    shortTitle: 'Madly Wholesale',
    watermark: 'MADLY',
    category: 'E-Commerce',
    status: 'Showcase',
    year: '2026',
    tagline: 'Dark & gold luxury wholesale storefront with tiered volume discounts.',
    summary:
      'A high-trust B2B wholesale store spanning luxury watches, executive gift sets, streetwear, and art prints â€” engineered with tiered volume pricing and a frictionless WhatsApp checkout flow.',
    objective:
      'Give wholesale buyers a luxury editorial browsing experience while eliminating slow multi-step checkouts with instant bulk pricing and direct WhatsApp ordering.',
    intervention: [
      'Obsidian + burnished gold visual direction tailored for luxury retail buyers',
      'Dynamic catalog filtering across watches, combos, streetwear, and prints',
      'Tiered volume discount calculator connected directly to WhatsApp order summaries',
      'Conversion-focused B2B trust badges, express shipping callouts, and mobile cart',
    ],
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'WhatsApp API Flow', 'Responsive UI'],
    image: './images/proj-madly.webp',
    accentHex: '#E5B567',
    glowGradient: 'radial-gradient(circle at 60% 45%, rgba(229,181,103,0.34), rgba(140,94,20,0.12) 45%, transparent 72%)',
    metrics: [
      { label: 'Product Categories', value: '04' },
      { label: 'Checkout Flow', value: '1-Tap WA' },
      { label: 'Pricing Model', value: 'Tiered B2B' },
      { label: 'Design Mood', value: 'Dark Gold' },
    ],
    liveUrl: 'https://madlysale.netlify.app/',
    linkLabel: 'Visit Live Site',
    liveNote: 'Live deployment at madlysale.netlify.app',
  },
  {
    id: 'luxury-watch',
    index: '11',
    title: 'Luxury Watch Experience',
    shortTitle: 'MONARCH Watch',
    watermark: 'MONARCH',
    category: 'E-Commerce',
    status: 'Showcase',
    year: '2026',
    tagline: 'Museum-grade horology showcase inspired by Swiss haute watchmaking.',
    summary:
      'An editorial luxury timepiece experience crafted for MONARCH â€” showcasing caliber architecture, atelier storytelling, ambient gold lighting, and private salon allocation cues.',
    objective:
      'Elevate a product page into an unforgettable tactile ritual where every scroll feels like inspecting a mechanical masterpiece.',
    intervention: [
      'Editorial serif + tracked monospace typography inspired by Geneva watch houses',
      'Warm amber radial aura framing high-contrast watch macro photography',
      'Sectioned story navigation: Architecture, Caliber, Atelier, Provenance, Specs, Ritual',
      'Interactive ambient sound toggle and private salon reservation aesthetic',
    ],
    stack: ['React', 'Tailwind CSS', 'Motion Choreography', 'Web Audio Toggle', 'Luxury UI'],
    image: './images/proj-watch.webp',
    accentHex: '#D89B3C',
    glowGradient: 'radial-gradient(circle at 50% 45%, rgba(216,155,60,0.38), rgba(102,64,12,0.14) 48%, transparent 74%)',
    metrics: [
      { label: 'Story Chapters', value: '06' },
      { label: 'Visual Focus', value: 'Macro Luxe' },
      { label: 'Reserve Spec', value: '72H' },
      { label: 'Audio State', value: 'Interactive' },
    ],
    liveUrl: 'https://watch56.netlify.app/',
    linkLabel: 'Visit Live Site',
    liveNote: 'Live deployment at watch56.netlify.app',
  },
  {
    id: 'swaraj-pro-web-suite',
    index: '12',
    title: 'Swaraj Pro Web Suite',
    shortTitle: 'SWARAJ Audio / Suite',
    watermark: 'SUITE',
    category: '3D & Audio',
    status: 'Showcase',
    year: '2026',
    tagline: 'Hardware-grade product showcase & interactive web suite tools.',
    summary:
      'A sleek suite of modern web experiences and precision hardware-inspired showcases â€” featuring dual-node acoustic visuals, interactive tuners, spec benchmarks, and embedded AI assistant triggers.',
    objective:
      'Prove how indie web builds can rival flagship hardware launch pages in clarity, speed, and polish.',
    intervention: [
      'Flagship monochrome glass navigation with integrated Ask AI & order CTAs',
      'High-impact typographic hierarchy pairing crisp sans with italic serif accents',
      'Interactive benchmark cards highlighting key acoustic & engineering metrics',
      'Modular component suite reusable across client product launches',
    ],
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Web Audio API', 'AI Integration'],
    image: './images/proj-audio-suite.webp',
    accentHex: '#B8C4D4',
    glowGradient: 'radial-gradient(circle at 55% 45%, rgba(160,180,205,0.28), rgba(70,82,102,0.12) 48%, transparent 75%)',
    metrics: [
      { label: 'Driver Spec', value: '11.4mm' },
      { label: 'Phase Sync', value: 'Â±0.6ms' },
      { label: 'AI Trigger', value: 'Built-In' },
      { label: 'Layout Style', value: 'Flagship' },
    ],
    liveUrl: 'https://swarajpro1.netlify.app/',
    linkLabel: 'Visit Live Site',
    liveNote: 'Live deployment at swarajpro1.netlify.app',
  },
  {
    id: 'swaraj-pro-tennis',
    index: '13',
    title: 'Swaraj Pro Tennis',
    shortTitle: 'Pro Tennis 3D',
    watermark: 'TENNIS',
    category: '3D & Audio',
    status: 'In Deployment',
    year: '2026',
    tagline: '3D browser tennis game with MediaPipe hand-tracking & Pocket Racket.',
    summary:
      'An ambitious 3D browser tennis game built with React, Three.js, and MediaPipe hand-tracking â€” playable via webcam gestures, mouse, or keyboard, complete with a "Pocket Racket" phone controller concept.',
    objective:
      'Push browser interactivity beyond static sites by merging real-time computer vision, physics, and 3D WebGL inside a zero-install webpage.',
    intervention: [
      'Real-time 3D arena and ball trajectory physics rendered with Three.js',
      'MediaPipe webcam hand-tracking for natural racket swing control',
      'Fallback mouse and keyboard input modes for instant accessibility',
      'Concepted "Pocket Racket" companion mode turning a smartphone into a controller',
    ],
    stack: ['React', 'Three.js', 'MediaPipe', 'Computer Vision', 'TypeScript'],
    image: './images/proj-tennis.webp',
    accentHex: '#20D3A0',
    glowGradient: 'radial-gradient(circle at 55% 40%, rgba(32,211,160,0.34), rgba(14,105,120,0.14) 48%, transparent 74%)',
    metrics: [
      { label: 'Control Modes', value: '04' },
      { label: 'Vision Engine', value: 'MediaPipe' },
      { label: '3D Engine', value: 'Three.js' },
      { label: 'Status', value: 'Deploying' },
    ],
    liveNote: 'Currently in deployment â€” live playable URL coming soon.',
  },
  {
    id: 'sandeeps-music-academy',
    index: '14',
    title: "Sandeep's Music Academy",
    shortTitle: 'Music Academy',
    watermark: 'ACOUSTIC',
    category: 'Websites',
    status: 'In Progress',
    year: '2026',
    tagline: 'Media-rich website for a two-branch music academy in Nashik.',
    summary:
      'A client site currently in progress for a two-branch music academy in Nashik â€” built to feel rhythmic and alive with student reels, performance photo galleries, and an interactive fee/plan estimator.',
    objective:
      'Help students and parents explore courses, hear real academy energy, and estimate class fees effortlessly before visiting a branch.',
    intervention: [
      'Warm acoustic visual mood blending studio photography and expressive type',
      'Media-heavy galleries built for short-form reels and stage performances',
      'Interactive fee & batch plan estimator tailored to both Nashik branches',
      'Direct WhatsApp trial-class booking flow',
    ],
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Interactive Estimator', 'Media Gallery'],
    image: './images/proj-music.svg',
    accentHex: '#F59E0B',
    glowGradient: 'radial-gradient(circle at 50% 45%, rgba(245,158,11,0.32), rgba(180,70,20,0.15) 50%, transparent 75%)',
    metrics: [
      { label: 'Branches', value: '02' },
      { label: 'Feature', value: 'Fee Tool' },
      { label: 'Media', value: 'Reels+Pics' },
      { label: 'Stage', value: 'In Build' },
    ],
    liveNote: 'Client project actively in progress â€” live URL coming soon.',
  },
];

export const CREDENTIALS: CredentialItem[] = [
  {
    id: 'godavari',
    title: 'The Godavari Impact & Investment Conclave â€” Key Recognition',
    issuer: 'Godavari Foundation Â· Nashik District Administration Â· Kumbhathon & CSRBOX',
    date: '24 February 2026',
    featured: true,
    badge: 'MAIN RECOGNITION',
    description:
      'Exhibited innovation and presented directly to Hon. Shri. Ayush Prasad, Collector & District Magistrate, Nashik â€” recognized for commitment to service, technology stewardship, and local impact.',
    image: './images/cert-godavari.webp',
  },
  {
    id: 'ai-odyssey',
    title: 'AI & Technical Excellence â€” AI Odyssey (2025â€“26)',
    issuer: 'New Era English School Â· AI Fest',
    date: '17 February 2026',
    badge: 'AI DISTINCTION 2026',
    description:
      'Recognized for participating in "AI Odyssey: Where Ideas Come Alive" â€” showcasing practical AI-driven thinking and technical execution.',
    image: './images/cert-ai-odyssey.webp',
  },
  {
    id: 'eureka',
    title: 'Eureka 2.0 AI Fest â€” Innovation Appreciation',
    issuer: 'New Era English School Â· Powered by AI Fest',
    date: '12 September 2025',
    badge: 'INNOVATION AWARD',
    description:
      'Awarded Certificate of Appreciation at Eureka 2.0 Powered by AI Fest (2025â€“26) for creative AI innovation and project presentation.',
    image: './images/cert-eureka.webp',
  },
  {
    id: 'yip',
    title: 'Young Indians Parliament (YIP) 2026 â€” Delegate',
    issuer: 'Young Indians (Yi) Â· CII Â· City Level Round, Nashik',
    date: '21 June 2026',
    badge: 'REFORMED DELEGATE',
    description:
      'Participated as an active delegate in the City Level Round of the Young Indians Parliament 2026 in Nashik, commended for preparation and parliamentary engagement.',
    image: './images/cert-yip.webp',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-godavari',
    title: 'Godavari Impact & Investment Conclave',
    category: 'Certificates',
    image: './images/cert-godavari.webp',
    caption: 'Main Certificate â€” Presented innovation to the Collector & District Magistrate, Nashik (Feb 2026).',
  },
  {
    id: 'gal-guitar',
    title: 'Acoustic Roots — Trinity Certified',
    category: 'Portraits',
    image: './images/swaraj-patil-guitar.webp',
    caption: 'Trinity Certified Acoustic Guitarist — blending musical rhythm with interactive Web Audio design.',
  },
  {
    id: 'gal-night',
    title: 'Nashik Evenings',
    category: 'Portraits',
    image: './images/swaraj-patil-nashik.webp',
    caption: 'Swaraj Patil by the river in Nashik, Maharashtra.',
  },
  {
    id: 'gal-watch',
    title: 'MONARCH Luxury Watch Experience',
    category: 'Builds',
    image: './images/proj-watch.webp',
    caption: 'Editorial horology showcase balancing Swiss serif elegance and ambient gold depth.',
  },
  {
    id: 'gal-madly',
    title: 'Madly Wholesale Storefront',
    category: 'Builds',
    image: './images/proj-madly.webp',
    caption: 'Dark + gold luxury wholesale store with tiered volume discounts and WhatsApp checkout.',
  },
  {
    id: 'gal-nature',
    title: 'Quiet Focus',
    category: 'Portraits',
    image: './images/swaraj-patil-portrait.webp',
    caption: 'Self-taught web developer, UI/UX designer, and creative builder from Nashik.',
  },
  {
    id: 'gal-audio',
    title: 'Swaraj Audio / Pro Web Suite',
    category: 'Builds',
    image: './images/proj-audio-suite.webp',
    caption: 'Flagship hardware-style web showcase with embedded AI trigger.',
  },
  {
    id: 'gal-ai-odyssey',
    title: 'AI Odyssey Certificate (2026)',
    category: 'Certificates',
    image: './images/cert-ai-odyssey.webp',
    caption: 'AI Odyssey: Where Ideas Come Alive â€” New Era English School.',
  },
  {
    id: 'gal-eureka',
    title: 'Eureka 2.0 AI Fest Certificate',
    category: 'Certificates',
    image: './images/cert-eureka.webp',
    caption: 'Eureka 2.0 Powered by AI Fest (2025â€“26) appreciation certificate.',
  },
  {
    id: 'gal-yip',
    title: 'Young Indians Parliament 2026',
    category: 'Certificates',
    image: './images/cert-yip.webp',
    caption: 'City Level Round Delegate, Nashik â€” Yi / CII.',
  },
];
