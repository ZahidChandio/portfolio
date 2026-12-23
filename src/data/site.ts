// Every visible claim on the site comes from this file. See CLAUDE.md "Content truth":
// facts here are verified against the Upwork profile and Zahid's own portfolio write-ups.
import type { ImageMetadata } from 'astro';
import optikpi from '../assets/work/optikpi.jpg';
import scheduling from '../assets/work/patient-scheduling.jpg';
import mortgage from '../assets/work/mortgage-portal.jpg';
import gemstone from '../assets/work/gemstone-orders.jpg';
import taxtek from '../assets/work/taxtek.jpg';
import fullframe from '../assets/work/fullframe.jpg';
import neyla from '../assets/work/neyla.jpg';
import educatorsHub from '../assets/work/educators-hub.jpg';

export const SITE = 'https://www.zahidchandio.com';

/**
 * When the site's copy last changed, as a full ISO 8601 date-time (Google's ProfilePage rich
 * result rejects date-only values). Bump this by hand when you change copy in this file.
 * It feeds the sitemap's <lastmod> and the home page's dateModified. Build time was used before,
 * which told Google every page changed on every deploy, so it learned to ignore the dates.
 */
export const LAST_MODIFIED = '2026-12-23T12:00:00+05:00';
export const EMAIL = 'zahid@zahidchandio.com';
export const UPWORK = 'https://www.upwork.com/freelancers/~01db8e44a9898f2c71';
export const GITHUB = 'https://github.com/ZahidChandio';
export const LINKEDIN = 'https://www.linkedin.com/in/zahidchandio/';
export const MAILTO = `mailto:${EMAIL}?subject=Project%20inquiry`;

// Checked on Upwork 2026-12-23.
export const stats: { value: string; label: string; earnings?: boolean }[] = [
  { value: '100%', label: 'Job Success Score' },
  { value: '47', label: 'Projects delivered' },
  { value: '38', label: 'Client reviews' },
  { value: '$80K+', label: 'Earned with clients', earnings: true },
];

export type Service = {
  slug: string;
  name: string;
  title: string; // <title>
  description: string; // meta description
  short: string; // card copy
  lede: string;
  covers: string;
  checks: string[];
  tags: string[];
  related: string[]; // project slugs
};

