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
  ['Backend / Data', 'SQL, PostgreSQL, Supabase, Python, FastAPI, REST APIs, OAuth, webhooks', 'Data models, authentication, access controls and APIs for web and mobile applications.'],
  ['Integrations', 'Stripe, QuickBooks Online, Google Calendar, REST APIs', 'Connected payments, invoicing, scheduling and third-party workflows.'],
  ['Tools / Deployment', 'Git, GitHub, Vercel, Cloudinary, GA4, Codex, Antigravity', 'Version control, deployment, media delivery and analytics.'],
] as const

export type Project = {
  id: 'travel' | 'finance' | 'leads' | 'pulsekit' | 'pinflow' | 'namma' | 'lastseat' | 'metalens' | 'autoqa'
  url?: string
  urlLabel?: string
  name: string
  kind: string
  summary: string
  contribution: string
  detail: string
  stack: readonly string[]
  repo?: string
  preview: string
}
export const projects: readonly Project[] = [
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
  {
    id: 'pulsekit',
    name: 'Pulsekit',
    url: 'https://api-health-monitor-webhook-debugger.vercel.app/',
    urlLabel: 'Live demo',
    kind: 'API Health Monitor & Webhook Debugger · Portfolio lab',
    summary: 'An interactive dashboard for testing HTTP responses, latency and webhook delivery using safe, simulated API scenarios.',
    contribution: 'I built the React and TypeScript interface with a FastAPI backend to demonstrate error handling, HMAC-SHA256 signature validation and duplicate-event detection.',
    detail: 'The lab stores request history in the browser, shows measured response times and updates dashboard metrics. It uses demo-only endpoints, not production monitoring.',
    stack: ['React', 'TypeScript', 'FastAPI', 'Vercel'],
    repo: github + '/api-health-monitor-webhook-debugger',
    preview: 'Actual dashboard · Sample data',
  },
  {
    id: 'pinflow',
    name: 'Pin Flow to Fix',
    url: 'https://pinflow-to-fix-5wbr7j.flutterflow.app/login',
    urlLabel: 'Test preview (login required)',
    kind: 'On-site maintenance · Independent freelance',
    summary: 'A field maintenance app for marking issues on photos, assigning tasks to team members and tracking resolution.',
    contribution: 'I independently developed the complete FlutterFlow application, including precise coordinate-based image pins that stay in place while zooming.',
    detail: 'I also implemented task statuses and PDF reports with zoomed issue details. Development is complete; public store release is pending.',
    stack: ['FlutterFlow', 'Image annotation', 'PDF reports'],
    preview: 'Feature illustration · Not a live screenshot',
  },
  {
    id: 'namma',
    name: 'Namma Place',
    kind: 'Existing application · Collaboration',
    summary: 'A collaboration focused on improving an existing application’s interface and resolving API errors.',
    contribution: 'My contribution was UI redesigns, interface fixes and troubleshooting API errors in an app originally developed by a colleague.',
    detail: 'This is a contribution case study, not an end-to-end build; no public demo or source is listed.',
    stack: ['UI redesign', 'API troubleshooting'],
    preview: 'Contribution illustration · Not a live screenshot',
  },
  {
    id: 'lastseat',
    name: 'LastSeat',
    url: 'https://lastseat-two.vercel.app/?demo=handoff',
    urlLabel: 'Live booking simulator',
    kind: 'Concurrency simulator · Personal project',
    summary: 'An interactive cinema-seat reservation simulator where up to 10,000 in-process simulated buyers queue for one seat.',
    contribution: 'The C#/.NET engine streams admission, hold expiry, FIFO handoff and confirmation events to a React interface in real time.',
    detail: 'One HTTP request starts each isolated simulation. It is not a live ticketing system, a network load test or a production throughput benchmark.',
    stack: ['C#', 'ASP.NET Core', 'React', 'TypeScript'],
    preview: 'Feature illustration · Simulated scenario',
  },
  {
    id: 'metalens',
    name: 'MetaLens',
    url: 'https://metalens-zeta.vercel.app/',
    urlLabel: 'Live image privacy analyzer',
    kind: 'Image metadata & privacy · Personal project',
    summary: 'Inspect metadata in supported images and create a copy without selected sensitive metadata, directly in the browser.',
    contribution: 'A React dashboard uses a C++20/WebAssembly engine to rebuild supported image containers locally and verify that decoded pixels match before download.',
    detail: 'The public synthetic example demonstrates camera and GPS tags in the file itself, not identity or IP tracking. Images stay on the device; necessary rendering metadata can remain.',
    stack: ['C++', 'WebAssembly', 'React', 'TypeScript'],
    preview: 'Feature illustration · Synthetic metadata',
  },
  {
    id: 'autoqa',
    name: 'AutoQA',
    url: 'https://autoqa-report-demo.vercel.app/examples/index.html',
    urlLabel: 'View public sample reports',
    kind: 'QA automation toolkit · Personal project',
    summary: 'A local-first Python/Playwright toolkit for repeatable web, responsive and API checks with screenshots and structured reports.',
    contribution: 'The project supports deterministic test plans, API contracts, HTML evidence and CI regression reporting. The public report compares a synthetic demo before and after fixes.',
    detail: 'The sample shows 12 of 14 checks passing before fixes and 14 of 14 afterward. The live web runner is protected; this link opens only sanitized public example reports.',
    stack: ['Python', 'Playwright', 'HTTPX', 'GitHub Actions'],
    preview: 'Feature illustration · Public synthetic report',
  },
]
