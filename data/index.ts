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
  title: 'Full-Stack AI Developer & Software Engineer',
  tagline: 'Building intelligent systems with research-grade rigor.',
  roles: ['Full-Stack AI Developer', 'Software Engineer', 'ML Researcher', 'Full Stack Developer'],
  summary:
    "I'm a software engineer and independent researcher combining technical breadth with rigorous analytical practice. My final-year research required the systematic design and evaluation of a novel deep learning architecture — benchmarked against 11 established models across three international datasets — and across five years of engineering study I've developed fluency in AI, machine learning, mobile development, database engineering, and web systems.",
  location: 'Sabadell, Barcelona, Spain',
  email: 'khadijashafiq2325@gmail.com',
  bio: [
    "I'm a Software Engineering graduate (UMT, Pakistan) and independent researcher now based in Barcelona, Spain. My final-year project — an EfficientNetB5-based crowd density estimation architecture — required designing a novel ensemble model, benchmarking it against 11 state-of-the-art methods across three international datasets, and writing the full methodology and results at IEEE publication standard.",
    "Since then I've built full-stack platforms end to end — from a multilingual corporate site serving four language markets to a bilingual SaaS product with payments and multi-tenant data isolation — alongside native Android apps, relational database design, and a RAG-based AI agent backend. I work comfortably across Python, TypeScript, and the AI/ML stack, and I'm trilingual (Urdu, English, Spanish), which lets me work directly with clients across those language communities.",
  ],
  availableForWork: true,
  resumeUrl: '/resume.pdf',
  timezone: 'GMT+1 (CET)',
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
  { label: 'Projects Completed', value: 8, suffix: '' },
  { label: 'Technologies Used', value: 38, suffix: '' },
  { label: 'AI & Research Projects', value: 3, suffix: '' },
  { label: 'Years of Engineering Study', value: 5, suffix: '' },
];

// ─── About — journey timeline ─────────────────────────────────────────────────

export const timeline: TimelineItem[] = [
  {
    id: 'software-engineering-degree',
    title: 'Software Engineering Degree',
    period: '2021 — 2025',
    description:
      'Built a foundation across algorithms, systems design, databases, and computer science fundamentals at the University of Management and Technology, Pakistan.',
  },
  {
    id: 'mobile-development',
    title: 'Mobile Development',
    period: '2023',
    description:
      'Shipped a native Android app in Java/Kotlin — activity lifecycle, Material Design UI, SQLite persistence, and REST API integration.',
  },
  {
    id: 'ai-research',
    title: 'AI Research',
    period: '2025',
    description:
      'Final-year research designing a novel deep learning architecture, benchmarked against 11 state-of-the-art models across three international datasets, written to IEEE publication standard.',
  },
  {
    id: 'fullstack-client-work',
    title: 'Full-Stack Client Work',
    period: '2025',
    description:
      'Delivered production platforms end to end — a multilingual corporate site, a bilingual SaaS product with payments, and a RAG-based AI agent backend.',
  },
  {
    id: 'barcelona',
    title: 'Based in Barcelona',
    period: '2025 — Present',
    description:
      'Now based in Sabadell, Barcelona, working trilingually across Urdu-, English-, and Spanish-speaking teams and clients.',
  },
];

// ─── About — achievements ──────────────────────────────────────────────────────

