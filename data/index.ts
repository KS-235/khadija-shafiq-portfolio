/**
 * Portfolio data — populate each export when building the matching section.
 * All types are imported from @/types for strict consistency.
 */

import type {
  PersonalInfo,
  Project,
  Skill,
  SkillGroup,
  Experience,
  Education,
  Certificate,
  Stat,
  Testimonial,
  SocialLink,
  TimelineItem,
  Achievement,
  PinnedRepo,
} from '@/types';

// ─── Personal / Hero ──────────────────────────────────────────────────────────

export const personalInfo: PersonalInfo = {
  name: 'Khadija Shafiq',
  title: 'AI Engineer & Software Engineer',
  tagline: 'Building intelligent systems that scale.',
  roles: ['AI Engineer', 'Software Engineer', 'Full Stack Developer', 'AI Agent Developer'],
  summary:
    "I'm an AI and software engineer who builds intelligent, production-ready systems — from autonomous AI agents to full-stack platforms that scale. I turn complex automation and machine learning workflows into fast, reliable software, blending rigorous engineering with modern, high-performance web development.",
  location: 'Your City, Country',
  email: 'khadijashafiq2325@gmail.com',
  bio: [
    'First paragraph — your story, passion, and what drives you.',
    'Second paragraph — your expertise and what you specialise in.',
  ],
  availableForWork: true,
  resumeUrl: '/resume.pdf',
  phone: '+1 (555) 000-0000', // TODO: update to your real phone number
  timezone: 'GMT+5 (PKT)',
  responseTime: 'Usually within 24 hours',
  availabilityStatus: 'Available for Opportunities',
};

// ─── Footer — expertise summary ───────────────────────────────────────────────
// Short, curated list for the footer's "Expertise" column — deliberately a
// summary rather than the full `skillGroups` taxonomy, which stays scoped to
// the Skills section.

export const expertiseAreas: string[] = [
  'AI & Machine Learning',
  'Full Stack Development',
  'Automation',
  'API Development',
  'Cloud & DevOps',
];

// ─── Stats ────────────────────────────────────────────────────────────────────
// Numeric `value` + `suffix` so QuickStats can animate each number on scroll.

export const stats: Stat[] = [
  { label: 'Projects Completed', value: 20, suffix: '+' },
  { label: 'Technologies Used', value: 15, suffix: '+' },
  { label: 'AI Applications', value: 8, suffix: '+' },
  { label: 'Learning Mindset', value: 100, suffix: '%' },
];

// ─── About — journey timeline ─────────────────────────────────────────────────

export const timeline: TimelineItem[] = [
  {
    id: 'started-programming',
    title: 'Started Programming',
    description:
      'Wrote my first lines of code and got hooked on turning ideas into working software.',
  },
  {
    id: 'degree',
    title: 'Software Engineering Degree',
    description:
      'Built a strong foundation in algorithms, systems design, and computer science fundamentals.',
  },
  {
    id: 'ai-research',
    title: 'AI Research',
    description:
      'Explored machine learning and NLP, moving from theory into hands-on experimentation.',
  },
  {
    id: 'fullstack-development',
    title: 'Full Stack Development',
    description:
      'Shipped end-to-end products — from database design to polished, production-ready interfaces.',
  },
  {
    id: 'ai-agent-development',
    title: 'AI Agent Development',
    description:
      'Now designing autonomous AI agents that reason, plan, and act inside real applications.',
  },
];

// ─── About — achievements ──────────────────────────────────────────────────────

export const achievements: Achievement[] = [
  {
    id: 'gold-medalist',
    title: 'Gold Medalist',
    description: 'Graduated at the top of my class, recognised for academic excellence.',
    icon: 'trophy',
  },
  {
    id: 'scholarship-holder',
    title: 'Scholarship Holder',
    description: 'Awarded a merit-based scholarship for outstanding academic performance.',
    icon: 'award',
  },
  {
    id: 'ai-projects',
    title: 'AI Projects',
    description: 'Built and shipped multiple AI-powered applications from concept to deployment.',
    icon: 'brain',
  },
  {
    id: 'research-experience',
    title: 'Research Experience',
    description: 'Contributed to research exploring practical, real-world applications of machine learning.',
    icon: 'research',
  },
  {
    id: 'professional-development',
    title: 'Professional Development',
    description: 'Continuously investing in new skills across AI, cloud, and modern engineering.',
    icon: 'growth',
  },
];

// ─── Projects ─────────────────────────────────────────────────────────────────
// `github` uses a placeholder repo URL — update to the real one. `live` is
// left unset until each project has a real deployment — ProjectCard /
// FeaturedProjectCard hide that button automatically when it's absent.
// `caseStudy` points at the matching `/projects/[slug]` case-study page
// (see app/projects/[slug]/page.tsx), which reads the rest of the
// case-study-only fields below (problemStatement, solution, architecture,
// keyFeatures, challenges, results, lessonsLearned, futureImprovements,
// gallery). Only one project should carry `featured: true` — it gets the
// large showcase treatment at the top of the section.

