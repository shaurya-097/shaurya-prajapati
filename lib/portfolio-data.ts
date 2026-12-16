export interface SkillStat {
  label: string;
  value: number;
  tag: string;
  detail?: string;
}

export type DisciplineId =
  | "web-dev"
  | "ui-ux"
  | "mvp-saas"
  | "brand-creatives"
  | "hardware-iot"
  | "future-rd";

export interface ServiceDoor {
  id: DisciplineId;
  index: string;
  title: string;
  shortDesc: string;
  deliverables: string[];
  stack: string[];
  turnaround: string;
  hirePreset: string;
}

export interface CaseStudyProject {
  id: string;
  disciplineId: DisciplineId;
  disciplines?: DisciplineId[];
  year?: string;
  screenshot?: string;
  videoUrl?: string;
  badge: string;
  badgeVariant: "live" | "saas" | "design";
  title: string;
  tagline: string;
  tech: string[];
  liveUrl: string;
  githubUrl: string;
  previewType: "gps" | "saas" | "ecommerce";
  metrics: { label: string; value: string }[];
  caseStudy: {
    problem: string;
    architecture: string;
    features: string[];
    outcome: string;
  };
}

export interface StoryMilestone {
  id: string;
  period: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  isCurrent?: boolean;
}

/**
 * Central portfolio configuration.
 * Update your personal links, email, city, or project URLs here in one place.
 */
export const PORTFOLIO_PROFILE = {
  fullName: "Shaurya Prajapati",
  monogram: "SP",
  eyebrow: "AI Product Builder • Design & Creative Strategy",
  headlineName: "Shaurya Prajapati",
  roleTitle: "AI Product Builder & Product Designer",
  availability: "Available for work • Remote-first",
  city: "India · Remote-First",
  email: "shauryahp77@gmail.com",
  githubUrl: "https://github.com/shaurya-097",
  linkedinUrl: "https://www.linkedin.com/in/shaurya-prajapati-021ab341b",
  introReelUrl: "/intro-reel.mp4",
  education:
    "Diploma in Information Technology (3rd Year) — R.C. Technical Institute",
};

export const NAV_LINKS = [
  { label: "Work", href: "#work" },
  { label: "Skills", href: "#skills" },
  { label: "Story", href: "#story" },
  { label: "Contact", href: "#contact" },
] as const;

export const ABILITY_CARD_DATA = {
  edition: "CREATOR CARD // 01",
  summary:
    "Combining interface design, creative direction, analytical thinking, and AI-driven execution to turn ideas into live products fast.",
  stats: [
    {
      label: "Interface & Experience Design",
      value: 92,
      tag: "VISUAL UX",
      detail: "Visual hierarchy, editorial layouts, interactive user journeys",
    },
    {
      label: "AI Workflows & Rapid Building",
      value: 94,
      tag: "ANTIGRAVITY",
      detail: "AI-assisted product creation, Antigravity, LLM orchestration",
    },
    {
      label: "Problem Solving & Systems",
      value: 90,
      tag: "SYSTEMS",
      detail: "Frictionless UX flows, R&D planning, practical solutions",
    },
    {
      label: "Creative Mind & Storytelling",
      value: 91,
      tag: "CREATIVE",
      detail: "Brand visuals, interactive slides, worldbuilding concepts",
    },
    {
      label: "Digital Marketing & Growth",
      value: 88,
      tag: "GROWTH",
      detail: "9:16 content engines, affiliate funnels, audience hooks",
    },
    {
      label: "Product & Market Analysis",
      value: 86,
      tag: "STRATEGY",
      detail: "Feasibility analysis, unit economics, user behavior",
    },
  ] satisfies SkillStat[],
  coreStack: [
    "Interface Design",
    "AI Orchestration",
    "Antigravity",
    "Problem Solving",
    "Creative Strategy",
    "Digital Marketing",
    "Product Analysis",
    "Canva & Visuals",
    "Supabase",
    "Vercel",
  ],
};