export const achievements: Achievement[] = [
  {
    id: 'ieee-research-paper',
    title: 'IEEE-Format Research Paper',
    description:
      'Published a full IEEE-format paper on a novel deep learning architecture, benchmarked against 11 state-of-the-art models.',
    icon: 'research',
  },
  {
    id: 'three-benchmark-datasets',
    title: 'Leading Results, 3 Benchmarks',
    description:
      'Achieved leading results across all three international benchmark datasets evaluated in the study.',
    icon: 'trophy',
  },
  {
    id: 'trilingual-practice',
    title: 'Trilingual Practice',
    description:
      'Works fluently in Urdu, English, and Spanish — trilingual for client and cross-border work.',
    icon: 'award',
  },
  {
    id: 'cross-disciplinary-breadth',
    title: 'Cross-Disciplinary Breadth',
    description:
      'Five years of engineering study spanning AI/ML, mobile development, database engineering, and web systems.',
    icon: 'brain',
  },
  {
    id: 'production-client-delivery',
    title: 'Production Client Delivery',
    description:
      'Delivered production platforms for real clients — from a quadrilingual corporate site to a bilingual SaaS product.',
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
    id: 'senior-agent',
    title: 'Senior Agent — Production AI Backend',
    description:
      'A production RAG-based AI agent backend — FastAPI on Render, Groq LLaMA inference, local fastembed embeddings, and a Next.js frontend with Supabase authentication.',
    longDescription:
      'A retrieval-augmented generation (RAG) agent with local fastembed embeddings, Groq LLaMA inference, and Supabase authentication — microservices architecture deployed to cloud infrastructure.',
    category: 'ai',
    tags: ['Python', 'FastAPI', 'Groq', 'RAG', 'Supabase', 'Next.js'],
    status: 'completed',
    year: 2025,
    role: 'Solo Developer',
    complexity: 'high',
    aiModels: ['LLaMA (Groq)'],
    highlights: [
      'Retrieval-augmented generation (RAG) pipeline with local fastembed embeddings',
      'Groq LLaMA inference for fast, low-latency responses',
      'Supabase-authenticated Next.js frontend connected via REST API',
      'Microservices architecture deployed to cloud infrastructure',
    ],
    featured: true,
    github: 'https://github.com/KS-235/senior-agent',
    caseStudy: '/projects/senior-agent',
    problemStatement:
      "Most LLM demos answer questions in isolation, with no connection to a specific knowledge base and no real deployment story — they don't show how an AI agent actually holds up as a production service with authentication, environment management, and error handling.",
    solution:
      "I architected a full production AI agent system end to end: a FastAPI backend on Render integrating Groq's LLaMA for inference, a retrieval-augmented generation (RAG) pipeline using local fastembed embeddings for context-aware responses from a custom knowledge base, and a Next.js frontend with Supabase authentication talking to the backend over a REST API.",
    architecture: [
      { label: 'Frontend', detail: 'Next.js frontend with Supabase authentication, calling the backend over REST', icon: 'frontend' },
      { label: 'Backend', detail: 'FastAPI service deployed on Render, orchestrating retrieval and LLM calls', icon: 'backend' },
      { label: 'AI', detail: "Groq's LLaMA for inference, with a RAG pipeline over local fastembed embeddings", icon: 'ai' },
      { label: 'Deployment', detail: 'End-to-end deployment configuration — environment management, CORS, production error handling', icon: 'deployment' },
    ],
    keyFeatures: [
      'Retrieval-augmented generation pipeline with local fastembed embeddings',
      'Groq LLaMA inference for fast responses',
      'Supabase-authenticated frontend and REST API integration',
      'Production-grade CORS and error-handling configuration',
    ],
    challenges: [
      {
        title: 'Grounding responses in a custom knowledge base',
        description:
          'Off-the-shelf LLM responses had no connection to the specific knowledge base the agent needed to reason over.',
        solution:
          'Built a RAG pipeline using local fastembed embeddings to retrieve relevant context before every LLM call, keeping responses grounded rather than purely generative.',
      },
      {
        title: 'Deploying a multi-service AI system cleanly',
        description:
          'Coordinating a FastAPI backend, an LLM provider, and an authenticated frontend across separate deployment targets introduced real configuration surface area.',
        solution:
          'Treated deployment as a first-class part of the build — explicit environment management, CORS configuration, and production-grade error handling on the backend before considering the system done.',
      },
    ],
    results: [
      { label: 'Inference Provider', value: 'Groq LLaMA', description: 'Low-latency LLM inference', icon: 'zap' },
      { label: 'Architecture', value: 'Microservices', description: 'FastAPI backend + Next.js frontend, deployed separately', icon: 'target' },
    ],
    lessonsLearned: [
      'RAG grounding matters more than model choice for domain-specific accuracy.',
      'Deployment configuration (CORS, env management, error handling) is as much a part of "done" as the core AI logic.',
    ],
    futureImprovements: [
      'Expand the knowledge base ingestion pipeline for more document types',
      'Add streaming responses for a more responsive chat experience',
    ],
    gallery: [
      { label: 'Agent Chat Interface', icon: 'dashboard' },
      { label: 'RAG Retrieval Flow', icon: 'timeline' },
    ],
  },
  {
    id: 'efficientnetb5-crowd-density',
    title: 'EfficientNetB5 Crowd Density Estimation',
    description:
      'Final-year IEEE-format research: a novel EfficientNet-B5 + MultiHeadConv ensemble architecture for crowd density estimation, benchmarked against 11 state-of-the-art methods across three international datasets.',
    longDescription:
      'Full ML pipeline implementation in Python using Keras and PyTorch on Google Colab Pro — data preprocessing, patch-based augmentation, model training with dynamic learning-rate reduction and early stopping, and heat-map density visualisation output. Trained on an NVIDIA A100 GPU.',
    category: 'research',
    tags: ['Python', 'Keras', 'PyTorch', 'EfficientNet', 'Computer Vision'],
    status: 'completed',
    year: 2025,
    role: 'Solo Researcher',
    complexity: 'high',
    aiModels: ['EfficientNet-B5'],
    highlights: [
      'Novel EfficientNet-B5 + MultiHeadConv ensemble architecture',
      'Benchmarked against 11 state-of-the-art methods',
      'Leading results across ShanghaiTech Part A/B and UCF-CC-50',
      'Trained on NVIDIA A100 GPU via Google Colab Pro',
      'Full IEEE-format research paper',
    ],
    caseStudy: '/projects/efficientnetb5-crowd-density',
    problemStatement:
      "Crowd density estimation models are usually evaluated on a single benchmark, which makes it hard to know whether an architecture generalises or just overfits to one dataset's crowd distribution. This final-year research needed to design an architecture and prove it held up across multiple, genuinely different benchmark conditions.",
    solution:
      'I proposed a novel ensemble architecture: EfficientNet-B5 for robust feature extraction, feeding into a MultiHeadConv block of three parallel convolutional layers (3×3, 5×5, 7×7 kernels) fused by a 1×1 convolution, enabling simultaneous detection of fine-grained and large-scale crowd patterns. I implemented the full pipeline in Python with Keras and PyTorch, trained it on an NVIDIA A100 GPU via Google Colab Pro, then ran a systematic comparative evaluation against 11 state-of-the-art methods across three international benchmark datasets.',
    architecture: [
      { label: 'Feature Extraction', detail: 'EfficientNet-B5 backbone for robust feature extraction', icon: 'ai' },
      { label: 'Model Head', detail: 'MultiHeadConv block — three parallel conv layers (3×3/5×5/7×7) fused by 1×1 convolution', icon: 'ai' },
      { label: 'Training', detail: 'Keras + PyTorch pipeline with dynamic learning-rate reduction and early stopping, trained on NVIDIA A100 (Google Colab Pro)', icon: 'backend' },
      { label: 'Output', detail: 'Heat-map density visualisation output', icon: 'frontend' },
    ],
    keyFeatures: [
      'Novel EfficientNet-B5 + MultiHeadConv ensemble architecture',
      'Patch-based data augmentation pipeline',
      'Dynamic learning-rate reduction and early stopping',
      'Heat-map density visualisation output',
      'Comparative evaluation against 11 state-of-the-art methods',
    ],
    challenges: [
      {
        title: 'Detecting both sparse and dense crowds with one model',
        description:
          'Fine-grained (sparse) and large-scale (dense) crowd patterns behave very differently, and a single-kernel-size convolution head tends to favour one scale over the other.',
        solution:
          'Designed the MultiHeadConv block with three parallel kernel sizes fused by a 1×1 convolution, so the model captures both fine-grained and large-scale patterns simultaneously.',
      },
      {
        title: 'Proving the architecture generalises, not just fits one dataset',
        description:
          "A model tuned against a single benchmark can look strong while actually overfitting to that dataset's specific crowd distribution.",
        solution:
          'Ran a systematic comparative evaluation against 11 established methods (MCNN, Hydra CNN, Switching CNN, CMTL, CSRNet, SANet, SaCNN, ACSCP, PADNet, DSSINet, SPN) across three genuinely different benchmark datasets.',
      },
    ],
    results: [
      { label: 'ShanghaiTech Part A', value: 'MSE 0.4257 / MAE 0.4827', icon: 'target' },
      { label: 'ShanghaiTech Part B', value: 'MSE 0.0824 / MAE 0.1951', icon: 'target' },
      { label: 'UCF-CC-50', value: 'MSE 3.4562 / MAE 1.6049', icon: 'target' },
    ],
    lessonsLearned: [
      'Evaluating against multiple, structurally different benchmarks is the only real test of whether an architecture generalises.',
      'Multi-kernel-size fusion is a cheap, effective way to capture patterns at different scales without training separate models.',
      'Publication-standard technical writing forces a level of methodological rigor that\'s easy to skip in a purely code-first workflow.',
    ],
    futureImprovements: [
      'Extend the ensemble to video for temporal crowd-flow estimation',
      'Explore knowledge distillation to reduce inference cost for real-time deployment',
    ],
    gallery: [
      { label: 'Architecture Diagram', icon: 'dashboard' },
      { label: 'Heat-Map Output', icon: 'tools' },
      { label: 'Benchmark Comparison', icon: 'logs' },
    ],
  },
  {
    id: 'todo-mobiles',
    title: 'Todo Mobiles — Business Management SaaS',
    description:
      'A bilingual (EN/ES) full-stack SaaS for mobile repair shop management — POS terminal, repair job tracking, customer records, and inventory management.',
    longDescription:
      'Full-stack bilingual EN/ES SaaS for mobile repair shop management: POS terminal, complete repair job tracking, customer records, and inventory management, with Stripe payments, Supabase Row Level Security, and Upstash Redis rate limiting.',
    category: 'fullstack',
    tags: ['Next.js', 'TypeScript', 'Supabase', 'Stripe', 'Upstash Redis'],
    status: 'completed',
    year: 2025,
    role: 'Solo Developer',
    complexity: 'high',
    highlights: [
      'Bilingual (EN/ES) full-stack platform for mobile repair shop management',
      'POS terminal, repair job tracking, customer records, and inventory management',
      'Stripe payment gateway with webhook handling',
      'Supabase Row Level Security for multi-tenant data isolation',
      'Upstash Redis API rate limiting and real-time order subscriptions via Supabase',
    ],
    github: 'https://github.com/KS-235/nextjs-boilerplate',
    caseStudy: '/projects/todo-mobiles',
    problemStatement:
      'Independent mobile repair shops in Spain needed a single system to manage point-of-sale, repair job tracking, customer records, and inventory — instead of juggling separate spreadsheets and paper tickets — while supporting both Spanish- and English-speaking staff.',
    solution:
      'I architected a full-stack, bilingual SaaS on Next.js and TypeScript with Supabase as the backend: Row Level Security for multi-tenant data isolation between shops, real-time order subscriptions so staff see job status changes live, Stripe for end-to-end payment processing with webhook handling, and Upstash Redis for API rate limiting.',
    architecture: [
      { label: 'Frontend', detail: 'Next.js + TypeScript, bilingual (EN/ES) interface for POS and job tracking', icon: 'frontend' },
      { label: 'Backend', detail: 'Supabase — Postgres, Row Level Security for multi-tenant isolation, real-time subscriptions', icon: 'backend' },
      { label: 'Payments', detail: 'Stripe payment gateway with webhook handling for order status', icon: 'backend' },
      { label: 'Deployment', detail: 'Upstash Redis for API rate limiting, deployed on Vercel', icon: 'deployment' },
    ],
    keyFeatures: [
      'POS terminal for in-shop transactions',
      'End-to-end repair job tracking',
      'Customer records and inventory management',
      'Stripe payments with webhook handling',
      'Multi-tenant data isolation via Supabase RLS',
      'Real-time order status via Supabase subscriptions',
    ],
    challenges: [
      {
        title: 'Isolating data across multiple shop tenants',
        description:
          "A single SaaS instance needed to serve multiple independent repair shops without any risk of one shop seeing another's data.",
        solution:
          "Used Supabase's Row Level Security to enforce tenant isolation at the database layer, rather than relying solely on application-level filtering.",
      },
      {
        title: 'Keeping job status updates live without polling',
        description:
          'Staff needed to see repair job and order status changes immediately, without refreshing or polling the API.',
        solution:
          "Wired up Supabase's real-time subscriptions so job and order updates push to the UI as soon as they happen.",
      },
    ],
    results: [
      { label: 'Data Isolation', value: 'Row Level Security', description: 'Multi-tenant isolation enforced at the database layer', icon: 'database' },
      { label: 'Payments', value: 'Stripe + Webhooks', description: 'End-to-end payment processing', icon: 'zap' },
      { label: 'Languages', value: 'EN / ES', description: 'Fully bilingual interface', icon: 'target' },
    ],
    lessonsLearned: [
      'Row Level Security at the database layer is a much stronger multi-tenant guarantee than application-level filtering alone.',
      'Real-time subscriptions meaningfully change the UX for operational tools like POS and job tracking.',
    ],
    futureImprovements: [
      'Add offline support for POS terminals with intermittent connectivity',
      'Expand inventory management with low-stock alerts',
    ],
    gallery: [
      { label: 'POS Terminal', icon: 'cart' },
      { label: 'Repair Job Tracking', icon: 'dashboard' },
      { label: 'Inventory Management', icon: 'tools' },
    ],
  },
  {
    id: 'al-fateh-international-website',
    title: 'Al Fateh International — Multilingual Corporate Website',
    description:
      'A quadrilingual (English, Spanish, French, German) corporate website for a Spain-based surgical and dental instruments importer, serving international buyers across four language markets.',
    longDescription:
      'Designed and developed for a Spain-based surgical and dental instruments importer — Next.js static site generation for performance and SEO, internationalisation (i18n) routing architecture, self-hosted fonts for GDPR compliance, and EmailJS serverless contact integration with zero backend infrastructure required.',
    category: 'web',
    tags: ['Next.js', 'i18n', 'EmailJS', 'Vercel'],
    status: 'completed',
    year: 2025,
    role: 'Freelance Developer',
    complexity: 'medium',
    highlights: [
      'Quadrilingual site — English, Spanish, French, German',
      'Next.js static site generation for performance and SEO',
      'Internationalisation (i18n) routing architecture',
      'Self-hosted fonts for GDPR compliance',
      'EmailJS serverless contact integration — zero backend infrastructure',
    ],
    caseStudy: '/projects/al-fateh-international-website',
    problemStatement:
      'A Spain-based surgical and dental instruments importer needed a web presence that could serve buyers across four language markets without the operational overhead of a traditional backend or a CMS to maintain.',
    solution:
      'I designed and built a quadrilingual corporate site on Next.js with static site generation for every locale, a dedicated i18n routing architecture, self-hosted fonts to keep the site GDPR-compliant without third-party font requests, and EmailJS for serverless contact-form handling — so the whole site ships with zero backend infrastructure to operate or secure.',
    architecture: [
      { label: 'Frontend', detail: 'Next.js static site generation across four locales, with dedicated i18n routing', icon: 'frontend' },
      { label: 'Backend', detail: 'EmailJS for serverless contact-form handling — no backend required', icon: 'backend' },
      { label: 'Deployment', detail: 'Self-hosted fonts for GDPR compliance, deployed on Vercel', icon: 'deployment' },
    ],
    keyFeatures: [
      'Four fully localised language markets (EN/ES/FR/DE)',
      'Static generation for fast loads and strong SEO',
      'GDPR-compliant self-hosted fonts',
      'Serverless contact form via EmailJS',
      'Zero backend infrastructure to operate',
    ],
    challenges: [
      {
        title: 'Serving four language markets without a CMS',
        description:
          'The client needed real per-language content and routing, not a single page run through machine translation.',
        solution:
          'Built a dedicated i18n routing architecture in Next.js so each locale is a first-class, statically generated route, keeping content and SEO metadata distinct per language.',
      },
      {
        title: 'Staying GDPR-compliant without sacrificing typography',
        description:
          'Loading fonts from third-party CDNs at request time raises GDPR concerns for EU-based clients.',
        solution:
          'Self-hosted every font used on the site, removing third-party font requests entirely while keeping the same typography.',
      },
    ],
    results: [
      { label: 'Language Markets', value: '4', description: 'English, Spanish, French, German', icon: 'target' },
      { label: 'Backend Infrastructure', value: 'Zero', description: 'Fully static + serverless contact handling', icon: 'zap' },
    ],
    lessonsLearned: [
      'Static generation plus a dedicated i18n router scales cleanly to multiple language markets without a CMS.',
      'Self-hosting fonts is a small change with an outsized compliance benefit for EU-facing sites.',
    ],
    futureImprovements: [
      'Add a lightweight CMS so the client can update content without a redeploy',
      'Add structured data per locale for stronger international SEO',
    ],
    gallery: [
      { label: 'Homepage', icon: 'dashboard' },
      { label: 'Language Switcher', icon: 'tools' },
      { label: 'Contact Form', icon: 'mail' },
    ],
  },
  {
    id: 'aks-store',
    title: 'AKS Store — Enterprise E-Commerce Platform',
    description:
      'A full-stack e-commerce system with secure authentication, RBAC, product catalogue, customer reviews and Q&A, full payment checkout pipeline, and a promotion engine.',
    category: 'fullstack',
    tags: ['Full Stack', 'REST API', 'RBAC'],
    status: 'completed',
    year: 2024,
    role: 'Solo Developer',
    complexity: 'high',
    highlights: [
      'Secure authentication and role-based access control (RBAC)',
      'Product catalogue with customer reviews and Q&A',
      'Full payment checkout pipeline',
      'Promotion engine',
      'Production-ready patterns and REST architecture throughout',
    ],
  },
  {
    id: 'data-science-jobs-salaries-2024',
    title: 'Data Science Jobs & Salaries 2024',
    description:
      'A predictive ML framework on a real-world labour market dataset from Glassdoor — comparative training and evaluation of regression and classification models for salary forecasting.',
    category: 'ai',
    tags: ['Python', 'Scikit-learn', 'Pandas', 'Machine Learning'],
    status: 'completed',
    year: 2024,
    role: 'Solo Developer',
    complexity: 'medium',
    highlights: [
      'Real-world labour market dataset from Glassdoor',
      'Comparative training of multiple regression and classification models',
      'Salary forecasting across roles and geographic regions',
    ],
  },
  {
    id: 'airline-reservation-system',
    title: 'Airline Reservation System — Relational Database Design',
    description:
      'A fully normalised relational database for airline flight, seat, and booking management — complete EER diagram, relational model, and advanced SQL query suite in SQL Server.',
    longDescription:
      'Fully normalised relational database across 7 tables: complete EER diagram, relational model, and advanced SQL query suite — aggregate functions, all join types, subqueries, and integrity constraints in SQL Server.',
    category: 'research',
    tags: ['SQL Server', 'Database Design', 'EER Modeling'],
    status: 'completed',
    year: 2023,
    role: 'Solo Developer',
    complexity: 'medium',
    highlights: [
      'Fully normalised relational database across 7 tables',
      'Complete EER diagram and relational model',
      'Advanced SQL query suite — aggregates, all join types, subqueries',
      'Referential integrity constraints enforced in SQL Server',
    ],
    caseStudy: '/projects/airline-reservation-system',
    problemStatement:
      "Airline booking involves several tightly coupled entities — flights, seats, and passenger reservations — that need to stay consistent (a seat can't be double-booked) while supporting the kind of ad-hoc reporting queries a real airline's operations team would run.",
    solution:
      'I designed a fully normalised relational database across 7 tables in SQL Server, starting from a complete EER diagram and relational model, then built an advanced SQL query suite covering aggregate functions, every join type, subqueries, and integrity constraints to enforce referential integrity across flights, seats, and bookings.',
    architecture: [
      { label: 'Database', detail: 'SQL Server — 7 normalised tables modelling flights, seats, and bookings', icon: 'database' },
      { label: 'Modelling', detail: 'Complete EER diagram and relational model as the design foundation', icon: 'database' },
    ],
    keyFeatures: [
      'Complete EER diagram and relational model',
      '7-table normalised schema',
      'Advanced SQL query suite — aggregates, joins, subqueries',
      'Referential integrity constraints across all relationships',
    ],
    challenges: [
      {
        title: 'Normalising without over-fragmenting the schema',
        description:
          'Airline data has many natural relationships — over-normalising risks a schema that\'s technically correct but painful to query.',
        solution:
          'Modelled the EER diagram first, validating each relationship against real query patterns (seat availability, booking history) before finalising the relational schema at 7 tables.',
      },
      {
        title: 'Enforcing booking integrity at the schema level',
        description: 'A seat should never be assignable to two bookings at once.',
        solution:
          'Used referential integrity and uniqueness constraints in SQL Server so conflicting bookings are rejected by the database itself, not just application logic.',
      },
    ],
    results: [
      { label: 'Tables', value: '7', description: 'Fully normalised schema', icon: 'database' },
      { label: 'Query Suite', value: 'Aggregates + All Joins + Subqueries', description: 'Advanced SQL across the full schema', icon: 'target' },
    ],
    lessonsLearned: [
      'Designing the EER diagram against real query patterns first prevents a "technically normalised but hard to query" schema.',
      'Integrity constraints belong in the database schema, not just application-level checks.',
    ],
    futureImprovements: [
      'Add a thin API layer over the schema for a real booking application to consume',
      'Support multi-leg itineraries and connecting flights',
    ],
    gallery: [
      { label: 'EER Diagram', icon: 'database' },
      { label: 'Relational Model', icon: 'dashboard' },
      { label: 'Query Suite', icon: 'logs' },
    ],
  },
  {
    id: 'android-mobile-application',
    title: 'Android Mobile Application',
    description:
      'A native Android app in Java/Kotlin — activity lifecycle management, Material Design UI, SQLite local persistence, and RESTful API integration.',
    category: 'desktop',
    tags: ['Java', 'Kotlin', 'Android Studio', 'SQLite'],
    status: 'completed',
    year: 2023,
    role: 'Solo Developer',
    complexity: 'medium',
    highlights: [
      'Activity lifecycle management',
      'Material Design UI',
      'SQLite local persistence',
      'RESTful API integration',
      'MVC architecture with RecyclerView and adaptive multi-screen layouts',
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
  {
    name: 'Java',
    category: 'languages',
    level: 'intermediate',
    description: 'Native Android application development with activity lifecycle management.',
    yearsOfExperience: 1,
    projectCount: 1,
    icon: 'java',
  },
  {
    name: 'Kotlin',
    category: 'languages',
    level: 'intermediate',
    description: 'Modern Android development alongside Java, MVC architecture with RecyclerView.',
    yearsOfExperience: 1,
    projectCount: 1,
    icon: 'kotlin',
  },
  {
    name: 'PHP',
    category: 'languages',
    level: 'intermediate',
    description: 'Server-side scripting for classic LAMP/XAMPP-stack web development.',
    yearsOfExperience: 1,
    projectCount: 1,
    icon: 'php',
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
  {
    name: 'Keras',
    category: 'ai',
    level: 'intermediate',
    description: 'High-level deep learning API used alongside PyTorch for the FYP research pipeline.',
    yearsOfExperience: 1,
    projectCount: 1,
    icon: 'keras',
    featured: true,
  },
  {
    name: 'Scikit-learn',
    category: 'ai',
    level: 'intermediate',
    description: 'Classical ML models for regression and classification tasks.',
    yearsOfExperience: 2,
    projectCount: 2,
    icon: 'sklearn',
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
  {
    name: 'SQL Server',
    category: 'databases',
    level: 'advanced',
    description: 'Normalised relational schema design — EER diagrams, joins, and integrity constraints.',
    yearsOfExperience: 2,
    projectCount: 1,
    icon: 'sqlserver',
  },
  {
    name: 'Supabase',
    category: 'databases',
    level: 'advanced',
    description: 'Postgres backend-as-a-service — auth, row-level security, and real-time subscriptions.',
    yearsOfExperience: 1,
    projectCount: 2,
    icon: 'supabase',
    featured: true,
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
  {
    name: 'Render',
    category: 'cloud',
    level: 'intermediate',
    description: 'Deployment platform for Python/FastAPI backend services.',
    yearsOfExperience: 1,
    projectCount: 1,
    icon: 'render',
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
  {
    name: 'Android Studio',
    category: 'tools',
    level: 'intermediate',
    description: 'Native Android development — layout editor, emulator, and adaptive multi-screen layouts.',
    yearsOfExperience: 1,
    projectCount: 1,
    icon: 'androidstudio',
  },
  {
    name: 'XAMPP',
    category: 'tools',
    level: 'intermediate',
    description: 'Local Apache/MySQL/PHP development environment for classic web stacks.',
    yearsOfExperience: 1,
    projectCount: 1,
    icon: 'xampp',
  },
  {
    name: 'Google Colab',
    category: 'tools',
    level: 'advanced',
    description: 'GPU-accelerated notebooks (NVIDIA A100) for training and evaluating deep learning models.',
    yearsOfExperience: 1,
    projectCount: 1,
    icon: 'colab',
  },
  {
    name: 'Canva',
    category: 'tools',
    level: 'advanced',
    description: 'Brand identity, social media graphics, and campaign creative — Canva Design School certified.',
    yearsOfExperience: 2,
    projectCount: 5,
    icon: 'canva',
    featured: true,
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
    institution: 'University of Management and Technology (UMT)',
    location: 'Sialkot Campus, Pakistan',
    startYear: 2021,
    endYear: 2025,
    description:
      'Coursework spanning theoretical foundations (algorithms, discrete mathematics, theory of computation, compiler construction), software engineering methodology, database and web systems, computer networks and information security, AI/ML and computer vision, and Android mobile development.',
    achievements: [
      'Final-year project: IEEE-format research paper on a novel deep learning architecture for crowd density estimation',
      'Systematic comparative evaluation against 11 state-of-the-art methods across three international benchmark datasets',
    ],
  },
];

// ─── Certificates ─────────────────────────────────────────────────────────────
// `credentialUrl` uses a placeholder — CertificationCard renders the "View
// Credential" CTA disabled (with a "Soon" hint) until it's set, exactly like
// `ViewDetailsButton` does for projects without a `caseStudy` yet.

// `date` uses month "01" as a placeholder where the CV only lists a year —
// update to the real month once known.
export const certificates: Certificate[] = [
  {
    id: 'software-engineering-job-simulation',
    title: 'Software Engineering Job Simulation',
    issuer: 'Forage',
    date: '2024-01',
    category: 'Software Engineering',
    skills: ['Software Engineering'],
  },
  {
    id: 'ux-design-introduction',
    title: 'UX Design Introduction',
    issuer: 'Forage',
    date: '2024-01',
    category: 'UX/Design',
    skills: ['UX Design'],
  },
  {
    id: 'personal-banking-job-simulation',
    title: 'Personal Banking Job Simulation',
    issuer: 'Forage',
    date: '2024-01',
    category: 'Finance',
    skills: ['Personal Banking'],
  },
  {
    id: 'digital-marketing-12-modules',
    title: 'Digital Marketing — 12 Modules',
    issuer: 'Enablers',
    date: '2024-01',
    category: 'Marketing',
    skills: ['Digital Marketing'],
  },
  {
    id: 'android-app-development',
    title: 'Android App Development',
    issuer: 'Coursera',
    date: '2023-01',
    category: 'Mobile Development',
    skills: ['Android', 'Java', 'Kotlin'],
  },
  {
    id: 'canva-design-school',
    title: 'Canva Design School Certification',
    issuer: 'Canva',
    date: '2024-01',
    category: 'Design',
    skills: ['Canva', 'Graphic Design'],
  },
  {
    id: 'social-media-marketing',
    title: 'Social Media Marketing',
    issuer: 'Coursera',
    date: '2024-01',
    category: 'Marketing',
    skills: ['Social Media Marketing'],
  },
  {
    id: 'chatgpt-playground-beginners',
    title: 'ChatGPT Playground for Beginners',
    issuer: 'Self-paced',
    date: '2023-01',
    category: 'AI Tools',
    skills: ['ChatGPT', 'Prompt Engineering'],
  },
  {
    id: 'build-full-website-wordpress',
    title: 'Build a Full Website — WordPress',
    issuer: 'Coursera',
    date: '2023-01',
    category: 'Web Development',
    skills: ['WordPress'],
  },
  {
    id: 'getting-started-microsoft-excel',
    title: 'Getting Started with Microsoft Excel',
    issuer: 'Coursera',
    date: '2023-01',
    category: 'Data & Productivity',
    skills: ['Excel'],
  },
  {
    id: 'excel-financial-statements-dataviz',
    title: 'Excel — Financial Statements & Data Viz',
    issuer: 'Microsoft',
    date: '2023-01',
    category: 'Data & Productivity',
    skills: ['Excel', 'Data Visualization'],
  },
  {
    id: 'visualising-data-with-microsoft',
    title: 'Visualising Data with Microsoft',
    issuer: 'Coursera',
    date: '2023-01',
    category: 'Data Visualization',
    skills: ['Data Visualization', 'Microsoft Power BI'],
  },
];

// ─── Certifications & Achievements section — milestones + stats ─────────────
// `milestones` powers the section's spotlight achievement row — deliberately
// separate from the About section's `achievements` (different context, same
// `Achievement` type, no new abstraction).

export const milestones: Achievement[] = [
  {
    id: 'ieee-publication',
    title: 'IEEE-Format Publication',
    description:
      'Authored a full IEEE-format research paper — literature review, methodology, experimental protocol, and comparative analysis.',
    icon: 'research',
  },
  {
    id: 'benchmark-study',
    title: '11-Model Benchmark Study',
    description:
      'Systematically evaluated a novel deep learning architecture against 11 state-of-the-art methods across three international datasets.',
    icon: 'academic-excellence',
  },
  {
    id: 'production-delivery',
    title: 'Production-Grade Delivery',
    description:
      'Shipped production platforms for real clients — payments, multi-tenant data isolation, and quadrilingual content.',
    icon: 'competition',
  },
  {
    id: 'trilingual',
    title: 'Trilingual Proficiency',
    description:
      'Works fluently across Urdu, English, and Spanish for cross-border client and team collaboration.',
    icon: 'medal',
  },
  {
    id: 'engineering-practice',
    title: 'Five Years of Engineering Practice',
    description:
      'Sustained academic and independent technical practice across AI, mobile, database, and web systems.',
    icon: 'scholarship',
  },
];

export const certificationStats: Stat[] = [
  { label: 'Certificates Earned', value: certificates.length, suffix: '' },
  { label: 'Milestones', value: milestones.length, suffix: '' },
  { label: 'Research Papers', value: 2, suffix: '' },
  { label: 'Benchmark Datasets', value: 3, suffix: '' },
];

// ─── Engineering / Open Source ───────────────────────────────────────────────
// `language` on each repo is a lowercase key into TECH_ICON/TECH_ACCENT
// (components/skills/SkillData.ts) so the repo cards reuse the exact same
// brand-icon registry as the Skills section instead of a third icon map.

// `stars` is 0 pending a real GitHub API fetch — no real star counts were
// available at data-entry time, and 0 is the honest default rather than an
// invented number. Repos without a confirmed real URL are intentionally
// left out rather than guessed.
export const pinnedRepos: PinnedRepo[] = [
  {
    id: 'senior-agent',
    name: 'senior-agent',
    description:
      "Production RAG-based AI agent backend — FastAPI on Render, Groq LLaMA inference, local fastembed embeddings, Supabase-authenticated Next.js frontend.",
    language: 'python',
    stars: 0,
    updatedAt: '2025-06-01',
    url: 'https://github.com/KS-235/senior-agent',
    topics: ['rag', 'fastapi', 'ai-agents'],
  },
  {
    id: 'nextjs-boilerplate',
    name: 'nextjs-boilerplate',
    description:
      'Todo Mobiles — bilingual (EN/ES) business management SaaS for mobile repair shops: POS, job tracking, Stripe payments, Supabase RLS.',
    language: 'typescript',
    stars: 0,
    updatedAt: '2025-07-01',
    url: 'https://github.com/KS-235/nextjs-boilerplate',
    topics: ['nextjs', 'supabase', 'saas'],
  },
  {
    id: 'khadija-shafiq-portfolio',
    name: 'khadija-shafiq-portfolio',
    description: 'This portfolio — a Next.js 15 + Tailwind site built on a reusable, typed component and data-layer foundation.',
    language: 'typescript',
    stars: 0,
    updatedAt: '2026-07-28',
    url: 'https://github.com/KS-235/khadija-shafiq-portfolio',
    topics: ['nextjs', 'design-system'],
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
  { label: 'Projects Built', value: 8, suffix: '' },
  { label: 'Technologies Used', value: 38, suffix: '' },
  { label: 'Repositories', value: pinnedRepos.length, suffix: '' },
  { label: 'Years Learning', value: 5, suffix: '' },
  { label: 'AI & Research Projects', value: 3, suffix: '' },
  { label: 'Research Papers', value: 2, suffix: '' },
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
