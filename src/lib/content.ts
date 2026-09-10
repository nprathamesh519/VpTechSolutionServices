export type Project = {
  slug: string;
  name: string;
  tagline: string;
  category: string;
  accent: string;
  overview: string;
  problem: string;
  research: string;
  solution: string;
  features: string[];
  stack: string[];
  challenges: string[];
  results: string[];
  future: string[];
  demoUrl?: string;
};

export const projects: Project[] = [
  {
    slug: "naaricare",
    name: "NaariCare",
    tagline: "AI-powered women's healthcare platform",
    category: "Healthcare",
    accent: "from-pink-500/80 to-purple-500/80",
    demoUrl: "https://naari-care-rho.vercel.app/",
    overview:
      "NaariCare is a women's health platform combining machine learning prediction models with everyday tracking, doctor discovery and government scheme awareness.",
    problem:
      "Women in tier-2 and tier-3 cities lack early screening for PCOS and menopause, and rarely discover the NGOs or government schemes available to them.",
    research:
      "We studied public health datasets, interviewed practitioners and mapped the full care journey from first symptom to specialist consultation.",
    solution:
      "A responsive web platform with ML-backed risk prediction, cycle tracking, curated diet and exercise plans, verified doctors, NGO directories and an AI assistant.",
    features: [
      "PCOS prediction",
      "Menstrual tracking",
      "Menopause prediction",
      "Verified doctors directory",
      "NGO connections",
      "Government schemes",
      "Diet plans",
      "Exercise programs",
      "AI health assistant",
    ],
    stack: ["React", "Supabase", "Python ML", "Responsive UI"],
    challenges: [
      "Balancing model accuracy with explainability for non-clinical users",
      "Designing sensitive health content that feels safe and private",
    ],
    results: [
      "Full care journey in one platform",
      "Sub-second dashboard loads",
      "Accessible on low-end mobile devices",
    ],
    future: ["Regional language support", "Wearable integrations", "Teleconsultation"],
  },
  {
    slug: "dukaansathi",
    name: "DukaanSathi",
    tagline: "Restaurant management and POS system",
    category: "Restaurant",
    accent: "from-orange-500/80 to-pink-500/80",
    demoUrl: "https://dukaansathi-9qxt.onrender.com/",
    overview:
      "DukaanSathi runs the full restaurant floor: point of sale, kitchen display, QR ordering, inventory and reporting in a single real-time workspace.",
    problem:
      "Independent restaurants juggle paper tickets, separate billing software and manual stock registers, losing orders and margin every service.",
    research:
      "We shadowed dinner service at multiple outlets to time each step from order capture to kitchen handoff to settlement.",
    solution:
      "A real-time system where QR orders, counter orders and kitchen status share one source of truth, with staff dashboards and daily reports.",
    features: [
      "Point of sale",
      "Kitchen display system",
      "QR ordering",
      "Inventory control",
      "Billing & GST",
      "Sales reports",
      "Staff dashboard",
    ],
    stack: ["React", "Supabase"],
    challenges: [
      "Realtime kitchen sync over unreliable venue Wi-Fi",
      "Touch-first UI usable during peak service",
    ],
    results: ["Faster order-to-kitchen handoff", "Zero paper tickets", "Live stock visibility"],
    future: ["Multi-outlet management", "Loyalty programme", "Delivery aggregator sync"],
  },
  {
    slug: "warranty-keeper",
    name: "Warranty Keeper",
    tagline: "Never lose a warranty claim again",
    category: "Business Software",
    accent: "from-blue-500/80 to-cyan-500/80",
    demoUrl: "https://warrentyapp.vercel.app/",
    overview:
      "A warranty management platform that stores product invoices, tracks expiry dates and emails reminders before coverage ends.",
    problem:
      "Households and small businesses lose thousands every year because warranty documents go missing and expiry dates pass unnoticed.",
    research:
      "We catalogued the invoice formats people actually keep and the notice window needed to act on a claim.",
    solution:
      "Upload an invoice, get structured warranty records, a clear dashboard and automated email alerts as expiry approaches.",
    features: [
      "Warranty storage",
      "Invoice upload",
      "Email reminders",
      "Expiry alerts",
      "Unified dashboard",
    ],
    stack: ["React", "Supabase"],
    challenges: ["Reliable scheduled email delivery", "Secure document storage per user"],
    results: ["Automated reminder pipeline", "All documents in one secure place"],
    future: ["OCR invoice parsing", "Mobile app", "Claim filing assistance"],
  },
  {
    slug: "smart-cloud-vault",
    name: "Smart Cloud Vault",
    tagline: "Secure and fast cloud storage solution",
    category: "Business Software",
    accent: "from-blue-600/80 to-cyan-500/80",
    demoUrl: "https://smart-cloud-vault.vercel.app",
    overview:
      "A secure cloud vault for storage, featuring instant uploads and sharing.",
    problem:
      "Traditional storage systems can be slow, clunky, and lack user control over public sharing links.",
    research:
      "Studied cloud storage patterns, transfer speeds, and encryption parameters.",
    solution:
      "A clean React-based vault offering secure access control, search indexing, and dashboard statistics.",
    features: ["File Uploads", "Search Indexing", "Secure Storage", "Sharing Links", "Analytics Dashboard"],
    stack: ["React", "Supabase", "Tailwind CSS", "Vercel"],
    challenges: ["Handling concurrent uploads", "Providing sub-second search indexing"],
    results: ["Fast load times", "Intuitive drag-and-drop storage structure", "Direct sharing hooks"],
    future: ["Folder structures", "Advanced group permissions", "Offline editing support"],
  },
  {
    slug: "smart-school",
    name: "Smart School Management System",
    tagline: "All-in-one platform for educational administration",
    category: "Business Software",
    accent: "from-purple-600/80 to-indigo-500/80",
    demoUrl: "https://smartschool-steel.vercel.app/login",
    overview:
      "Smart School coordinates students, classes, attendance records, homework, and fees in a single dashboard.",
    problem:
      "Educational institutions struggle to keep parents, teachers, and administrators connected without manual registers.",
    research:
      "Evaluated administrative workflows in multiple schools and colleges to build simple tables.",
    solution:
      "A comprehensive system tracking attendance databases, grade cards, schedules, and fee collections.",
    features: ["Student Portal", "Teacher Logins", "Attendance Tracking", "Fee Collections", "Report Cards"],
    stack: ["React", "Node.js", "Express", "MongoDB"],
    challenges: ["Complex multi-role access controls", "Realtime noticeboards across devices"],
    results: ["Streamlined school tasks", "Elimination of paper tracking", "Fast portal updates"],
    future: ["Online examinations", "Mobile notifications integration", "Bus telemetry support"],
  },
  {
    slug: "alphacut-ai",
    name: "AlphaCut AI",
    tagline: "AI-powered video editing and automation tools",
    category: "Business Software",
    accent: "from-red-500/80 to-pink-500/80",
    demoUrl: "https://alphacutai.vercel.app/",
    overview:
      "AlphaCut AI offers intelligence tools to edit, transcribe, and automate short-form content creation.",
    problem:
      "Manual video editing is tedious, slow, and expensive for content teams.",
    research:
      "Studied automated audio waveform analysis, auto-cropping ratios, and subtitle algorithms.",
    solution:
      "AI platform that automates cutting, subtitle generation, transcription, and social layout outputs.",
    features: ["Audio transcription", "Automated Subtitles", "Smart Cropping", "Waveform editor", "Multi-format exports"],
    stack: ["React", "Python", "FastAPI", "OpenAI API"],
    challenges: ["Video processing speed", "Accurate transcript formatting on overlapping speech"],
    results: ["Video generation time cut by 70%", "Accurate caption alignment", "Direct exports"],
    future: ["Voice translation", "Advanced stock asset search", "Dynamic transition templates"],
  },
  {
    slug: "classy-castle",
    name: "Classy Castle",
    tagline: "Premium business website",
    category: "Website",
    accent: "from-purple-500/80 to-blue-500/80",
    demoUrl: "https://classy-sooty.vercel.app/",
    overview:
      "A modern, fully responsive brand website with a rich gallery and inquiry funnel designed to convert visitors into leads.",
    problem: "The business had no credible online presence and relied entirely on word of mouth.",
    research: "We benchmarked category leaders and identified the trust signals buyers look for.",
    solution: "A clean, image-forward site with a fast gallery, clear positioning and inquiry form.",
    features: ["Responsive design", "Gallery", "Modern UI", "Inquiry form"],
    stack: ["React", "Modern CSS"],
    challenges: ["Large image galleries without hurting load time"],
    results: ["Fast mobile experience", "Direct inquiry channel"],
    future: ["Blog", "Multi-language"],
  },
  {
    slug: "kw11-news",
    name: "KW11 News",
    tagline: "Modern news publishing platform",
    category: "Website",
    accent: "from-emerald-500/80 to-cyan-500/80",
    overview:
      "A category-driven news platform with an admin panel for publishing and a responsive reading experience.",
    problem: "Regional publishers need a fast, simple way to publish and organise daily coverage.",
    research: "We reviewed reader behaviour on mobile-first news consumption.",
    solution: "A structured editorial layout with categories, latest feed and an admin publishing panel.",
    features: ["Categories", "Latest news feed", "Responsive layout", "Admin panel"],
    stack: ["React", "Supabase"],
    challenges: ["Content-heavy pages that still load instantly"],
    results: ["Simple publishing workflow", "Clean reading experience"],
    future: ["Push notifications", "Personalised feed"],
  },
];