export const SERVICE_DOORS: ServiceDoor[] = [
  {
    id: "web-dev",
    index: "01",
    title: "AI Web Products",
    shortDesc:
      "AI-accelerated web products shaped by crisp interface design, creative direction, and practical problem solving.",
    deliverables: [
      "Editorial interfaces & interactive flows powered by AI workflows",
      "Supabase / API integrations, realtime telemetry & clean architecture",
      "Fast responsive layouts deployed smoothly on Vercel",
    ],
    stack: ["AI Workflows", "Next.js", "Interface Design", "Supabase"],
    turnaround: "2–4 weeks",
    hirePreset: "Website / Web App",
  },
  {
    id: "ui-ux",
    index: "02",
    title: "Interface & Product Design",
    shortDesc:
      "Clean user interfaces, structured wireframes, and conversion-focused interactive systems.",
    deliverables: [
      "High-fidelity Figma design systems & reusable component kits",
      "Clickable interactive prototypes for stakeholder validation",
      "Responsive mobile-first layouts & clear user journeys",
    ],
    stack: ["Figma", "Design Systems", "Prototyping", "Tailwind"],
    turnaround: "1–2 weeks",
    hirePreset: "Interface & Product Design",
  },
  {
    id: "mvp-saas",
    index: "03",
    title: "App & Micro-SaaS",
    shortDesc:
      "Turning startup ideas into live, testable AI-assisted MVPs and Micro-SaaS products with clear unit economics.",
    deliverables: [
      "Scoped v1 product strategy & market feasibility analysis",
      "AI orchestration, dashboards, auth & automated webhook flows",
      "Rapid prototyping to validate real user behavior fast",
    ],
    stack: ["AI Orchestration", "Product Analysis", "Supabase", "Webhooks"],
    turnaround: "1–3 weeks",
    hirePreset: "MVP / Micro-SaaS",
  },
  {
    id: "brand-creatives",
    index: "04",
    title: "Marketing & Creatives",
    shortDesc:
      "Launch-ready visual assets, crisp product mockups, social creatives, and cohesive brand storytelling.",
    deliverables: [
      "Social media launch visuals & high-contrast ad creatives",
      "Device mockups, pitch deck visuals & hero imagery",
      "Consistent editorial typography & visual identity kits",
    ],
    stack: ["Figma", "Product Mockups", "Launch Assets", "Visual UI"],
    turnaround: "3–7 days",
    hirePreset: "Brand / Graphic Design",
  },
  {
    id: "hardware-iot",
    index: "05",
    title: "Hardware & IoT",
    shortDesc:
      "Embedded microcontroller prototypes combining 4G cellular, GPS telemetry, custom power stages, and tactile physical interfaces.",
    deliverables: [
      "ESP32-C3 Super Mini, 4G cellular & GPS antenna integration",
      "LiPo battery power management (TP4056 + 5V boost) & safety wiring",
      "Embedded firmware + realtime cloud telemetry dashboards",
    ],
    stack: ["ESP32-C3", "4G LTE + GPS", "LiPo / TP4056", "C++ / Supabase"],
    turnaround: "2–4 weeks",
    hirePreset: "Hardware / IoT",
  },
  {
    id: "future-rd",
    index: "06",
    title: "Future Creatives & R&D",
    shortDesc:
      "Upcoming experimental concepts, spatial AI interfaces, and creative R&D prototypes currently in active exploration.",
    deliverables: [
      "Experimental multimodal interfaces & spatial web interactions",
      "AI-native creative tooling & rapid concept validation builds",
      "Early-stage interactive R&D demos & technical feasibility spikes",
    ],
    stack: ["AI Agents", "WebGL / 3D", "Voice UI", "R&D Labs"],
    turnaround: "Experimental",
    hirePreset: "Experimental / R&D",
  },
];