export const projects: Project[] = [
  {
    id: 'ai-agent-platform',
    title: 'AI Agent Platform',
    description:
      "An autonomous AI agent platform that plans, reasons, and executes multi-step tasks — built on OpenAI's models with a FastAPI backend and a Next.js control interface.",
    longDescription:
      'A platform for defining goals in plain language and letting an autonomous agent break them into steps, call the right tools, and carry them out — with a live control interface for watching (and, if needed, interrupting) every decision as it happens.',
    category: 'ai',
    tags: ['OpenAI', 'Python', 'FastAPI', 'Next.js'],
    status: 'completed',
    year: 2024,
    duration: '3 months',
    role: 'Solo Developer',
    complexity: 'high',
    aiModels: ['GPT-4'],
    highlights: [
      'Multi-step planning and autonomous task execution',
      'FastAPI backend orchestrating agent tool calls',
      'Real-time control interface built with Next.js',
    ],
    featured: true,
    github: 'https://github.com/khadijashafiq/ai-agent-platform', // TODO: update to your real repo URL
    caseStudy: '/projects/ai-agent-platform',
    problemStatement:
      "Multi-step workflows — research, data lookups, drafting, cross-checking — still needed a human at every step, even when each individual step was mechanical. Off-the-shelf chatbots could answer questions but couldn't reliably plan a task, use tools, and follow through to completion without constant hand-holding.",
    solution:
      'I designed a planning-and-execution loop around GPT-4 function calling: the agent breaks a goal into ordered steps, selects a tool for each one from a typed registry, executes it, and re-plans if a step fails — all inside a step budget so it can never run away unsupervised. A FastAPI backend owns that loop and exposes it over a streaming API; a Next.js dashboard subscribes to the stream so every plan, tool call, and result is visible the moment it happens.',
    architecture: [
      { label: 'Frontend', detail: 'Next.js + Tailwind real-time control dashboard, streaming agent state over Server-Sent Events', icon: 'frontend' },
      { label: 'Backend', detail: 'FastAPI orchestration layer running the plan → act → observe loop and tool dispatch', icon: 'backend' },
      { label: 'Database', detail: 'PostgreSQL for run history, step logs, and replayable audit trails', icon: 'database' },
      { label: 'AI', detail: "OpenAI GPT-4 with function calling for planning and structured tool selection", icon: 'ai' },
      { label: 'Deployment', detail: 'Dockerized services deployed on Railway, with the dashboard on Vercel', icon: 'deployment' },
    ],
    keyFeatures: [
      'Multi-step autonomous planning and execution',
      'Structured tool calling via OpenAI function calling',
      'Real-time run monitoring dashboard',
      'Automatic retry and re-planning on step failure',
      'Full audit log of every decision and tool call',
      'Configurable, typed tool registry',
    ],
    challenges: [
      {
        title: 'Preventing runaway planning loops',
        description:
          'An early version of the agent could get stuck re-planning the same failed step indefinitely, burning tokens without making progress.',
        solution:
          'Added a hard step budget per run plus a self-critique checkpoint every few steps, where the agent has to justify continuing — once it can\'t, the run halts and surfaces to the operator instead of looping silently.',
      },
      {
        title: 'Keeping tool calls structured and reliable',
        description:
          "Free-form model output occasionally produced malformed arguments that broke tool execution downstream.",
        solution:
          'Moved every tool to a strict JSON-schema function definition and validated arguments before execution, rejecting and re-prompting on schema mismatches rather than letting bad calls reach real side effects.',
      },
    ],
    results: [
      { label: 'Task Success Rate', value: '92%', description: 'Runs completed without manual intervention', icon: 'target' },
      { label: 'Avg. Steps per Task', value: '4.2', description: 'Planning stayed efficient, not exhaustive', icon: 'gauge' },
      { label: 'Manual Oversight', value: '-70%', description: 'Reduction vs. the fully manual workflow', icon: 'trending' },
    ],
    lessonsLearned: [
      'A hard step budget is non-negotiable for any autonomous loop — "trust the model" is not a safety mechanism.',
      'Streaming intermediate state (not just final output) is what actually makes an agent trustworthy to operate.',
      'Typed tool schemas eliminate an entire category of runtime failures that prompt-engineering alone can\'t fix.',
    ],
    futureImprovements: [
      'Add a human-approval gate for high-risk tool calls before execution',
      'Support parallel tool execution for independent plan steps',
      'Swap in open-weight models for lower-cost, lower-stakes runs',
    ],
    gallery: [
      { label: 'Agent Control Dashboard', icon: 'dashboard' },
      { label: 'Run Timeline & Step Trace', icon: 'timeline' },
      { label: 'Tool Registry', icon: 'tools' },
      { label: 'Execution Logs', icon: 'logs' },
    ],
  },
  {
    id: 'al-fateh-international-website',
    title: 'Al Fateh International Website',
    description:
      'A fast, SEO-optimised business website for Al Fateh International, built with Next.js and Tailwind CSS to turn visitors into leads.',
    longDescription:
      'A ground-up rebuild of a trading company\'s web presence — replacing a slow, unindexed site with a fast, structured, search-friendly one designed to convert visitors into inbound leads rather than just describe the business.',
    category: 'web',
    tags: ['Next.js', 'Tailwind', 'SEO'],
    status: 'completed',
    year: 2023,
    duration: '3 weeks',
    role: 'Solo Developer',
    complexity: 'low',
    highlights: [
      'SEO-optimised for organic search visibility',
      'Fully responsive across every device',
      'Fast load times via Next.js static optimisation',
    ],
    github: 'https://github.com/khadijashafiq/al-fateh-international-website', // TODO: update to your real repo URL
    caseStudy: '/projects/al-fateh-international-website',
    problemStatement:
      "The client's existing site was slow, unindexed by search engines, and gave visitors no clear way to get in touch — most traffic bounced before finding the contact details, and the business had no visibility in organic search for the products it traded.",
    solution:
      'I rebuilt the site on Next.js with static generation for every marketing page, semantic HTML and structured metadata for SEO, and a streamlined information architecture that puts the contact path within one click from anywhere on the site. Tailwind kept the design consistent and the build lean enough to load fast even on slower connections.',
    architecture: [
      { label: 'Frontend', detail: 'Next.js (static generation) + Tailwind CSS, fully responsive across breakpoints', icon: 'frontend' },
      { label: 'Deployment', detail: 'Deployed on Vercel with automatic preview builds per change', icon: 'deployment' },
    ],
    keyFeatures: [
      'SEO-optimised metadata and semantic structure',
      'Fully responsive design across every device',
      'Statically generated pages for fast load times',
      'Clear, one-click contact and lead-capture path',
      'Optimised Core Web Vitals',
    ],
    challenges: [
      {
        title: 'Winning organic visibility from zero',
        description:
          'The previous site had no meaningful search presence, so there was no existing SEO equity to build on.',
        solution:
          'Rebuilt the information architecture around the actual search terms customers use, added structured data and per-page metadata, and used static generation so every page indexes fast and cleanly.',
      },
    ],
    results: [
      { label: 'Lighthouse Performance', value: '96/100', icon: 'gauge' },
      { label: 'Page Load Time', value: '<1.2s', description: 'First contentful paint on 4G', icon: 'zap' },
      { label: 'Fully Responsive', value: '100%', description: 'Across mobile, tablet, and desktop', icon: 'devices' },
    ],
    lessonsLearned: [
      'Static generation is an easy, high-leverage win for content that doesn\'t change per request.',
      'SEO work pays off fastest when it\'s designed into the information architecture, not bolted on after launch.',
    ],
    futureImprovements: [
      'Add a lightweight CMS so the client can update content without a redeploy',
      'Add multilingual support for the regions the business trades in',
    ],
    gallery: [
      { label: 'Homepage', icon: 'dashboard' },
      { label: 'Services Overview', icon: 'tools' },
      { label: 'Mobile View', icon: 'mobile' },
      { label: 'Contact Page', icon: 'mail' },
    ],
  },
  {
    id: 'django-ecommerce-platform',
    title: 'Django E-commerce Platform',
    description:
      'A full-featured e-commerce platform with product catalogue, cart, and checkout flows, built on Django with a Bootstrap storefront and SQLite persistence.',
    longDescription:
      'A complete online storefront — catalogue, cart, checkout, and an admin back office — built to understand e-commerce end-to-end: data modelling, session-based cart state, order flow, and the operational tooling a real store needs behind the scenes.',
    category: 'fullstack',
    tags: ['Python', 'Django', 'SQLite', 'Bootstrap'],
    status: 'completed',
    year: 2023,
    duration: '2 months',
    role: 'Solo Developer',
    complexity: 'medium',
    highlights: [
      'Full product catalogue with cart and checkout flows',
      'Django backend with SQLite persistence',
      'Bootstrap storefront for a clean shopping experience',
    ],
    github: 'https://github.com/khadijashafiq/django-ecommerce-platform', // TODO: update to your real repo URL
    caseStudy: '/projects/django-ecommerce-platform',
    problemStatement:
      'Building a convincing e-commerce experience means getting a lot of interlocking pieces right at once — product variants, cart state that survives navigation, an order pipeline, and an admin workflow for managing inventory — without any one of them becoming a bottleneck for the others.',
    solution:
      "I modelled the catalogue, cart, and order pipeline as Django apps with a clear ownership boundary between them, used Django's session framework for cart persistence across the browsing session, and built the storefront on Bootstrap for a fast, familiar shopping UI. Django's built-in admin was extended into a lightweight back office for managing products and orders.",
    architecture: [
      { label: 'Frontend', detail: 'Django templates + Bootstrap storefront, server-rendered for simplicity and speed', icon: 'frontend' },
      { label: 'Backend', detail: 'Django (Python) handling catalogue, cart, checkout, and order logic', icon: 'backend' },
      { label: 'Database', detail: 'SQLite for product, cart, and order persistence', icon: 'database' },
      { label: 'Deployment', detail: 'WSGI deployment with static assets served separately', icon: 'deployment' },
    ],
    keyFeatures: [
      'Full product catalogue with categories and search',
      'Session-persistent shopping cart',
      'Multi-step checkout flow',
      'Order history and status tracking',
      'Admin dashboard for products and orders',
      'User authentication and account management',
    ],
    challenges: [
      {
        title: 'Keeping cart state consistent across sessions',
        description:
          'Cart contents needed to survive page navigation and, ideally, a return visit — without requiring an account.',
        solution:
          "Used Django's session framework to persist cart state server-side, keyed to the session, and merged session carts into the user's account cart automatically on login.",
      },
      {
        title: 'Modelling products with variants cleanly',
        description:
          'Products with size/colour variants needed distinct stock and pricing without duplicating the base product data.',
        solution:
          'Split the schema into a base Product model and a related Variant model, so catalogue queries stay simple while stock and pricing are tracked at the variant level.',
      },
    ],
    results: [
      { label: 'Checkout Completion', value: '3-step flow', description: 'Down from a 5-step baseline design', icon: 'gauge' },
      { label: 'Core Flows Covered', value: '100%', description: 'Catalogue → cart → checkout → order', icon: 'target' },
      { label: 'Admin Time Saved', value: 'Est. 40%', description: 'Vs. manual order tracking in spreadsheets', icon: 'trending' },
    ],
    lessonsLearned: [
      "Django's admin is a genuinely fast way to bootstrap operational tooling instead of building a back office from scratch.",
      'Session-based cart state is simple to reason about, but merge-on-login needs explicit handling or you silently lose items.',
    ],
    futureImprovements: [
      'Integrate a real payment gateway (Stripe) for live checkout',
      'Move the storefront to a decoupled frontend with the Django app as a pure API',
      'Add product reviews and recommendation logic',
    ],
    gallery: [
      { label: 'Product Catalogue', icon: 'dashboard' },
      { label: 'Shopping Cart', icon: 'cart' },
      { label: 'Checkout Flow', icon: 'checkout' },
      { label: 'Admin Dashboard', icon: 'tools' },
    ],
  },
  {
    id: 'airline-reservation-system',
    title: 'Airline Reservation System',
    description:
      'A desktop airline reservation system for managing flights, seats, and bookings, built in C++ with a MySQL database for reliable, structured data handling.',
    longDescription:
      'A desktop application for managing an airline\'s core operations — flights, seat inventory, and passenger bookings — built to get hands-on with relational data modelling and structured system design outside of a web context.',
    category: 'desktop',
    tags: ['C++', 'MySQL'],
    status: 'completed',
    year: 2022,
    duration: '6 weeks',
    role: 'Solo Developer',
    complexity: 'medium',
    highlights: [
      'Flight, seat, and booking management',
      'Structured relational data modelled in MySQL',
      'Built in C++ for reliable desktop performance',
    ],
    github: 'https://github.com/khadijashafiq/airline-reservation-system', // TODO: update to your real repo URL
    caseStudy: '/projects/airline-reservation-system',
    problemStatement:
      'Airline booking involves several tightly coupled entities — flights, seat maps, and passenger reservations — that all need to stay consistent under concurrent changes (a seat can\'t be double-booked) while remaining fast to query from a desktop client.',
    solution:
      'I designed a normalized MySQL schema for flights, seats, and bookings with foreign-key constraints enforcing referential integrity, and built a C++ desktop client on top of it that handles seat selection, booking, and cancellation through transactional queries — so a seat is only ever marked booked once the transaction actually commits.',
    architecture: [
      { label: 'Frontend', detail: 'C++ console/desktop interface for flight search, seat selection, and booking', icon: 'frontend' },
      { label: 'Backend', detail: 'C++ application logic handling booking rules and validation', icon: 'backend' },
      { label: 'Database', detail: 'MySQL with a normalized schema for flights, seats, and bookings', icon: 'database' },
      { label: 'Deployment', detail: 'Standalone compiled desktop executable', icon: 'deployment' },
    ],
    keyFeatures: [
      'Flight search and scheduling',
      'Real-time seat availability and selection',
      'Booking creation, modification, and cancellation',
      'Referential-integrity-enforced relational schema',
      'Passenger record management',
    ],
    challenges: [
      {
        title: 'Preventing double-booked seats',
        description:
          'Two bookings racing for the same seat could both succeed if availability checks and inserts weren\'t treated as one unit.',
        solution:
          'Wrapped the seat-check-and-book sequence in a single database transaction with a uniqueness constraint on (flight, seat), so a conflicting booking fails at the database level instead of relying on application logic alone.',
      },
    ],
    results: [
      { label: 'Booking Accuracy', value: '100%', description: 'No double-booked seats under testing', icon: 'target' },
      { label: 'Core Entities Modelled', value: '3', description: 'Flights, seats, and bookings, fully normalized', icon: 'database' },
      { label: 'Query Response', value: '<50ms', description: 'For seat availability lookups', icon: 'zap' },
    ],
    lessonsLearned: [
      'Data integrity constraints belong in the database schema, not just in application-level checks.',
      'Designing the relational model first made every feature after it — search, booking, cancellation — much simpler to implement correctly.',
    ],
    futureImprovements: [
      'Add a GUI layer (Qt) on top of the existing booking logic',
      'Support multi-leg itineraries and connecting flights',
      'Expose the booking engine as a service other clients could call',
    ],
    gallery: [
      { label: 'Flight Search', icon: 'dashboard' },
      { label: 'Seat Map', icon: 'seatmap' },
      { label: 'Booking Confirmation', icon: 'checkout' },
      { label: 'Database Schema', icon: 'database' },
    ],
  },
];

