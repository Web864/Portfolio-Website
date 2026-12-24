// Central data for "Products & Ventures" and the per-product case studies.
//
// Every fact below was checked against the product repositories (README, docs, package
// manifests, audit and release notes) on 24 Dec 2026. Rules for editing this file:
//  - Only list what the code or docs show. Planned work goes in `planned`, never `implemented`.
//  - `status` is one of: Live, Beta, MVP, In Development, Internal Tool, Coming Soon.
//    A passing build or CI is NOT enough for "Live"; the product must be reachable by the public.
//  - `liveUrl` / `storeUrl` are approved public links only. Never add private repository URLs,
//    credentials, customer data or internal reports.
//  - Unknown metrics are not stored here at all (see data-private/product-metrics.template.json).
import nutriai from '../Images/NutriAI.jpg';
import prospectai from '../Images/ProspectAI.jpg';
import contenvra from '../Images/Contenvra.png';
import littleGenius from '../Images/LittleGenius.png';

const NOT_VERIFIED = 'Not verified';

export const STATUS_STYLES = {
  Live: 'bg-emerald-100 text-emerald-800',
  Beta: 'bg-sky-100 text-sky-800',
  MVP: 'bg-violet-100 text-violet-800',
  'In Development': 'bg-amber-100 text-amber-800',
  'Internal Tool': 'bg-neutral-200 text-neutral-800',
  'Coming Soon': 'bg-neutral-200 text-neutral-800',
};