export const FEATURED_PROJECTS: CaseStudyProject[] = [
  {
    id: "moodify",
    disciplineId: "web-dev",
    disciplines: ["web-dev", "mvp-saas"],
    year: "2026",
    screenshot: "/projects/moodify.png",
    videoUrl: "/intro-reel.mp4",
    badge: "LIVE APP",
    badgeVariant: "live",
    title: "Moodify — AI Mood-Based Music Streaming App",
    tagline:
      "Spotify-inspired AI music streaming web app with real-time webcam facial mood detection across 7 moods and zero-latency playback.",
    tech: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "face-api",
      "YouTube IFrame API",
      "iTunes API",
      "Vercel",
    ],
    liveUrl: "https://moodify-ai-music-pink.vercel.app",
    githubUrl: "https://github.com/shaurya-097",
    previewType: "gps",
    metrics: [
      { label: "AI Vision", value: "7 Moods Live" },
      { label: "Playback", value: "YouTube IFrame" },
      { label: "Metadata", value: "iTunes API" },
    ],
    caseStudy: {
      problem:
        "Users often spend time manually scrolling playlists to match their current mood.",
      architecture:
        "Built a Spotify-inspired AI music streaming web app featuring real-time webcam facial mood detection across 7 moods (@vladmandic/face-api), manual mood/category filters, Apple iTunes song metadata + square album art, and zero-latency playback via the YouTube IFrame API.",
      features: [
        "Real-time browser-based AI facial expression recognition (7 moods)",
        "Instant mood & category playlist filtering with clean metadata",
        "Seamless YouTube IFrame audio/video playback deployed on Vercel",
      ],
      outcome:
        "Delivers instant, mood-matched music discovery directly in the browser without requiring a heavy native install.",
    },
  },
  {
    id: "atelier-voyage",
    disciplineId: "mvp-saas",
    disciplines: ["mvp-saas", "web-dev", "ui-ux"],
    year: "2026",
    screenshot: "/projects/atelier-voyage.png",
    badge: "LIVE AI SAAS",
    badgeVariant: "saas",
    title: "Atelier Voyage — Advanced AI Trip Planner",
    tagline:
      "Editorial-luxury AI travel concierge crafting personalized multi-day itineraries calibrated to group size, ₹ INR budget, and dietary needs.",
    tech: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Google Gemini API",
      "OpenStreetMap",
      "Wikipedia API",
      "Vercel",
    ],
    liveUrl: "https://atelier-voyage-ai.vercel.app",
    githubUrl: "https://github.com/shaurya-097",
    previewType: "saas",
    metrics: [
      { label: "AI Engine", value: "Gemini API" },
      { label: "Budgeting", value: "₹ INR / Person" },
      { label: "Export", value: "Printable PDF" },
    ],
    caseStudy: {
      problem:
        "Planning personalized multi-day itineraries tailored to exact group size, ₹ INR budget, and dietary preferences is slow and fragmented.",
      architecture:
        "Engineered an editorial-luxury AI travel concierge using Next.js and Google Gemini API (@google/genai) with a resilient fallback engine, enriched with OpenStreetMap & Wikipedia location data, per-person ₹ INR budget optimization, Google Maps deep-links, and printable PDF export.",
      features: [
        "Personalized day-by-day itineraries calibrated to ₹ INR budget & dietary needs",
        "Automated per-person cost breakdown, money-saving tips, and Google Maps links",
        "Editorial luxury layout with one-click printable PDF itinerary export",
      ],
      outcome:
        "Turns hours of fragmented travel planning into a curated, budget-accurate itinerary in seconds.",
    },
  },
  {
    id: "ramdev-tours",
    disciplineId: "web-dev",
    disciplines: ["web-dev", "ui-ux"],
    year: "2026",
    screenshot: "/projects/ramdev-tours.png",
    badge: "LIVE PREVIEW",
    badgeVariant: "live",
    title: "Ramdev Tours & Travels — Full-Stack Booking Web App & Admin Panel",
    tagline:
      "End-to-end tours & travels booking web application with responsive storefront UI and Supabase-powered Admin Panel.",
    tech: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Supabase",
      "Admin Dashboard",
      "Vercel",
    ],
    liveUrl: "https://ramdev-tours-travels.vercel.app",
    githubUrl: "https://github.com/shaurya-097",
    previewType: "ecommerce",
    metrics: [
      { label: "Backend", value: "Supabase" },
      { label: "Operations", value: "Admin Panel" },
      { label: "Hosting", value: "Vercel" },
    ],
    caseStudy: {
      problem:
        "Needed a complete, modern web presence and internal management workflow for a tours and travels business—covering tour discovery, customer inquiries, and package management.",
      architecture:
        "Built an end-to-end tours & travels web application and responsive UI using Next.js, TypeScript, Tailwind CSS, and Supabase backend with a dedicated Admin Panel for managing packages, bookings, and travel listings.",
      features: [
        "Clean, conversion-focused travel storefront UI across desktop and mobile",
        "Full Supabase database integration with a custom Admin Panel for package & inquiry management",
        "Complete end-to-end travel workflow ready for live customer operations",
      ],
      outcome:
        "Unifies customer-facing tour booking with internal package and inquiry management in one fast web platform.",
    },
  },
  {
    id: "canva-brand-showcase",
    disciplineId: "ui-ux",
    disciplines: ["ui-ux", "brand-creatives"],
    year: "2026",
    screenshot: "/projects/canva-showcase.jpg",
    badge: "LIVE SHOWCASE",
    badgeVariant: "design",
    title: "Interactive Brand & Visual Presentation Showcase",
    tagline:
      "Editorial slideshow & visual storytelling system crafted in Canva.",
    tech: [
      "Canva",
      "Visual Design",
      "Presentation Layout",
      "Brand Typography",
    ],
    liveUrl: "https://flying-lemur-glvzht.my.canva.site/",
    githubUrl: "https://github.com/shaurya-097",
    previewType: "ecommerce",
    metrics: [
      { label: "Platform", value: "Canva Web" },
      { label: "Format", value: "Multi-Panel" },
      { label: "Year", value: "2026" },
    ],
    caseStudy: {
      problem:
        "Communicating brand concepts and structured narratives often feels flat when presented through text-heavy slides.",
      architecture:
        "Designed an interactive multi-panel visual presentation in Canva combining bold editorial typography, high-contrast organic imagery, balanced color hierarchy, and smooth slide transitions.",
      features: [
        "Multi-panel visual grid composition with crisp typographic hierarchy",
        "Seamless interactive slide transitions tailored for brand storytelling",
        "Published as a live, responsive web presentation link",
      ],
      outcome:
        "Transforms narrative brand storytelling into a cohesive, shareable live web presentation.",
    },
  },
  {
    id: "wealth-bits-deals",
    disciplineId: "brand-creatives",
    disciplines: ["brand-creatives"],
    year: "2026",
    badge: "CONTENT ENGINE",
    badgeVariant: "design",
    title: "Wealth Bits Deals — Short-Form Content & Affiliate Engine",
    tagline:
      "9:16 vertical Shorts funnel paired with WhatsApp community & pinned-comment distribution.",
    tech: ["9:16 Motion", "Shorts Funnel", "WhatsApp Growth", "Creative Hooks"],
    liveUrl: "",
    githubUrl: "https://github.com/shaurya-097",
    previewType: "ecommerce",
    metrics: [
      { label: "Format", value: "9:16 Vertical" },
      { label: "Distribution", value: "Shorts + WA" },
      { label: "Conversion", value: "Pinned CTA" },
    ],
    caseStudy: {
      problem:
        "Short-form deal videos often rack up passive views without converting viewers into repeat buyers or owned community members.",
      architecture:
        "Built a repeatable 9:16 vertical video production system engineered around 3-second visual hooks, crisp price-drop callouts, pinned-comment CTAs, and direct WhatsApp broadcast funneling.",
      features: [
        "Fast-paced 9:16 vertical layouts framed for mobile safe zones",
        "Standardized pinned-comment link routing for curated deal discovery",
        "WhatsApp community drop alerts synchronized with Shorts uploads",
      ],
      outcome:
        "Connects short-form discovery directly to an owned WhatsApp and deal conversion funnel.",
    },
  },
  {
    id: "product-launch-brand-identity",
    disciplineId: "brand-creatives",
    disciplines: ["brand-creatives"],
    year: "2026",
    badge: "BRAND & LAUNCH SUITE",
    badgeVariant: "design",
    title: "Product Launch Visuals & Brand Identity",
    tagline:
      "Editorial social carousels, studio device mockups & launch creative suite for digital products.",
    tech: ["Figma", "Device Mockups", "Social Carousels", "Art Direction"],
    liveUrl: "",
    githubUrl: "https://github.com/shaurya-097",
    previewType: "ecommerce",
    metrics: [
      { label: "Deliverables", value: "Carousels + Kits" },
      { label: "Mockups", value: "Web + Mobile" },
      { label: "Turnaround", value: "3–7 Days" },
    ],
    caseStudy: {
      problem:
        "Strong web apps and SaaS launches lose momentum when their social announcements, hero mockups, and brand visuals look inconsistent across channels.",
      architecture:
        "Assembled a unified launch creative system in Figma featuring studio-lit desktop and mobile mockups, editorial carousel templates, and cohesive typography rules.",
      features: [
        "Multi-slide LinkedIn, X, and Instagram launch carousels built to convert",
        "Custom desktop & mobile device frames tailored to product screenshots",
        "Ready-to-export multi-ratio templates (1:1, 4:5, 16:9) for rapid campaigns",
      ],
      outcome:
        "Equips founders and launches with agency-grade brand identity and launch visuals from day one.",
    },
  },

  // ROOM 05: HARDWARE & IOT
  {
    id: "safety-watch-iot",
    disciplineId: "hardware-iot",
    disciplines: ["hardware-iot"],
    year: "2026",
    screenshot: "/projects/safety-watch.png",
    videoUrl: "/intro-reel.mp4",
    badge: "HARDWARE PROTOTYPE",
    badgeVariant: "live",
    title: "4G + GPS Smart Safety Watch Prototype",
    tagline:
      "Compact wearable emergency hardware powered by ESP32-C3 Super Mini, 4G module, GPS antenna, and a Green/Orange/Red tap alert system.",
    tech: [
      "ESP32-C3 Super Mini",
      "4G Module",
      "GPS + Antenna",
      "3.7V 2000mAh LiPo",
      "TP4056 + 5V Boost",
    ],
    liveUrl: "",
    githubUrl: "https://github.com/shaurya-097",
    previewType: "gps",
    metrics: [
      { label: "MCU", value: "ESP32-C3" },
      { label: "Power", value: "2000mAh LiPo" },
      { label: "Alert Tiers", value: "G / O / R Tap" },
    ],
    caseStudy: {
      problem:
        "Emergency safety wearables often depend on a paired smartphone via Bluetooth, failing when the phone is out of reach, dead, or lost.",
      architecture:
        "Engineered a standalone cellular wearable prototype built around an ESP32-C3 Super Mini, 4G LTE modem, high-sensitivity GPS module with external antenna, 3.7V 2000mAh LiPo cell, TP4056 charger + 5V boost converter, and a color-coded Green/Orange/Red tap alert workflow.",
      features: [
        "Standalone 4G + GPS coordinate transmission without smartphone tethering",
        "Green (Safe), Orange (Caution), and Red (SOS) tactile tap alert state machine",
        "Regulated 3.7V 2000mAh LiPo battery stage with TP4056 protection & 5V boost",
        "Direct telemetry uplink compatible with live web tracking dashboards",
      ],
      outcome:
        "Demonstrates end-to-end hardware-to-cloud safety engineering from PCB power regulation to real-time alerts.",
    },
  },
  {
    id: "guardian-telemetry-node",
    disciplineId: "hardware-iot",
    disciplines: ["hardware-iot"],
    year: "2026",
    badge: "IOT TELEMETRY BRIDGE",
    badgeVariant: "saas",
    title: "Guardian IoT Telemetry & Alert Bridge",
    tagline:
      "Low-power cellular packet parser and realtime telemetry ingestion pipeline connecting wearable hardware to live map clients.",
    tech: ["Embedded C++", "AT Commands", "Supabase Realtime", "JSON Telemetry"],
    liveUrl: "",
    githubUrl: "https://github.com/shaurya-097",
    previewType: "gps",
    metrics: [
      { label: "Uplink", value: "4G Cellular" },
      { label: "Sync", value: "Realtime DB" },
      { label: "Payload", value: "GPS + Battery" },
    ],
    caseStudy: {
      problem:
        "Cellular IoT devices operate under strict power and bandwidth budgets, requiring compact payloads that still trigger instant web alerts.",
      architecture:
        "Implemented lightweight AT-command cellular dispatch on ESP32-C3 paired with structured telemetry ingestion (`device_telemetry`) for battery voltage, GPS fix status, and alert severity.",
      features: [
        "Adaptive GPS polling intervals balancing battery life and SOS speed",
        "Resilient cellular reconnect & offline coordinate buffering",
        "Instant alert escalation when Red SOS tap state triggers",
      ],
      outcome:
        "Bridges embedded microcontroller hardware seamlessly with modern real-time web interfaces.",
    },
  },

  // ROOM 06: FUTURE CREATIVES & R&D
  {
    id: "multi-site-construction-dashboard",
    disciplineId: "future-rd",
    disciplines: ["future-rd"],
    year: "2026",
    badge: "R&D • PLANNING STAGE",
    badgeVariant: "saas",
    title: "Multi-Site Construction Command Dashboard",
    tagline:
      "Single dashboard for a construction owner with 3 separate sites to track active workers, daily work completed, material consumed, completion %, and budget & timeline variance. Idea & feature planning stage (working SaaS not built yet).",
    tech: [
      "Product R&D",
      "System Architecture",
      "Dashboard Concept",
      "Feature Planning",
    ],
    liveUrl: "",
    githubUrl: "https://github.com/shaurya-097",
    previewType: "saas",
    metrics: [
      { label: "Stage", value: "Planning Only" },
      { label: "Scope", value: "3 Sites View" },
      { label: "Status", value: "Not Built Yet" },
    ],
    caseStudy: {
      problem:
        "Construction owners managing 3 separate active sites struggle to get a single clear view of active workers per site, daily work completed, material consumed, overall completion %, and budget & timeline drift.",
      architecture:
        "Planned a unified multi-site operations dashboard concept for a construction owner overseeing 3 separate sites—tracking active workers per site, daily work completed, material consumed, overall project completion %, and budget & timeline variance. Explicitly in the Idea & feature planning stage (working SaaS not built yet), with no live demo link.",
      features: [
        "Single dashboard for 3 separate construction sites tracking active workers per site",
        "Daily work completed, material consumed, and overall project completion % tracking",
        "Early visibility into budget & timeline variance (Idea & feature planning stage — working SaaS not built yet)",
      ],
      outcome:
        "Documented at the idea and feature planning stage with system architecture and metrics defined ahead of future development.",
    },
  },
  {
    id: "akhand-bharat-open-world-game",
    disciplineId: "future-rd",
    disciplines: ["future-rd"],
    year: "2026",
    badge: "R&D • WORLD PLANNING",
    badgeVariant: "design",
    title: "Akhand Bharat — Historical Open-World Game",
    tagline:
      "Massive historical India strategy, empire management & dual-scale 3D exploration concept (Game design & world planning stage — full development not started yet).",
    tech: [
      "Game Design",
      "World Building",
      "Historical Research",
      "3D Open-World Architecture",
      "R&D",
    ],
    liveUrl: "",
    githubUrl: "https://github.com/shaurya-097",
    previewType: "ecommerce",
    metrics: [
      { label: "Scale", value: "15 Kingdoms" },
      { label: "World", value: "70 Cities · 300 Vill." },
      { label: "Stage", value: "World Planning" },
    ],
    caseStudy: {
      problem:
        "Most historical strategy games rely solely on abstract map overlays, while open-world action games rarely simulate deep kingdom economies, authentic Indian biomes, and multi-kingdom diplomacy at subcontinent scale.",
      architecture:
        "Designing an ambitious historical India open-world strategy and exploration game inspired by Mount & Blade II: Bannerlord (kingdoms & armies), GTA 6 (visual realism), and Minecraft (sandbox freedom). Mapped out an initial Akhand Bharat world featuring 15 major kingdoms, 15 capitals, 30 major castles, 5–9 ports, 70 cities, 300 villages/markets, and diverse climate zones—paired with dual traversal modes (2–3 min strategic Map Mode vs. 30–40 min playable 3D Exploration Mode for routes like Gujarat to Delhi), trade/economy, historical warfare, custom world rules, and an initial Gujarat Sultanate historical research dossier. Explicitly in the game design & world planning stage (full development not started yet).",
      features: [
        "Subcontinent-scale world blueprint: 15 kingdoms, 15 capitals, 30 castles, 5–9 ports, 70 cities & 300 villages/markets",
        "Dual-scale traversal design: 2–3 min strategic Map Mode + 30–40 min playable 3D Exploration Mode (e.g., Gujarat to Delhi)",
        "Deep kingdom management, trade economy, historical rulers, warfare & Gujarat Sultanate research dossier (Design & planning stage only)",
      ],
      outcome:
        "Documented as a long-term game design & world-building blueprint; full development has not started yet.",
    },
  },
];