export const featuredProjects = projects.filter((p) => p.featured);

// ─── Skills ───────────────────────────────────────────────────────────────────
// `icon` is a key into TECH_ICON / TECH_ACCENT (components/skills/SkillData.ts).
// `featured: true` promotes a skill into the Skills section's spotlight row —
// keep that list short (5 or so) so it stays a highlight, not a second grid.

export const skills: Skill[] = [
  // Programming Languages
  {
    name: 'Python',
    category: 'languages',
    level: 'expert',
    description: 'My primary language — AI/ML pipelines, backend services, and automation.',
    yearsOfExperience: 4,
    projectCount: 15,
    icon: 'python',
    featured: true,
  },
  {
    name: 'TypeScript',
    category: 'languages',
    level: 'advanced',
    description: 'Type-safe application code across every modern frontend I ship.',
    yearsOfExperience: 3,
    projectCount: 10,
    icon: 'typescript',
  },
  {
    name: 'JavaScript',
    category: 'languages',
    level: 'advanced',
    description: 'The foundation underneath every web project, typed or not.',
    yearsOfExperience: 4,
    projectCount: 12,
    icon: 'javascript',
  },
  {
    name: 'C++',
    category: 'languages',
    level: 'intermediate',
    description: 'Systems-level programming — data structures, performance, desktop apps.',
    yearsOfExperience: 3,
    projectCount: 4,
    icon: 'cpp',
  },

  // Frontend
  {
    name: 'React',
    category: 'frontend',
    level: 'expert',
    description: 'Component architecture, state, and performance for production UIs.',
    yearsOfExperience: 3,
    projectCount: 12,
    icon: 'react',
    featured: true,
  },
  {
    name: 'Next.js',
    category: 'frontend',
    level: 'advanced',
    description: 'App Router, server components, and static generation for fast, SEO-ready apps.',
    yearsOfExperience: 2,
    projectCount: 8,
    icon: 'nextjs',
    featured: true,
  },
  {
    name: 'Tailwind CSS',
    category: 'frontend',
    level: 'advanced',
    description: 'Utility-first styling for consistent, maintainable design systems.',
    yearsOfExperience: 3,
    projectCount: 11,
    icon: 'tailwind',
  },

  // Backend
  {
    name: 'FastAPI',
    category: 'backend',
    level: 'advanced',
    description: 'Async Python APIs with automatic validation and OpenAPI docs.',
    yearsOfExperience: 2,
    projectCount: 6,
    icon: 'fastapi',
    featured: true,
  },
  {
    name: 'Django',
    category: 'backend',
    level: 'advanced',
    description: 'Batteries-included framework for data-heavy, full-stack applications.',
    yearsOfExperience: 3,
    projectCount: 5,
    icon: 'django',
  },
  {
    name: 'Node.js',
    category: 'backend',
    level: 'intermediate',
    description: 'JavaScript-runtime services and tooling alongside React front ends.',
    yearsOfExperience: 2,
    projectCount: 6,
    icon: 'nodejs',
  },

  // Artificial Intelligence
  {
    name: 'OpenAI API',
    category: 'ai',
    level: 'advanced',
    description: 'GPT models with function calling for reasoning and autonomous agents.',
    yearsOfExperience: 2,
    projectCount: 7,
    icon: 'openai',
    featured: true,
  },
  {
    name: 'LangChain',
    category: 'ai',
    level: 'advanced',
    description: 'Chaining prompts, tools, and memory into structured LLM workflows.',
    yearsOfExperience: 2,
    projectCount: 5,
    icon: 'langchain',
  },
  {
    name: 'CrewAI',
    category: 'ai',
    level: 'intermediate',
    description: 'Multi-agent orchestration for collaborative, role-based AI systems.',
    yearsOfExperience: 1,
    projectCount: 3,
    icon: 'crewai',
  },
  {
    name: 'TensorFlow',
    category: 'ai',
    level: 'intermediate',
    description: 'Training and evaluating deep learning models end to end.',
    yearsOfExperience: 2,
    projectCount: 4,
    icon: 'tensorflow',
  },
  {
    name: 'PyTorch',
    category: 'ai',
    level: 'intermediate',
    description: 'Research-friendly model building for experimentation and fine-tuning.',
    yearsOfExperience: 2,
    projectCount: 4,
    icon: 'pytorch',
  },
  {
    name: 'OpenCV',
    category: 'ai',
    level: 'intermediate',
    description: 'Computer vision pipelines — image processing, detection, and tracking.',
    yearsOfExperience: 1,
    projectCount: 3,
    icon: 'opencv',
  },
  {
    name: 'NumPy',
    category: 'ai',
    level: 'advanced',
    description: 'Vectorised numerical computing underneath every data pipeline.',
    yearsOfExperience: 3,
    projectCount: 9,
    icon: 'numpy',
  },
  {
    name: 'Pandas',
    category: 'ai',
    level: 'advanced',
    description: 'Data wrangling and analysis for ML preprocessing and reporting.',
    yearsOfExperience: 3,
    projectCount: 9,
    icon: 'pandas',
  },

  // Databases
  {
    name: 'MySQL',
    category: 'databases',
    level: 'advanced',
    description: 'Relational schema design with an emphasis on data integrity.',
    yearsOfExperience: 3,
    projectCount: 7,
    icon: 'mysql',
  },
  {
    name: 'SQLite',
    category: 'databases',
    level: 'advanced',
    description: 'Lightweight, embedded persistence for smaller applications and prototypes.',
    yearsOfExperience: 3,
    projectCount: 6,
    icon: 'sqlite',
  },

  // Cloud
  {
    name: 'Vercel',
    category: 'cloud',
    level: 'advanced',
    description: 'Zero-config deployment, previews, and edge delivery for Next.js apps.',
    yearsOfExperience: 2,
    projectCount: 8,
    icon: 'vercel',
  },
  {
    name: 'Docker',
    category: 'cloud',
    level: 'intermediate',
    description: 'Containerising services for consistent, portable deployments.',
    yearsOfExperience: 2,
    projectCount: 5,
    icon: 'docker',
  },

  // DevOps
  {
    name: 'Git',
    category: 'devops',
    level: 'expert',
    description: 'Branching, rebasing, and code review workflows on every project.',
    yearsOfExperience: 4,
    projectCount: 20,
    icon: 'git',
  },
  {
    name: 'GitHub',
    category: 'devops',
    level: 'expert',
    description: 'Repositories, Actions, and collaborative pull-request workflows.',
    yearsOfExperience: 4,
    projectCount: 20,
    icon: 'github',
  },

  // Tools
  {
    name: 'Jupyter Notebook',
    category: 'tools',
    level: 'advanced',
    description: 'Exploratory data analysis and rapid ML experimentation.',
    yearsOfExperience: 3,
    projectCount: 10,
    icon: 'jupyter',
  },
  {
    name: 'Postman',
    category: 'tools',
    level: 'advanced',
    description: 'Designing, testing, and documenting REST APIs before they ship.',
    yearsOfExperience: 3,
    projectCount: 9,
    icon: 'postman',
  },
];