const products = [
  {
    slug: 'nutriai',
    name: 'NutriAI',
    tagline: 'AI meal planning and fitness coaching built around the food people actually eat.',
    category: 'AI & HealthTech',
    sectors: ['AI', 'HealthTech'],
    audience: 'People tracking nutrition and training, especially those whose everyday food (roti, biryani, karahi) is poorly covered by Western-focused apps.',
    status: 'Beta',
    statusNote:
      'Public live demo with working AI features. Paid plans are disabled (Stripe checkout is not wired up) and the Google Play release checklist is not completed.',
    platforms: ['Web', 'PWA', 'Android'],
    platformNote: 'Android build exists through Capacitor but is not published on Google Play.',
    image: nutriai,
    imageAlt: 'NutriAI dashboard screenshot showing meal logging and nutrition targets',
    liveUrl: 'https://nutriai-cyan.vercel.app',
    liveLabel: 'Open live demo',
    keyFeatures: [
      'AI meal analysis from plain text, with per-item calories and macros',
      'Photo and barcode food scanner',
      'Personalised calorie and macro targets from an onboarding wizard',
      'AI workout generator and chat coach',
      'Gamification: XP, streaks, achievements and community',
    ],
    stack: ['TanStack Start', 'React 19', 'TypeScript', 'Tailwind CSS v4', 'Supabase (Postgres, Auth, RLS)', 'Gemini API', 'Capacitor'],
    overview:
      'NutriAI is an AI nutrition and fitness app that turns a description or photo of a meal into a structured nutrition breakdown, then uses profile goals to plan meals and workouts.',
    problem:
      'Most calorie trackers are built around Western menus. People eating South Asian and other regional dishes end up guessing portions and calories, which makes tracking inaccurate and frustrating.',
    solution:
      'Meal analysis resolves familiar local dishes and portions, shows the estimate for review so users can correct it, and feeds the result into goal-based targets, workouts and reminders.',
    implemented: [
      'AI meal analysis (text), AI vision photo analysis and ZXing barcode scanning',
      'Recipes and custom foods with calculated nutrition',
      'Onboarding wizard with Mifflin-St Jeor calorie and macro targets',
      'AI workout generator and AI coach chat',
      'In-app reminder engine and native local notifications on Android',
      'XP, streaks, achievements, posts, likes, comments and friends',
      'Role-based admin dashboard with an audit log of admin actions',
      'Email/password and Google sign-in (PKCE), PWA with service worker',
      '33 versioned SQL migrations and Row Level Security on every table',
    ],
    planned: [
      'Real Stripe checkout (billing layer is provider-agnostic; paid plans are currently disabled)',
      'Google Play production release (checklist, data-safety and compliance documents are drafted)',
    ],
    architecture:
      'A TanStack Start (React 19, Vite) app with file-based routes and server functions. Supabase provides Postgres, Auth and storage; every table has Row Level Security and roles are checked through a security-definer function. AI calls go through server functions to Gemini with a fallback provider, request timeouts, retries and Zod-validated output.',
    challenges: [
      { problem: 'Keeping AI output usable and safe', solution: 'Zod-validated model responses, provider fallback with retries, per-user rate limiting and a health-risk classifier with a crisis-safe response.' },
      { problem: 'Preventing users from reading or granting themselves data', solution: 'Row Level Security everywhere, service-role-only subscription writes and a regression suite for IDOR and auth edge cases.' },
      { problem: 'Heavy barcode decoder hurting load time', solution: 'The ZXing decoder is dynamically imported only when a scan starts, and routes are code-split.' },
    ],
    businessModel:
      'Freemium subscription model is designed (billing layer and pricing notes exist), but paid plans are not live. No revenue is claimed.',
    roadmap: ['Wire up real checkout and enable paid plans', 'Complete closed testing and publish on Google Play', 'Broaden the local-food database based on user corrections'],
  },
  {
    slug: 'prospectai',
    name: 'ProspectAI',
    tagline: 'Audit any business website in one click and see what to pitch.',
    category: 'AI & B2B SaaS',
    sectors: ['AI', 'B2B SaaS'],
    audience: 'Freelancers and agencies who need to decide which local businesses to pitch and what to say.',
    status: 'Live',
    statusNote:
      'Web app deployed on Vercel. A Chrome extension for the same service has been submitted to the Chrome Web Store; its public store link has not been supplied, so it is not linked here.',
    platforms: ['Web', 'Chrome extension'],
    platformNote: 'Chrome Web Store listing link: not yet provided.',
    image: prospectai,
    imageAlt: 'ProspectAI Chrome extension popup analysing a business website',
    liveUrl: 'https://prospectai-ysyd.vercel.app',
    liveLabel: 'Open live app',
    keyFeatures: [
      'One-click website analysis from a Chrome extension',
      'Opportunity score calculated by transparent rules from page evidence',
      'Top findings across SEO, mobile, accessibility, conversion and trust',
      'Suggested pitch angle for each prospect',
      'Lead tracking and PDF reports in the web app',
    ],
    stack: ['Next.js 15', 'TypeScript', 'React', 'Chrome Manifest V3', 'Prisma + PostgreSQL', 'Node.js worker', 'Stripe', 'Vercel', 'pnpm monorepo'],
    overview:
      'ProspectAI helps freelancers and agencies find which businesses are worth contacting. It crawls a few public pages of a site, checks them for evidence-based issues and turns the result into a score and a pitch.',
    problem:
      'Cold outreach fails when it is generic. Manually auditing every prospect site takes too long, so freelancers either skip research or pitch the wrong businesses.',
    solution:
      'A Chrome extension and web app that analyse a site from public pages, rank the opportunities by transparent rules and generate a clear next step, with usage limits tracked server-side.',
    implemented: [
      'Next.js web app with authentication, organisations and tenant isolation',
      'Manifest V3 Chrome extension with a secure account-connection flow',
      'Crawler and analysis worker with a PostgreSQL job queue, leases and retries',
      'Scoring package with rule-based opportunity score and findings',
      'Usage ledger and plan entitlements, with a Stripe billing provider module',
      'PDF report generation, admin area and a support form',
      'Chrome Web Store assets, listing copy, privacy policy and SEO documentation',
    ],
    planned: [
      'Content security policy and HSTS decision for production',
      'Dedicated persistent worker hosting and monitoring for analysis jobs',
      'Public Chrome Web Store link once the listing is confirmed live',
    ],
    architecture:
      'A TypeScript pnpm monorepo: a Next.js web app and API route handlers on Vercel, a Vite/React MV3 extension, and a dedicated Node worker that polls a PostgreSQL job queue (FOR UPDATE SKIP LOCKED, lease fencing, stale-job recovery). Shared packages cover the crawler, scoring, AI adapter, billing, auth and validation.',
    challenges: [
      { problem: 'Crawling and AI work do not fit in short serverless requests', solution: 'Analysis runs in a separate persistent worker fed by a database queue with retries and idempotency, keeping the web path fast.' },
      { problem: 'Connecting an extension to an account without storing passwords', solution: 'One-time authorisation requests and hashed extension session tokens with revocation and expiry.' },
      { problem: 'Predictable cost with a free-tier AI model', solution: 'Server-authoritative usage reservations and Gemini free-tier safeguards.' },
    ],
    businessModel:
      'Subscription plans with usage-based entitlements (billing code exists in the product). No revenue or paying-user figures are published here.',
    roadmap: ['Confirm and link the Chrome Web Store listing', 'Production hardening: CSP, HSTS and worker monitoring', 'Grow the pitch templates and report formats'],
  },
  {
    slug: 'actionbell',
    name: 'ActionBell',
    tagline: 'A private, personal inbox for everyday actions (formerly Private Life Inbox).',
    category: 'Productivity & Privacy',
    sectors: ['Productivity', 'Privacy'],
    audience: 'Individuals who want a private place to capture and act on personal tasks and messages.',
    status: 'In Development',
    statusNote:
      'Runs as a local mobile app. No repository was available for inspection, so features, stack and platforms are not verified and are intentionally left unlisted.',
    platforms: [],
    platformNote: 'Mobile platform: not verified.',
    image: null,
    imageAlt: '',
    liveUrl: null,
    liveLabel: '',
    keyFeatures: [],
    stack: [],
    overview:
      'ActionBell (renamed from Private Life Inbox) is a privacy-focused productivity app in development. This page will be completed once the project source can be reviewed.',
    problem: NOT_VERIFIED,
    solution: NOT_VERIFIED,
    implemented: [],
    planned: [],
    architecture: NOT_VERIFIED,
    challenges: [],
    businessModel: NOT_VERIFIED,
    roadmap: ['Provide the project source for review so features, stack and status can be verified', 'Add sanitised screenshots'],
  },
  {
    slug: 'little-genius-adventure',
    name: 'Little Genius Adventure',
    tagline: 'A child-friendly learning app for preschool children, parents and schools.',
    category: 'EdTech',
    sectors: ['EdTech'],
    audience: 'Preschool children, their parents and schools.',
    status: 'In Development',
    statusNote:
      'The repository records its own status as PARTIAL / "ready with limitations": tests pass locally, but all educational content packs are unreviewed drafts and school/owner features await a database migration approval. It is not publicly released.',
    platforms: ['Web'],
    platformNote: 'Mobile-first web app; browser smoke-tested at 390x844.',
    image: littleGenius,
    imageAlt: 'Little Genius Adventure learning world screenshot',
    liveUrl: null,
    liveLabel: '',
    keyFeatures: [
      'Learning worlds covering letters, numbers, shapes, Urdu and words',
      'Parent onboarding with country and curriculum mapping',
      'Per-child progress with backup and restore',
      'School and owner settings with role-based access',
      'Localisation and audio support (draft languages)',
    ],
    stack: ['TypeScript', 'Vite', 'Fastify', 'PostgreSQL', 'Playwright'],
    overview:
      'Little Genius Adventure is a learning-through-play app that guides young children through early literacy and numeracy, with tools for parents and schools to manage profiles and track progress.',
    problem:
      'Parents and small schools struggle to find early-learning content that is playful, locally relevant (including Urdu) and keeps each child’s progress safely separated.',
    solution:
      'Game-style learning worlds with curriculum mapping, account-isolated progress, password-gated backups and school-level controls.',
    implemented: [
      'Learning worlds and lessons (10 phonics, 39 Urdu, 8 word and 5 shape lessons in the snapshot model)',
      'Country and curriculum registry with parent onboarding',
      'Account-isolated progress with unified backup, load and restore',
      'Backend with local authentication and school authorisation tests on an isolated PostgreSQL database',
      'Strict typecheck, production build, 244 curriculum unit tests and mobile browser smoke test passing',
    ],
    planned: [
      'Educator review and publication of the draft content packs',
      'Approved production database migration for school and owner features',
      'Server-side backup and dashboards for the remaining games',
      'Desktop, tablet, PWA and device audio testing',
    ],
    architecture:
      'A Vite TypeScript frontend with an AICS curriculum layer and a Fastify/PostgreSQL backend. Progress is stored per account with a transactional snapshot validator, and school/owner APIs fail closed until trusted roles are provisioned.',
    challenges: [
      { problem: 'Keeping one child’s data from leaking into another’s', solution: 'Account-isolated storage vault, quarantine-and-claim flow and cross-school isolation tests.' },
      { problem: 'Corrupt or partial progress on restore', solution: 'A snapshot validator with strict lesson limits, compare-and-swap writes and rollback tests.' },
    ],
    businessModel: 'Schools and parents are the intended audience; licensing and billing are not defined yet.',
    roadmap: ['Educator content review', 'Migrate the development database after approval', 'Broader device testing, then a private pilot with schools'],
  },
  {
    slug: 'hunarloom',
    name: 'Hunarloom',
    tagline: 'One owner dashboard to run a tech studio and online academy.',
    category: 'Business Management',
    sectors: ['Business Management'],
    audience: 'Owners of small studios and online academies who manage leads, projects, courses and a public website in one place.',
    status: 'In Development',
    statusNote: 'Used as the owner’s own studio tool while the product is built. Not publicly released; there is no public demo.',
    platforms: ['Web'],
    platformNote: '',
    image: null,
    imageAlt: '',
    liveUrl: null,
    liveLabel: '',
    keyFeatures: [
      'Leads, follow-ups, projects, courses and calendar in one overview',
      'Inbox with approvals and an AI work queue',
      'Website CMS: pages, posts, FAQs, testimonials and inquiries',
      'Owner account security and audit log',
    ],
    stack: ['Laravel 13', 'PHP 8.3+', 'Inertia.js', 'React', 'TypeScript', 'Playwright'],
    overview:
      'Hunarloom is a business-management app for a tech studio and online academy. It combines a CRM-style pipeline, project and course tracking, and a content-managed public website.',
    problem:
      'Studio owners juggle spreadsheets, chat threads and a separate website admin, so leads and follow-ups slip and nothing shows the whole business.',
    solution:
      'A single Laravel and React app where inquiries become leads, leads become projects or enrolments, and the public site is edited from the same dashboard.',
    implemented: [
      'Owner app pages: overview, leads, follow-ups, projects, courses, calendar, inbox, approvals, automation, performance and settings',
      'Website management: pages, posts, media, navigation, FAQs, testimonials, team and inquiries',
      'Real Laravel backend: owner actions persist through server routes (the temporary demo engine was removed)',
      'Fortify authentication with account security page',
      'Feature, unit and Playwright end-to-end test folders',
    ],
    planned: [
      'Connector for Claude to read and act on studio data',
      'Public launch and customer onboarding',
    ],
    architecture:
      'Laravel 13 serves a Blade-based public website and an Inertia/React owner app. Owner changes post to named action endpoints, with models for contacts, projects, enrolments, payments, approvals and audit logs.',
    challenges: [
      { problem: 'Moving from a prototype to a real backend without redesigning the UI', solution: 'The UI was built against a demo engine first, then switched to Laravel actions while the pages stayed unchanged.' },
    ],
    businessModel: NOT_VERIFIED,
    roadmap: ['Finish remaining workflow automation', 'Add sanitised screenshots', 'Decide on a public release'],
  },
  {
    slug: 'coparent',
    name: 'CoParent Expense Manager',
    tagline: 'Shared child-expense tracking and settlement for separated parents.',
    category: 'FamilyTech & FinTech',
    sectors: ['FamilyTech', 'FinTech'],
    audience: 'Separated or divorced parents who share the cost of raising children.',
    status: 'In Development',
    statusNote:
      'Ready for local development; the repository’s own launch gates say private beta is conditional and public or paid launch is not ready. Policy pages are drafts.',
    platforms: ['Web'],
    platformNote: '',
    image: null,
    imageAlt: '',
    liveUrl: null,
    liveLabel: '',
    keyFeatures: [
      'Shared workspace for two parents with invitations',
      'Per-workspace expense ledger with financial rules',
      'Email verification and password recovery',
      'Personal data export and reviewed deletion requests',
    ],
    stack: ['TypeScript', 'Vite', 'Node.js', 'PostgreSQL', 'Tailwind CSS'],
    overview:
      'CoParent is a shared ledger where two parents record child-related expenses, see who owes what and keep a clear shared history.',
    problem:
      'Splitting child costs through messages and screenshots creates disputes and no single record of what was paid or agreed.',
    solution:
      'An invitation-based workspace with a revision-protected ledger, so both parents see the same numbers and changes cannot silently overwrite each other.',
    implemented: [
      'Node API with PostgreSQL schema for accounts, sessions, ledgers, invitations and profiles',
      'Ledger and account mutation rules with unit tests',
      'Email verification, password reset with hashed single-use tokens, and session revocation',
      'Personal data export and reviewed deletion workflow',
      'Database-backed revisions to prevent lost updates',
      'Backup utility and production runbook',
    ],
    planned: [
      'Approved legal policies, support process and verified email sender',
      'Production hosting, certificates and off-host encrypted recovery',
      'Independent security and load review before real family data',
    ],
    architecture:
      'A Vite TypeScript frontend and a Node HTTP API over PostgreSQL. Workspaces hold the ledger; every write carries a revision number, and sensitive tokens are stored only as SHA-256 hashes.',
    challenges: [
      { problem: 'Two parents editing the same ledger at once', solution: 'Database-backed revisions reject stale writes instead of overwriting.' },
      { problem: 'Account takeover and enumeration', solution: 'Generic signup and recovery responses, hash-only expiring tokens and session revocation on reset.' },
    ],
    businessModel: 'Not decided. Commercial entitlement, support and refund policies are listed as open items.',
    roadmap: ['Private beta with restricted testers after policy approval', 'Production hosting and recovery verification', 'Public free launch only after launch gates pass'],
  },
  {
    slug: 'sbcc',
    name: 'Small Business Command Center',
    tagline: 'Orders, products, customers, expenses and pricing for a small business.',
    category: 'Business SaaS',
    sectors: ['Business SaaS'],
    audience: 'Small shop and online-seller owners who want one place to manage operations.',
    status: 'In Development',
    statusNote:
      'Runs locally. The latest audit marks public hosting, selling and the licence system as not ready, and says runtime behaviour has not been fully verified.',
    platforms: ['Web'],
    platformNote: '',
    image: null,
    imageAlt: '',
    liveUrl: null,
    liveLabel: '',
    keyFeatures: [
      'Orders, products and customers',
      'Expense tracking and pricing tools',
      'Workspace-based data with owner sign-in',
      'Licence model for a planned commercial sale',
    ],
    stack: ['React', 'Vite', 'TypeScript', 'Laravel 12', 'PostgreSQL'],
    overview:
      'Small Business Command Center is a React and Laravel application for running day-to-day small-business operations from one dashboard.',
    problem:
      'Small sellers track orders, costs and prices across notebooks and spreadsheets, which hides what is actually profitable.',
    solution:
      'A single dashboard that connects orders, products, customers, expenses and pricing, with owner and licence controls for selling the software.',
    implemented: [
      'React/Vite frontend with Laravel 12 backend and PostgreSQL',
      'Workspaces, users and licence models',
      'Documented Windows local setup and owner sign-in',
      'A ten-part audit with a prioritised fix roadmap',
    ],
    planned: [
      'Relational data model replacing the current JSON-based storage (migration plan written)',
      'Password reset and email verification',
      'Licence expiry and payment, Windows installer and hosting readiness',
    ],
    architecture:
      'A React SPA talks to a Laravel API, proxied in development. Workspace data is currently stored in a JSON structure, with a documented plan to migrate to relational tables.',
    challenges: [
      { problem: 'Getting a stable local environment', solution: 'Fixed a missing application key, pinned ports and documented the startup steps.' },
      { problem: 'Knowing what is actually ready to sell', solution: 'A structured audit that labels each area as verified, not verified or not ready.' },
    ],
    businessModel: 'Planned one-time or licensed sale of the software. Licensing is not production-ready, and no sales are claimed.',
    roadmap: ['Complete the priority fixes (P0/P1) from the audit', 'Relational data migration', 'Licensing, installer and hosting readiness'],
  },
  {
    slug: 'contenvra',
    name: 'Contenvra',
    tagline: 'An AI content workspace for creators: plan, write and structure content in one place.',
    category: 'AI & CreatorTech',
    sectors: ['AI', 'CreatorTech'],
    audience: 'Creators and small teams who plan and produce social and video content.',
    status: 'In Development',
    statusNote:
      'Local development with authentication and database foundations. Video rendering, live AI generation, billing and social publishing are explicitly simulated or not implemented.',
    platforms: ['Web'],
    platformNote: '',
    image: contenvra,
    imageAlt: 'Contenvra dashboard design preview',
    liveUrl: null,
    liveLabel: '',
    keyFeatures: [
      'Five-step Content Studio workflow',
      'Video storyboards and Structured Visuals',
      'Brand Kit and content calendar designs',
      'Authentication and optional PostgreSQL persistence',
    ],
    stack: ['Next.js', 'TypeScript', 'Better Auth', 'PostgreSQL', 'Playwright', 'Vitest'],
    overview:
      'Contenvra combines a guided Content Studio, video storyboards and structured visuals so creators can go from idea to a publish-ready plan.',
    problem:
      'Creators bounce between separate tools for ideas, scripts, visuals and scheduling, which slows output and makes the brand feel inconsistent.',
    solution:
      'One workspace where content is planned step by step, visuals and storyboards are generated from the same brief and brand settings are applied throughout.',
    implemented: [
      'Public website with features, use cases, FAQ and blog',
      'Five-step Content Studio, video storyboards and Structured Visuals (fixtures)',
      'Better Auth sign-in with an opt-in PostgreSQL persistence layer',
      'Desktop and mobile browser smoke tests, lint, typecheck and unit tests',
    ],
    planned: [
      'Live AI generation',
      'Video and audio rendering',
      'Billing',
      'Social publishing',
    ],
    architecture:
      'A Next.js (TypeScript) app with server-side authentication that fails closed, an opt-in PostgreSQL layer for persistence, and a fixture-only demo mode for development and tests.',
    challenges: [
      { problem: 'Showing realistic flows before live AI and rendering exist', solution: 'A demo mode with fixtures that is only enabled explicitly on a loopback address, so it cannot be mistaken for production.' },
    ],
    businessModel: NOT_VERIFIED,
    roadmap: ['Connect live AI generation', 'Add rendering and publishing integrations', 'Introduce billing and a public beta'],
  },
];

export default products;

export const findProduct = (slug) => products.find((p) => p.slug === slug);

// Summary numbers shown on the Products section. Computed from the data above, never typed by hand.
export function getProductStats(list = products) {
  const published = list.filter((p) => ['Live', 'Beta'].includes(p.status) && p.liveUrl).length;
  const inDevelopment = list.filter((p) => ['In Development', 'MVP', 'Coming Soon'].includes(p.status)).length;
  const sectors = new Set(list.flatMap((p) => p.sectors));
  const platforms = new Set(list.flatMap((p) => p.platforms));
  return {
    total: list.length,
    published,
    inDevelopment,
    categories: sectors.size,
    platforms: platforms.size,
  };
}