export const STORY_MILESTONES: StoryMilestone[] = [
  {
    id: "now",
    period: "2026 — Present",
    title: "AI Product Builder & Product Designer",
    subtitle: "Interface Design · AI Workflows · Product Strategy",
    description:
      "Combining interface craft, creative direction, problem solving, AI-assisted development, digital marketing, and product analysis to turn ideas into live products.",
    highlights: [
      "Shipping AI-accelerated web products & MVPs from 0→1",
      "Blending interface systems, growth funnels & product feasibility analysis",
    ],
    isCurrent: true,
  },
  {
    id: "guardian",
    period: "2026",
    title: "Built & Deployed Guardian GPS Tracker",
    subtitle: "Real-Time Safety Telemetry App",
    description:
      "Architected and shipped an end-to-end real-time location telemetry and map tracking web application from database schema to live deployment.",
    highlights: [
      "Engineered Supabase Realtime streaming on `device_telemetry`",
      "Integrated OpenStreetMap live coordinates & private access controls",
    ],
  },
  {
    id: "prototyping",
    period: "2025 — 2026",
    title: "Product Prototyping, AI Workflows & Digital Content",
    subtitle: "Design Systems & Rapid Iteration",
    description:
      "Focused on designing high-converting user interfaces, Figma component libraries, and AI-accelerated prototyping pipelines.",
    highlights: [
      "Combined product design craft with rapid AI-assisted engineering workflows",
      "Built reusable landing systems, SaaS flows & digital brand creatives",
    ],
  },
  {
    id: "education",
    period: "Education",
    title: "Diploma in Information Technology (3rd Year)",
    subtitle: "R.C. Technical Institute",
    description:
      "Pursuing a Diploma in Information Technology (3rd Year) at R.C. Technical Institute—combining IT fundamentals with product design and AI-assisted product building.",
    highlights: [
      "Information technology, product systems, databases & interface craft",
      "Continuous self-driven shipping of real-world AI-assisted web & product builds",
    ],
  },
];

export const HIRE_OPTIONS = {
  services: [
    "Website / Web App",
    "Mobile / App UI",
    "Interface & Product Design",
    "MVP / Micro-SaaS",
    "Brand / Graphic Design",
    "Hardware / IoT",
    "Experimental / R&D",
  ],
  budgets: {
    INR: ["Under ₹15,000", "₹15,000 – ₹50,000", "₹50,000+"],
    USD: ["Under $300", "$300 – $1,000", "$1,000+"],
  },
  timelines: ["Immediately", "Within a month", "Flexible"],
  clientTypes: ["Startup", "Business", "Agency", "Personal Project"],
};