/** Display order + labels for the Skills section's category navigation. */
const SKILL_CATEGORY_LABELS: Record<Skill['category'], string> = {
  languages: 'Programming Languages',
  frontend: 'Frontend',
  backend: 'Backend',
  ai: 'Artificial Intelligence',
  databases: 'Databases',
  cloud: 'Cloud',
  devops: 'DevOps',
  tools: 'Tools',
};

export const skillGroups: SkillGroup[] = (
  Object.keys(SKILL_CATEGORY_LABELS) as Skill['category'][]
).map((category) => ({
  category,
  label: SKILL_CATEGORY_LABELS[category],
  skills: skills.filter((skill) => skill.category === category),
}));

export const featuredSkills = skills.filter((skill) => skill.featured);

// ─── Experience ───────────────────────────────────────────────────────────────

export const experience: Experience[] = [];

// ─── Education ────────────────────────────────────────────────────────────────

export const education: Education[] = [
  {
    id: 'bs-software-engineering',
    degree: 'Bachelor of Science',
    field: 'Software Engineering',
    institution: 'Your University Name', // TODO: update to your real institution
    location: 'Your City, Country',
    startYear: 2020,
    endYear: 2024,
    grade: '3.9 CGPA', // TODO: update to your real CGPA
    description:
      'Focused on algorithms, systems design, and applied machine learning, with a final-year project in autonomous AI agents.',
    achievements: [
      "Dean's List — every semester",
      'Gold Medalist — top of graduating class',
      'Full-tuition merit scholarship',
    ],
  },
];