export const services: Service[] = [
  {
    slug: 'prototype-to-production',
    name: 'Prototype to production',
    title: 'Prototype to Production: Next.js Developer | Zahid Chandio',
    description:
      'Zahid Chandio audits and hardens apps built with Lovable, Bolt, v0, Replit or Cursor, fixing the fragile parts and shipping them properly with Next.js and Supabase.',
    short:
      'Audit and harden apps built with Lovable, Bolt, v0, Replit or Cursor. Fix the fragile parts, untangle the code and ship it properly.',
    lede: 'You built the prototype with an AI tool. I make it ready for real users and real money.',
    covers:
      'Secure auth, row-level security, roles, Stripe payments, real integrations and clean code your team can maintain. The goal is the app you already have, made reliable, not a rewrite you did not ask for.',
    checks: [
      'Where the prototype is fragile: auth, data access, payments and error handling.',
      'What is tangled or duplicated, and what can be simplified without a rewrite.',
      'What it takes to deploy and run it reliably, not just once.',
    ],
    tags: ['Code audit', 'Refactor', 'Deploy'],
    related: ['optikpi-marketing-automation', 'patient-scheduling-platform'],
  },
  {
    slug: 'auth-security-roles',
    name: 'Auth, security and roles',
    title: 'Auth, Security & Roles: Supabase RLS & RBAC | Zahid Chandio',
    description:
      'Supabase auth, row-level security, RBAC, 2FA and stable login flows from Zahid Chandio, so each user only ever sees what they should.',
    short: 'Supabase auth, row-level security, RBAC, 2FA and stable login flows, so each user only sees what they should.',
    lede: 'So each user only ever sees what they should.',
    covers:
      'Supabase auth, row-level security, role-based access control, two-factor authentication and login flows that do not break. This is the work that turns a working prototype into an app you can put in front of customers.',
    checks: [
      'Who can see and change what, and whether that is enforced in the database or only in the UI.',
      'Login, recovery and two-factor flows, and where they break or loop.',
      'Roles and permissions, so adding a new role does not mean rewriting the app.',
    ],
    tags: ['Supabase RLS', 'RBAC', '2FA'],
    related: ['mortgage-broker-portal', 'gemstone-order-app'],
  },
  {
    slug: 'payments-billing-stripe',
    name: 'Payments and billing',
    title: 'Payments & Billing with Stripe | Zahid Chandio',
    description:
      'Stripe checkout, subscriptions, card-on-file, tipping and webhooks from Zahid Chandio, keeping your database and your revenue in sync.',
    short: 'Stripe checkout, subscriptions, card-on-file, tipping and webhooks that keep your database and revenue in sync.',
    lede: 'Checkout, subscriptions and webhooks that keep your database and your revenue in sync.',
    covers:
      'Payments are the part of an app where a small bug becomes lost money, so this work is deliberately careful and tested end to end: checkout, subscriptions, card-on-file, tipping and the webhooks behind them.',
    checks: [
      'Whether checkout, subscription changes and cancellations reach your database, or only Stripe.',
      'Webhook handling: retries, duplicates and failures.',
      'Card-on-file and tipping flows, where they are part of the product.',
    ],
    tags: ['Stripe', 'Webhooks', 'Subscriptions'],
    related: ['patient-scheduling-platform'],
  },
  {
    slug: 'saas-multi-tenant-apps',
    name: 'SaaS and multi-tenant apps',
    title: 'SaaS & Multi-Tenant Apps: Next.js Developer | Zahid Chandio',
    description:
      'Full-stack SaaS products with admin dashboards, analytics and tenant isolation, built by Zahid Chandio with Next.js, NestJS and PostgreSQL.',
    short: 'Full-stack SaaS with admin dashboards, analytics, tenant isolation and the boring but critical details done right.',
    lede: 'Admin dashboards, analytics and tenant isolation, with the boring but critical details done right.',
    covers:
      'Full-stack SaaS products built on tools your next developer will already know. Tenant isolation, dashboards, analytics and the details that are easy to skip in a prototype and expensive to fix later.',
    checks: [
      'Tenant isolation: what stops one customer from seeing another customer’s data.',
      'Dashboards and analytics: what the business needs to see, not just what is easy to show.',
      'The details that are cheap to get right now and expensive to fix later.',
    ],
    tags: ['Next.js', 'NestJS', 'PostgreSQL'],
    related: ['optikpi-marketing-automation', 'patient-scheduling-platform'],
  },
  {
    slug: 'api-crm-integrations',
    name: 'API and CRM integrations',
    title: 'API & CRM Integrations | Zahid Chandio',
    description:
      'Two-way syncs and integrations with Pipedrive, NexHealth, Europace, Twilio and Microsoft Graph from Zahid Chandio, full-stack developer.',
    short: 'Two-way syncs with Pipedrive, NexHealth, Europace, Twilio, Microsoft Graph and whatever else your business runs on.',
    lede: 'Two-way syncs with Pipedrive, NexHealth, Europace, Twilio, Microsoft Graph and whatever else your business runs on.',
    covers:
      'An integration is done when data flows both ways and stays in sync, not when the first test call succeeds. That means clear sources of truth, webhooks, retries and the failure cases that only show up after launch.',
    checks: [
      'What the source of truth is for each record, and what happens when the two sides disagree.',
      'Webhooks, retries and failures: the parts that only show up after launch.',
      'What the business actually needs synced, rather than everything the API offers.',
    ],
    tags: ['REST', 'Webhooks', 'CRM sync'],
    related: ['mortgage-broker-portal', 'gemstone-order-app'],
  },
  {
    slug: 'portals-internal-tools',
    name: 'Portals and internal tools',
    title: 'Portals & Internal Tools | Zahid Chandio',
    description:
      'Client portals, order apps and back-office tools from Zahid Chandio that replace paper forms, email chains and spreadsheets.',
    short: 'Client portals, order apps and back-office tools that replace paper forms, email chains and spreadsheets.',
    lede: 'Client portals and back-office tools that replace paper forms, email chains and spreadsheets.',
    covers:
      'These are tools people use every day, so they have to be fast, obvious and reliable. Impressive in a demo is not enough if it is frustrating on a trade-show floor.',
    checks: [
      'Who uses the tool, where, and on what device. A trade-show floor is not a desk.',
      'What the paper or spreadsheet process actually is, before replacing it.',
      'Exports and records: PDF invoices, signatures and the documents the business keeps.',
    ],
    tags: ['Portals', 'PDF export', 'Workflows'],
    related: ['gemstone-order-app', 'mortgage-broker-portal'],
  },
  {
    slug: 'mobile-apps-react-native-flutter',
    name: 'Mobile apps',
    title: 'Mobile App Development: React Native & Flutter | Zahid Chandio',
    description:
      'iOS and Android apps from Zahid Chandio with React Native and Flutter: built from scratch or from an AI-built prototype, wired to your Supabase or Node backend, and taken through App Store review.',
    short: 'iOS and Android apps with React Native and Flutter, from first build through subscriptions and App Store review.',
    lede: 'iOS and Android apps, from first build to the App Store.',
    covers:
      'Mobile apps that share a backend with your web app: auth, subscriptions and in-app purchases, push notifications, offline-friendly screens, and the release work that decides whether an app actually ships, from store listings to App Store review.',
    checks: [
      'Which framework fits your team: React Native if your web app is React, Flutter where it is the better fit.',
      'Auth, subscriptions and push notifications, and how they stay in sync with your backend.',
      'What App Store and Google Play review will ask for, before you submit.',
    ],
    tags: ['React Native', 'Flutter', 'App Store'],
    related: ['neyla-mobile-app', 'optikpi-marketing-automation'],
  },
];

