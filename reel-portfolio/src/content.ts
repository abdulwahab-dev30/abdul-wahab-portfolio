export const github = 'https://github.com/abdulwahab-dev30'
export const email = 'abdulwahab.dev3@gmail.com'

export const sections = [
  ['home', 'Home'],
  ['about', 'About'],
  ['expertise', 'Expertise'],
  ['work', 'Work'],
  ['contact', 'Contact'],
] as const

export const journey = [
  {
    title: 'Visual development',
    description: 'I built responsive sites in Webflow and used Bubble.io to turn booking, scheduling and invoicing rules into workflows.',
  },
  {
    title: 'Full-stack web apps',
    description: 'With React and Supabase, I built tools for managing travel packages and tracking finances. That meant working on both the screens and the data behind them.',
  },
  {
    title: 'Mobile & integrations',
    description: 'I work remotely with IVT Technologies. My work now spans Flutter apps, push notifications and APIs for payments, accounting and calendars.',
  },
]

export const skills = [
  ['No-code / Low-code', 'Bubble.io, FlutterFlow, Lovable, Webflow', 'Senior Bubble.io development, workflow automation, custom web applications and rapid product development.'],
  ['Frontend', 'React, TypeScript, JavaScript, Vite, Tailwind CSS', 'Responsive, interactive websites, accessible interfaces and dashboards.'],
  ['Mobile', 'Flutter, Dart, React Native, Android Studio, Capacitor, Firebase', 'Cross-platform mobile development, onboarding flows, push notifications and app packaging.'],
  ['Backend / Data', 'SQL, PostgreSQL, Supabase, Python, FastAPI, REST APIs', 'Data models, authentication, access controls and APIs for web and mobile applications.'],
  ['Integrations', 'Stripe, QuickBooks, Google Calendar, REST APIs', 'Connected payments, invoicing, scheduling and third-party workflows.'],
  ['Tools / Deployment', 'Git, GitHub, Vercel, Cloudinary, GA4', 'Version control, deployment, media delivery and analytics.'],
] as const

export const projects = [
  {
    id: 'travel',
    url: 'https://mypakistantrips.com/',
    name: 'My Pakistan Trips',
    kind: 'Travel platform',
    summary: 'A travel website where visitors can compare tours across Pakistan, read daily itineraries and ask about a trip.',
    contribution: 'I built the tour pages and the content tools that let the team change packages, photos and FAQs without editing code.',
    detail: 'I connected tour enquiries to WhatsApp, managed image delivery with Cloudinary and added pre-rendered tour pages with search metadata.',
    stack: ['React', 'Supabase', 'Cloudinary', 'Vite'],
    repo: github + '/my-pakistan-trips',
    preview: 'Homepage concept mockup',
  },
  {
    id: 'finance',
    url: 'https://my-finance-phi-eight.vercel.app/',
    name: 'My Finance',
    kind: 'Personal finance',
    summary: 'A web and Android app for tracking accounts, reviewing transactions and understanding spending.',
    contribution: 'I built the dashboard, NayaPay CSV import and mobile navigation, then packaged the React app for Android.',
    detail: 'I used Supabase to keep each user’s records separate. Statement imports let people review spending without connecting a bank account.',
    stack: ['React', 'TypeScript', 'Supabase', 'Capacitor'],
    repo: github + '/My-Finance',
    preview: 'Mobile mockup · Sample data',
  },
  {
    id: 'leads',
    url: 'https://ai-lead-finder-alpha.vercel.app/',
    name: 'AI Lead Finder',
    kind: 'Research tool',
    summary: 'A prospecting workspace for organizing company websites, checking public contact pages and tracking follow-ups.',
    contribution: 'I connected a React dashboard to a FastAPI service for batch imports, duplicate checks and CSV exports.',
    detail: 'The tool records the source page for each public business inbox. I used a rule-based score to help prioritize review and Supabase to save lead status.',
    stack: ['React', 'FastAPI', 'Python', 'Supabase'],
    repo: github + '/ai-lead-finder',
    preview: 'Dashboard mockup · Sample data',
  },
] as const

export type Project = typeof projects[number]