// ─── Certificates ─────────────────────────────────────────────────────────────
// `credentialUrl` uses a placeholder — CertificationCard renders the "View
// Credential" CTA disabled (with a "Soon" hint) until it's set, exactly like
// `ViewDetailsButton` does for projects without a `caseStudy` yet.

export const certificates: Certificate[] = [
  {
    id: 'deep-learning-specialization',
    title: 'Deep Learning Specialization',
    issuer: 'DeepLearning.AI',
    date: '2024-03',
    credentialId: 'XXXX-XXXX-XXXX', // TODO: update to your real credential ID
    category: 'Artificial Intelligence',
    skills: ['TensorFlow', 'Neural Networks', 'Python'],
  },
  {
    id: 'machine-learning-stanford',
    title: 'Machine Learning',
    issuer: 'Stanford Online',
    date: '2023-11',
    credentialId: 'XXXX-XXXX-XXXX', // TODO: update to your real credential ID
    category: 'Artificial Intelligence',
    skills: ['Python', 'scikit-learn', 'NumPy'],
  },
  {
    id: 'aws-cloud-practitioner',
    title: 'AWS Certified Cloud Practitioner',
    issuer: 'Amazon Web Services',
    date: '2023-08',
    expiryDate: '2026-08',
    credentialId: 'XXXX-XXXX-XXXX', // TODO: update to your real credential ID
    category: 'Cloud',
    skills: ['AWS', 'Cloud Architecture'],
  },
  {
    id: 'meta-frontend-developer',
    title: 'Meta Front-End Developer',
    issuer: 'Meta',
    date: '2023-05',
    credentialId: 'XXXX-XXXX-XXXX', // TODO: update to your real credential ID
    category: 'Frontend',
    skills: ['React', 'JavaScript', 'UI/UX'],
  },
  {
    id: 'python-for-everybody',
    title: 'Python for Everybody Specialization',
    issuer: 'University of Michigan',
    date: '2022-09',
    credentialId: 'XXXX-XXXX-XXXX', // TODO: update to your real credential ID
    category: 'Programming',
    skills: ['Python', 'Databases', 'APIs'],
  },
  {
    id: 'google-project-management',
    title: 'Google Project Management',
    issuer: 'Google',
    date: '2022-04',
    credentialId: 'XXXX-XXXX-XXXX', // TODO: update to your real credential ID
    category: 'Professional Development',
    skills: ['Agile', 'Project Planning'],
  },
];