export type Service = {
  slug: string;
  name: string;
  short: string;
  icon: string;
  stack: string[];
  benefits: string[];
  features: string[];
};

export const services: Service[] = [
  {
    slug: "web-development",
    name: "Website Development",
    short: "Fast, SEO-ready marketing sites and web platforms.",
    icon: "Globe",
    stack: ["React", "Next.js", "Tailwind", "Vercel"],
    benefits: ["Higher conversion", "Better search ranking", "Lower bounce rate"],
    features: ["Responsive design", "CMS integration", "Analytics", "Core Web Vitals tuning"],
  },
  {
    slug: "custom-software",
    name: "Custom Software",
    short: "Software shaped exactly around how your business runs.",
    icon: "Boxes",
    stack: ["React", "Node.js", "PostgreSQL", "Supabase"],
    benefits: ["Removes manual work", "Fits existing process", "Scales with growth"],
    features: ["Role based access", "Workflow automation", "Reporting", "Integrations"],
  },
  {
    slug: "mobile-apps",
    name: "Mobile App Development",
    short: "Cross-platform apps with native-quality feel.",
    icon: "Smartphone",
    stack: ["Flutter", "React Native", "Supabase"],
    benefits: ["One codebase", "Faster launch", "Lower maintenance"],
    features: ["Offline support", "Push notifications", "In-app payments", "Store release"],
  },
  {
    slug: "ai-solutions",
    name: "AI Solutions",
    short: "Prediction, automation and assistants that earn their keep.",
    icon: "Sparkles",
    stack: ["Python", "TensorFlow", "LLM APIs"],
    benefits: ["Faster decisions", "Automated triage", "New product surface"],
    features: ["Model training", "Prediction APIs", "AI assistants", "Document intelligence"],
  },
  {
    slug: "healthcare-software",
    name: "Healthcare Software",
    short: "Patient-facing and clinical tools built with care.",
    icon: "HeartPulse",
    stack: ["React", "Supabase", "Python ML"],
    benefits: ["Better patient outcomes", "Less admin load", "Data security"],
    features: ["Patient records", "Appointments", "Risk prediction", "Care content"],
  },
  {
    slug: "restaurant-software",
    name: "Restaurant Software",
    short: "POS, kitchen display, QR ordering and inventory.",
    icon: "UtensilsCrossed",
    stack: ["React", "Supabase", "Realtime"],
    benefits: ["Faster service", "Less waste", "Clear daily numbers"],
    features: ["POS", "KDS", "QR ordering", "Inventory"],
  },
  {
    slug: "erp-systems",
    name: "ERP Systems",
    short: "One system for operations, stock, finance and people.",
    icon: "Network",
    stack: ["React", "Node.js", "PostgreSQL"],
    benefits: ["Single source of truth", "Fewer errors", "Real-time reporting"],
    features: ["Inventory", "Procurement", "Finance", "HR modules"],
  },
  {
    slug: "crm-systems",
    name: "CRM Systems",
    short: "Pipelines, follow-ups and customer history in one place.",
    icon: "Users",
    stack: ["React", "Supabase", "Automation"],
    benefits: ["More closed deals", "Nothing slips", "Team visibility"],
    features: ["Lead pipeline", "Activity log", "Email automation", "Dashboards"],
  },
  {
    slug: "cloud-solutions",
    name: "Cloud Solutions",
    short: "Deploy, scale and observe with confidence.",
    icon: "Cloud",
    stack: ["AWS", "Google Cloud", "Docker"],
    benefits: ["High uptime", "Elastic cost", "Safe releases"],
    features: ["CI/CD", "Containerisation", "Monitoring", "Backups"],
  },
  {
    slug: "ui-ux-design",
    name: "UI/UX Design",
    short: "Interfaces that feel obvious and look premium.",
    icon: "PenTool",
    stack: ["Figma", "Design systems", "Motion"],
    benefits: ["Higher engagement", "Lower support load", "Stronger brand"],
    features: ["Research", "Wireframes", "Design system", "Prototypes"],
  },
  {
    slug: "maintenance-support",
    name: "Maintenance & Support",
    short: "Long-term care after launch, not a handover and goodbye.",
    icon: "LifeBuoy",
    stack: ["Monitoring", "Analytics", "SLA"],
    benefits: ["Stable software", "Fast fixes", "Continuous improvement"],
    features: ["Uptime monitoring", "Security patches", "Feature updates", "Priority support"],
  },
  {
    slug: "api-development",
    name: "API Development",
    short: "Clean, documented APIs your partners enjoy using.",
    icon: "Plug",
    stack: ["Node.js", "REST", "GraphQL", "Postgres"],
    benefits: ["Faster integrations", "Reusable platform", "Partner ready"],
    features: ["REST & GraphQL", "Auth & rate limits", "Docs", "Versioning"],
  },
];