export type Project = {
  slug: string;
  name: string;
  title: string; // <title>
  description: string; // meta description
  h1: string;
  industry: string;
  role: string;
  summary: string;
  story: string[];
  built: string[];
  facts: { label: string; value: string }[];
  stack: string[];
  image: ImageMetadata;
  imageAlt: string;
};

export const caseStudies: Project[] = [
  {
    slug: 'optikpi-marketing-automation',
    name: 'OptiKPI',
    title: 'OptiKPI: Multi-Brand Customer Engagement Platform | Zahid Chandio',
    description:
      'OptiKPI marketing automation SaaS. Zahid Chandio, core full-stack developer since 2024 with 4,000+ commits: workflow builder, segmentation, omnichannel campaigns.',
    h1: 'OptiKPI, a customer engagement platform used by multiple brands',
    industry: 'Marketing automation SaaS',
    role: 'Senior full-stack developer, core team since 2024',
    summary:
      'Core developer on a multi-brand marketing automation SaaS. More than 4,000 commits across workflows, segmentation and omnichannel campaigns.',
    story: [
      'OptiKPI is a customer engagement and marketing automation SaaS used by multiple brands. I joined as a core full-stack developer in 2024 and have built and shipped features across the whole product since.',
      'This is long-term product work rather than a one-off build: the workflow builder, the customer data platform behind segmentation, campaign delivery across channels, and the tests that keep all of it working while it changes.',
    ],
    built: [
      'Drag-and-drop workflow builder with ReactFlow',
      'Audience segmentation and a customer data platform on BigQuery',
      'Omnichannel campaigns: email, SMS and WhatsApp via Twilio',
      'CSV import pipelines, role-based access and analytics dashboards',
      'Playwright end-to-end tests, localised in 8 languages',
      'React Native and Flutter mobile apps',
    ],
    facts: [
      { value: '4,000+', label: 'commits' },
      { value: '8', label: 'languages' },
      { value: '2024', label: 'core team since' },
    ],
    stack: ['Next.js', 'React', 'TypeScript', 'Node.js', 'Prisma', 'MongoDB', 'BigQuery', 'Twilio', 'AWS Lambda', 'Google Cloud', 'Tailwind CSS', 'React Native', 'Flutter'],
    image: optikpi,
    imageAlt: 'OptiKPI engagement dashboard showing send-outs, delivery and engagement by channel',
  },
  {
    slug: 'mortgage-broker-portal',
    name: 'Mortgage broker portal',
    title: 'Mortgage Broker Portal & CRM: Fintech | Zahid Chandio',
    description:
      'A mobile-first mortgage broker portal and CRM by Zahid Chandio: guided financial self-disclosure, document checklist and e-signing, with Europace and Pipedrive sync.',
    h1: 'Mortgage broker client portal and CRM',
    industry: 'Fintech, client portal and CRM',
    role: 'Lead full-stack developer',
    summary:
      'A mobile-first portal for a German brokerage that replaced email and paper with one secure workflow. Live in production.',
    story: [
      'A German mortgage brokerage was moving documents back and forth over email and paper. I led the build of a mobile-first client portal and CRM that replaced that with one secure workflow.',
      'Customers complete a guided financial self-disclosure, upload documents to a smart checklist and sign online. Advisors review files with AI document classification, manage cases and push applications to the Europace lending platform via API.',
    ],
    built: [
      'Guided financial self-disclosure',
      'Smart document checklist and e-signing',
      'AI document classification for advisors',
      'Applications pushed to Europace via API',
      'Pipedrive CRM sync, Meetergo booking and sipgate calls',
      'Voice dictation and automated emails',
    ],
    facts: [
      { value: '58', label: 'Playwright E2E tests' },
      { value: 'Live', label: 'in production' },
      { value: 'RLS', label: 'Supabase row-level security' },
    ],
    stack: ['React', 'TypeScript', 'TanStack Start', 'Supabase', 'PostgreSQL', 'Tailwind CSS'],
    image: mortgage,
    imageAlt: 'Client portal sign-in page for a German mortgage brokerage, with document upload features listed',
  },
  {
    slug: 'gemstone-order-app',
    name: 'Gemstone order app',
    title: 'Gemstone Wholesaler Order App: React & Supabase | Zahid Chandio',
    description:
      'A bilingual order app by Zahid Chandio that replaced a gemstone wholesaler’s paper order form: QR scanning, signatures, PDF invoices and two-way Pipedrive sync.',
    h1: 'Gemstone wholesaler order app',
    industry: 'B2B commerce, internal tool',
    role: 'Full-stack developer: architecture to deployment',
    summary:
      'Replaced a paper order form with a bilingual (DE/EN) app that sales reps use daily at trade shows.',
    story: [
      'A German gemstone wholesaler took orders at trade shows on a paper form. I replaced it with a bilingual web app that the sales reps use every day.',
      'Reps create inquiries, orders, memos and invoices, scan QR labels by camera, sign on screen and export PDFs. Orders save to Supabase and sync both ways with Pipedrive, and invoices go out by email through Microsoft Graph.',
    ],
    built: [
      'QR label scanning by camera',
      'On-screen signatures and PDF export',
      'Two-way Pipedrive CRM sync',
      'PDF invoices emailed via Microsoft Graph',
      'Role-based auth and an admin panel',
      'OpenAI form-filling, voice notes and offline autosave',
    ],
    facts: [
      { value: 'DE / EN', label: 'bilingual' },
      { value: 'Daily', label: 'used at trade shows' },
      { value: 'Offline', label: 'autosave on the floor' },
    ],
    stack: ['React', 'TypeScript', 'Supabase', 'Pipedrive', 'Microsoft Graph', 'OpenAI'],
    image: gemstone,
    imageAlt: 'Bilingual sign-in screen for the gemstone wholesaler’s digital order form',
  },
  {
    slug: 'neyla-mobile-app',
    name: 'Neyla mobile app',
    title: 'Neyla: React Native Companion App for iOS & Android | Zahid Chandio',
    description:
      'Neyla, a React Native companion app for books with audio versions, flashcards, trivia and memberships. Zahid Chandio designed its architecture, built it from scratch and took it through App Store review.',
    h1: 'Neyla, a companion app for books on iOS and Android',
    industry: 'Consumer mobile app',
    role: 'Mobile developer: architecture to App Store release',
    summary:
      'A companion app for books bought from partner stores. Designed the architecture, built it from scratch and got it live on the App Store.',
    story: [
      'Neyla turns a book bought from one of its partner stores into an app. Readers sign in with the email they used at checkout and each book unlocks its own hub: an audio version, flashcards, trivia or daily affirmations, depending on the book.',
      'I designed the app\u2019s architecture and built it from scratch in React Native, so one codebase serves iOS and Android, including the store integrations, memberships and the App Store review process. A separate math app the client had planned now lives inside Neyla as an extra tab.',
    ],
    built: [
      'App architecture, designed from the start for one hub per book',
      'Sign-in with the email used at checkout on partner stores',
      'Audio versions with chapter playback, speed control and offline downloads',
      'Say-it flashcards, trivia and daily affirmations',
      'Memberships, store integrations and App Store review',
      'A math tab, folded in from what started as a separate app',
    ],
    facts: [
      { value: 'Live', label: 'on the App Store and Google Play' },
      { value: 'React Native', label: 'one codebase, iOS and Android' },
      { value: 'From scratch', label: 'architecture to release' },
    ],
    stack: ['React Native', 'iOS', 'Android', 'In-app subscriptions'],
    image: neyla,
    imageAlt: 'Neyla website showing the companion app with daily affirmation, books and audio player',
  },
  {
    slug: 'patient-scheduling-platform',
    name: 'Patient scheduling platform',
    title: 'Patient Scheduling Platform: Healthcare SaaS | Zahid Chandio',
    description:
      'A multi-tenant patient scheduling platform by Zahid Chandio: online booking for dental and medical practices on the NexHealth EHR/PMS API, with Stripe card-on-file and reminders.',
    h1: 'Multi-tenant patient scheduling platform',
    industry: 'Healthcare SaaS',
    role: 'Full-stack developer, built and maintains it',
    summary:
      'Online booking for dental and medical practices on the NexHealth EHR/PMS API. Patients book a live slot in a few clicks.',
    story: [
      'A multi-tenant online booking platform for dental and medical practices, running on the NexHealth EHR/PMS API. Patients pick a provider, location and live time slot, then book in a few clicks.',
      'Practices get an admin dashboard for setup, reports and booking analytics. I built the platform and maintain it, including the NexHealth integration that keeps bookings and practice data in sync.',
    ],
    built: [
      'NexHealth API integration with data sync and webhooks',
      'Live slot booking by provider and location',
      'Admin dashboard with reports and booking analytics',
      'Stripe card-on-file payments',
      'SMS and email notifications, plus review requests',
      'Insurance plan handling and bot protection',
    ],
    facts: [
      { value: 'Multi-tenant', label: 'one platform, many practices' },
      { value: 'NexHealth', label: 'EHR/PMS integration' },
      { value: 'Jest', label: 'tested, shipped with Docker' },
    ],
    stack: ['React', 'NestJS', 'TypeScript', 'PostgreSQL', 'Stripe', 'Docker', 'Jest'],
    image: scheduling,
    imageAlt: 'Patient booking flow asking whether the visitor is a new or existing patient',
  },
];