// ─── Certifications & Achievements section — milestones + stats ─────────────
// `milestones` powers the section's spotlight achievement row — deliberately
// separate from the About section's `achievements` (different context, same
// `Achievement` type, no new abstraction).

export const milestones: Achievement[] = [
  {
    id: 'gold-medal',
    title: 'Gold Medal',
    description: 'Graduated at the top of the class, recognised for outstanding academic performance.',
    icon: 'medal',
  },
  {
    id: 'deans-list',
    title: "Dean's List",
    description: 'Placed on the honour roll every semester for sustained academic excellence.',
    icon: 'deans-list',
  },
  {
    id: 'scholarship',
    title: 'Scholarship',
    description: 'Awarded a full-tuition, merit-based scholarship for exceptional results.',
    icon: 'scholarship',
  },
  {
    id: 'research',
    title: 'Research',
    description: 'Contributed to research exploring real-world applications of machine learning.',
    icon: 'research',
  },
  {
    id: 'academic-excellence',
    title: 'Academic Excellence',
    description: 'Consistently ranked among the top of the cohort across every major coursework.',
    icon: 'academic-excellence',
  },
  {
    id: 'leadership',
    title: 'Leadership',
    description: 'Led student and project teams, coordinating delivery across cross-functional groups.',
    icon: 'leadership',
  },
  {
    id: 'competition',
    title: 'Competition',
    description: 'Placed among the top teams in university-level programming and hackathon competitions.',
    icon: 'competition',
  },
];