export const technologies = [
  "React",
  "Next.js",
  "Flutter",
  "Node.js",
  "Supabase",
  "PostgreSQL",
  "Python",
  "TensorFlow",
  "Docker",
  "GitHub",
  "AWS",
  "Google Cloud",
];

export const processSteps = [
  { name: "Discover", detail: "Understand the business, users and constraints." },
  { name: "Plan", detail: "Scope, roadmap, architecture and estimates." },
  { name: "Design", detail: "Design system, flows and high-fidelity UI." },
  { name: "Develop", detail: "Iterative builds with weekly demos." },
  { name: "Test", detail: "Functional, performance and security testing." },
  { name: "Deploy", detail: "CI/CD release with monitoring in place." },
  { name: "Support", detail: "Long-term maintenance and improvements." },
];

export const faqs = [
  {
    q: "How much does development cost?",
    a: "It depends on scope. A marketing website typically starts small, while a platform like a POS or healthcare product is scoped in modules. We share a written estimate with a module-by-module breakdown before anything starts.",
  },
  {
    q: "How long does a project take?",
    a: "A website usually takes 2–4 weeks. Custom software and AI platforms run 6–16 weeks depending on modules, with a working demo every week.",
  },
  {
    q: "Can the software be customised later?",
    a: "Yes. We build modular architectures so new modules, roles and integrations can be added without rewriting the product.",
  },
  {
    q: "Do you provide maintenance?",
    a: "Yes. Every project includes a support window, and we offer ongoing monitoring, security patching and feature updates after that.",
  },
  {
    q: "Which technologies do you use?",
    a: "React, Next.js, Flutter, Node.js, Supabase, PostgreSQL, Python, TensorFlow, Docker, AWS and Google Cloud.",
  },
  {
    q: "Do you build AI applications?",
    a: "Yes — prediction models, document intelligence and AI assistants, as in NaariCare's PCOS and menopause prediction.",
  },
];