export const moreProjects: {
  name: string;
  industry: string;
  summary: string;
  stack: string[];
  image?: ImageMetadata;
  imageAlt?: string;
}[] = [
  {
    name: 'TaxTek.ai website and web app',
    industry: 'AI, tax tech',
    summary:
      'Marketing site and web app for an AI partnership-tax engine for CPA firms: SEO pages, an AI chat interface with PDF and Word export, and NextAuth flows.',
    stack: ['Next.js 14', 'TypeScript', 'Tailwind CSS'],
    image: taxtek,
    imageAlt: 'TaxTek.ai marketing site hero',
  },
  {
    name: 'Educator\u2019s Hub',
    industry: 'EU co-funded education platform',
    summary:
      'Fixed and stabilised a live platform where youth workers share teaching materials: production deploy, admin console fixes, Supabase RLS migrations, account deletion and a proper password reset flow.',
    stack: ['React', 'TypeScript', 'Vite', 'Supabase', 'Vercel'],
    image: educatorsHub,
    imageAlt: 'Educator\u2019s Hub home page with library, methodology and sign-up',
  },
  {
    name: 'Fullframe',
    industry: 'AI for film and TV',
    summary:
      'An AI product for script and book coverage: writers upload a script and get a drafted coverage report. Built the React frontend and the LLM pipelines on the OpenAI API.',
    stack: ['React', 'OpenAI API', 'Django', 'Tailwind CSS', 'Azure'],
    image: fullframe,
    imageAlt: 'Fullframe landing page for script coverage drafting',
  },
  {
    name: 'EHR system for a medical practice',
    industry: 'Healthcare, Bolt.new to production',
    summary: 'Took an electronic health records app from a Bolt.new starting point to a stable, working app.',
    stack: ['Bolt.new', 'Production hardening'],
  },
  {
    name: 'RBAC, 2FA and auth-flow stabilisation',
    industry: 'SaaS security',
    summary: 'Role-based access control, two-factor authentication and reliable sign-in and recovery flows for a SaaS platform.',
    stack: ['RBAC', '2FA', 'Auth flows'],
  },
  {
    name: 'Online ordering platform',
    industry: 'Food and delivery',
    summary: 'Checkout, delivery zones and tipping for an online ordering platform.',
    stack: ['Checkout', 'Delivery zones', 'Tipping'],
  },
];