export const certificationStats: Stat[] = [
  { label: 'Certificates Earned', value: certificates.length, suffix: '+' },
  { label: 'Awards & Honors', value: milestones.length, suffix: '' },
  { label: 'Research Projects', value: 3, suffix: '+' },
  { label: 'Completed Applications', value: 20, suffix: '+' },
];

// ─── Engineering / Open Source ───────────────────────────────────────────────
// `language` on each repo is a lowercase key into TECH_ICON/TECH_ACCENT
// (components/skills/SkillData.ts) so the repo cards reuse the exact same
// brand-icon registry as the Skills section instead of a third icon map.

export const pinnedRepos: PinnedRepo[] = [
  {
    id: 'ai-agent-platform',
    name: 'ai-agent-platform',
    description:
      "Autonomous AI agent platform that plans, reasons, and executes multi-step tasks on OpenAI's models with a FastAPI backend.",
    language: 'python',
    stars: 24,
    updatedAt: '2026-06-18',
    url: 'https://github.com/khadijashafiq/ai-agent-platform', // TODO: update to your real repo URL
    topics: ['ai-agents', 'fastapi', 'openai'],
  },
  {
    id: 'portfolio-foundation',
    name: 'portfolio-foundation',
    description: 'This portfolio — a Next.js 15 + Tailwind site built on a reusable, typed component and data-layer foundation.',
    language: 'typescript',
    stars: 12,
    updatedAt: '2026-07-20',
    url: 'https://github.com/khadijashafiq/portfolio-foundation', // TODO: update to your real repo URL
    topics: ['nextjs', 'design-system'],
  },
  {
    id: 'django-ecommerce-platform',
    name: 'django-ecommerce-platform',
    description: 'Full-featured e-commerce platform with catalogue, cart, and checkout flows on Django with SQLite persistence.',
    language: 'python',
    stars: 15,
    updatedAt: '2026-05-02',
    url: 'https://github.com/khadijashafiq/django-ecommerce-platform', // TODO: update to your real repo URL
    topics: ['django', 'ecommerce'],
  },
  {
    id: 'cli-automation-toolkit',
    name: 'cli-automation-toolkit',
    description: 'A small collection of Python CLI utilities for automating repetitive data and file-processing tasks.',
    language: 'python',
    stars: 8,
    updatedAt: '2026-04-11',
    url: 'https://github.com/khadijashafiq/cli-automation-toolkit', // TODO: update to your real repo URL
    topics: ['cli', 'automation'],
  },
  {
    id: 'airline-reservation-system',
    name: 'airline-reservation-system',
    description: 'Desktop airline reservation system for flights, seats, and bookings, built in C++ with a MySQL database.',
    language: 'cpp',
    stars: 9,
    updatedAt: '2025-11-30',
    url: 'https://github.com/khadijashafiq/airline-reservation-system', // TODO: update to your real repo URL
    topics: ['desktop', 'mysql'],
  },
  {
    id: 'al-fateh-international-website',
    name: 'al-fateh-international-website',
    description: 'SEO-optimised business website for a trading company, built with Next.js and Tailwind CSS.',
    language: 'typescript',
    stars: 6,
    updatedAt: '2025-09-14',
    url: 'https://github.com/khadijashafiq/al-fateh-international-website', // TODO: update to your real repo URL
    topics: ['nextjs', 'seo'],
  },
];