export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  content: string[];
  author: {
    name: string;
    role: string;
    avatar: string;
  };
  date: string;
  readTime: string;
};

export const blogPosts: BlogPost[] = [
  {
    slug: "building-scalable-saas-architecture-2026",
    title: "Building Scalable SaaS Architecture in 2026: A Complete Guide",
    excerpt: "Learn how to build a cloud-native SaaS platform using React, Node.js, Supabase, and Serverless architectures that scale to millions of users.",
    category: "Software Development",
    author: {
      name: "Pratik Sharma",
      role: "Lead React Architect",
      avatar: "PS"
    },
    date: "July 28, 2026",
    readTime: "6 min read",
    content: [
      "Building a software product is easy; building one that scales efficiently under massive load is the real challenge. As SaaS platforms transition towards hybrid rendering, client-first operations, and edge databases, selecting the right architectural primitives is crucial.",
      "First, let's look at the database layer. Utilizing row-level security (RLS) and real-time synchronization with Supabase or PostgreSQL lets us delegate complex connection polling away from the main servers. This reduces backend CPU load by up to 40% compared to traditional ORM architectures.",
      "Second, client-side rendering should be hybrid. By using frameworks like Next.js or TanStack Start, we get server-side rendering for optimal SEO and immediate initial load, paired with fast single-page app transitions for interactive user sessions.",
      "In this article, we break down step-by-step how VPTechSolutionService structured DukaanSathi and Warranty Reminder to handle peaks of 10,000 requests per minute with negligible latency, utilizing Dockerized microservices and automated CDN replication."
    ]
  },
  {
    slug: "demystifying-ai-integration-modern-apps",
    title: "Demystifying AI Integration: Machine Learning in Web Apps",
    excerpt: "A practical guide to integrating TensorFlow models and Python-based predictive algorithms in healthcare and business software platforms.",
    category: "AI",
    author: {
      name: "Anjali Gupta",
      role: "AI Engineer",
      avatar: "AG"
    },
    date: "June 15, 2026",
    readTime: "8 min read",
    content: [
      "Integrating AI into user-facing software is no longer just about using OpenAI API keys. Real competitive advantage comes from training or deploying custom machine learning models that process domain-specific data in real time.",
      "For instance, in NaariCare, we needed an off-the-grid, lightweight prediction engine to predict risks like PCOS and menopause based on complex symptoms. Sending private clinical data back and forth to generic LLM hosts was a privacy and cost concern.",
      "Instead, we trained specialized classification models using Python ML frameworks, compiled them, and exposed them via highly optimized containerized APIs. This approach provides rapid inferences under 120ms while complying fully with health data privacy guidelines.",
      "This post walks through the process of setting up lightweight TensorFlow models, serving them via FastAPI endpoints, and consuming them securely on client-side React codebases."
    ]
  },
  {
    slug: "restaurant-pos-offline-first-sync",
    title: "Offline-First Synchronization in Peak Restaurant Environments",
    excerpt: "How DukaanSathi handles real-time kitchen displays and order syncing over unstable, busy venue Wi-Fi networks.",
    category: "Restaurant Software",
    author: {
      name: "Rahul Verma",
      role: "Senior Full Stack Developer",
      avatar: "RV"
    },
    date: "May 20, 2026",
    readTime: "5 min read",
    content: [
      "Restaurant kitchens are high-stress environments where a single lost order means angry clients and lost revenue. In DukaanSathi, we quickly realized that standard internet connections are prone to intermittent dropouts during peak evening rushes.",
      "To solve this, we implemented an offline-first architecture. The Point of Sale (POS) runs a local state database inside the browser (IndexedDB). If the venue Wi-Fi drops, the waitstaff can still ring up orders, modify tables, and compute billing calculations.",
      "The moment the connection stabilizes, a background sync pipeline sends queued events to the central database, resolving conflicts gracefully using timestamp-based logs.",
      "This writeup goes into detail on conflict resolution strategy, optimistic UI updates, and how we optimized the kitchen display screen (KDS) for instant tactile feedback."
    ]
  },
  {
    slug: "designing-glassmorphism-ux-principles",
    title: "Premium Glassmorphism: UX Principles and CSS Best Practices",
    excerpt: "Discover the design theories behind Apple, Stripe, and Linear style websites, focusing on typography, whitespace, and backdrop-filters.",
    category: "Web Development",
    author: {
      name: "Siddharth Sen",
      role: "Creative Director",
      avatar: "SS"
    },
    date: "April 11, 2026",
    readTime: "4 min read",
    content: [
      "Modern web design is shifting away from flat structures back into subtle physical layers. Leading platforms like Stripe, Arc Browser, and Apple use glassmorphism to establish visual hierarchy, allowing background details to peek through softly and create a sense of depth.",
      "However, glassmorphism can quickly become sluggish and visually cluttered if not executed properly. The key is in combining high blur values, very subtle white borders (e.g. `rgba(255,255,255,0.08)`), and soft layered drop shadows.",
      "Additionally, text visibility must be maintained using correct contrasts and high-quality sans-serif typography like Sora and Manrope. Never rely solely on transparent white backdrops without proper fallback background colors.",
      "In this tutorial, we share the CSS snippets and layout practices that form the base design system of the VPTechSolutionService brand headquarters website."
    ]
  }
];