// Verbatim Upwork reviews (trimmed with an ellipsis, never reworded).
export const testimonials = [
  {
    quote:
      'In the past, I unfortunately had several negative experiences with freelancers, so I especially appreciate working with someone who truly cares about his work and the quality he delivers.',
    project: 'RBAC UI, tests and stabilisation',
    date: 'Mar 2026',
  },
  {
    quote:
      'He built our app from scratch and got it live on the App Store, and handled all the tricky stuff like store integrations, subscriptions and Apple reviews without us having to hold his hand.',
    project: 'Mobile app launches',
    date: 'Dec 2026',
  },
  {
    quote:
      'Zahid was recommended to me by others and boy, he is a different league than others. So easy to work with and so fast…',
    project: 'Next.js polishing',
    date: 'Aug 2025',
  },
  {
    quote:
      '…the technical implementation was clean, structured, and accurate. He understands requirements quickly and always aims to provide the best possible solution.',
    project: '2FA bug fix and auth flow stabilisation',
    date: 'Feb 2026',
  },
  {
    quote:
      'Very professional work, the task was completed cleanly and reliably… I’m always happy to work with him again and have become a regular client.',
    project: 'Checkout tip tool',
    date: 'Mar 2026',
  },
];

export const stackGroups = [
  { name: 'Frontend and mobile', items: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'TanStack', 'React Native', 'Flutter'] },
  { name: 'Backend and data', items: ['Supabase', 'PostgreSQL', 'Node.js', 'NestJS', 'MongoDB', 'BigQuery'] },
  { name: 'Payments and APIs', items: ['Stripe', 'Twilio', 'Pipedrive', 'NexHealth', 'Microsoft Graph'] },
  { name: 'Cloud and AI tooling', items: ['Vercel', 'Google Cloud', 'Docker', 'Claude', 'Cursor', 'v0'] },
];