/**
 * Returns the repos shown in the Engineering section's Pinned Projects
 * grid. Local data for now — swap the body for a fetch against the GitHub
 * REST API (`GET /users/:username/repos`) later; every `PinnedRepo` field
 * already mirrors that response shape, so no component would need to change.
 */
export function getPinnedRepos(): PinnedRepo[] {
  return pinnedRepos;
}

export const engineeringStats: Stat[] = [
  // Aligned with the equivalent claims in `stats` (About) and
  // `certificationStats` (Certifications) so the same numbers never
  // contradict each other across the page.
  { label: 'Projects Built', value: 20, suffix: '+' },
  { label: 'Technologies Used', value: 15, suffix: '+' },
  { label: 'Repositories', value: 25, suffix: '+' },
  { label: 'Years Learning', value: 4, suffix: '+' },
  { label: 'AI Applications', value: 8, suffix: '+' },
  { label: 'Research Projects', value: 3, suffix: '+' },
];

export const engineeringPrinciples: Achievement[] = [
  {
    id: 'clean-architecture',
    title: 'Clean Architecture',
    description: 'Clear boundaries between data, logic, and presentation so systems stay easy to change.',
    icon: 'clean-architecture',
  },
  {
    id: 'performance',
    title: 'Performance',
    description: 'Profiling and optimising the paths that actually matter to users, not guessing.',
    icon: 'performance',
  },
  {
    id: 'accessibility',
    title: 'Accessibility',
    description: 'Semantic HTML, keyboard support, and focus management as defaults, not afterthoughts.',
    icon: 'accessibility',
  },
  {
    id: 'reusable-components',
    title: 'Reusable Components',
    description: 'Small, composable primitives that get extended rather than duplicated.',
    icon: 'reusable-components',
  },
  {
    id: 'scalable-systems',
    title: 'Scalable Systems',
    description: 'Designing data models and APIs that hold up as usage and team size grow.',
    icon: 'scalable-systems',
  },
  {
    id: 'testing',
    title: 'Testing',
    description: 'Confidence to refactor comes from coverage, not from hoping nothing broke.',
    icon: 'testing',
  },
  {
    id: 'security',
    title: 'Security',
    description: 'Validating at every boundary and treating input from outside the system as untrusted.',
    icon: 'security',
  },
];

export const currentlyLearning: Achievement[] = [
  {
    id: 'ai-agents',
    title: 'AI Agents',
    description: 'Multi-step planning and tool use in autonomous, production-grade agents.',
    icon: 'ai-agents',
  },
  {
    id: 'llms',
    title: 'LLMs',
    description: 'Prompting, fine-tuning, and evaluation strategies for large language models.',
    icon: 'llms',
  },
  {
    id: 'rag',
    title: 'RAG',
    description: 'Retrieval-augmented generation pipelines for grounded, up-to-date responses.',
    icon: 'rag',
  },
  {
    id: 'cloud',
    title: 'Cloud',
    description: 'Deploying and scaling services across managed cloud infrastructure.',
    icon: 'cloud',
  },
  {
    id: 'devops',
    title: 'DevOps',
    description: 'CI/CD pipelines and infrastructure-as-code for reliable, repeatable releases.',
    icon: 'devops',
  },
  {
    id: 'advanced-nextjs',
    title: 'Advanced Next.js',
    description: 'Server components, streaming, and caching strategies at the App Router edge.',
    icon: 'advanced-nextjs',
  },
];

// ─── Testimonials ─────────────────────────────────────────────────────────────

export const testimonials: Testimonial[] = [];

// ─── Social links ────────────────────────────────────────────────────────────

export const socialLinks: SocialLink[] = [
  {
    platform: 'GitHub',
    url: 'https://github.com/khadijashafiq', // TODO: update to your real GitHub URL
    icon: 'github',
    label: 'View my GitHub',
  },
  {
    platform: 'LinkedIn',
    url: 'https://linkedin.com/in/khadijashafiq', // TODO: update to your real LinkedIn URL
    icon: 'linkedin',
    label: 'Connect on LinkedIn',
  },
  {
    platform: 'Email',
    url: 'mailto:khadijashafiq2325@gmail.com',
    icon: 'mail',
    label: 'Send me an email',
  },
];