export const experience: { when: string; role: string; org: string; prep?: string; text: string; href?: string }[] = [
  { when: 'Now', role: 'Freelance full-stack developer', org: 'Upwork', prep: 'on', text: 'Top Rated Plus, 100% Job Success. SaaS, portals, mobile apps and AI-built apps taken to production.' },
  { when: '2026', role: 'Open-source contributor', org: 'ApexCharts', text: 'Chart fixes shipped in ApexCharts v5.4.0, the JavaScript charting library.', href: 'https://github.com/apexcharts/apexcharts.js/releases' },
  { when: '2024 to now', role: 'Senior full-stack developer', org: 'OptiKPI', text: 'Core developer on a marketing automation SaaS built with Next.js and TypeScript, plus its React Native and Flutter apps.' },
  { when: '2023', role: 'Full-stack developer', org: 'Fullframe', text: 'Built the React frontend and OpenAI LLM pipelines for an AI script coverage product.' },
  { when: 'Earlier', role: 'Backend developer', org: 'Teknovation.io', text: 'Backend web development and APIs.' },
];

export const certifications = [
  'AWS Lambda & Serverless',
  'Front-end Development with React',
  'Node & Express Essentials',
  'Web Development: HTML, CSS, JS',
  'Git & GitHub Essentials',
  'Google SEO Fundamentals',
];

export const process = [
  { title: 'Brief', text: 'You send a short description of the project and where it is stuck.' },
  { title: 'Plan', text: 'I reply with a suggested approach, milestones and a realistic timeline.' },
  { title: 'Build', text: 'Work ships in milestones, with a clear written update as each one lands.' },
  { title: 'Hand over', text: 'Documentation your team can actually use, plus support after launch.' },
];

export const projectBySlug = (slug: string) => caseStudies.find((p) => p.slug === slug)!;
