import { projects } from '../content'
const project = (id: typeof projects[number]['id']) => projects.find(p => p.id === id)!

export const rooms = [
  {
    id: 'web-development', title: 'Web Development', lines: ['Web', 'Development'],
    role: 'Web Developer', hue: '#375b90',
    intro: 'Travel itineraries, dashboards and research tools built with React and Supabase.',
    services: ['Custom websites', 'Responsive dashboards', 'Content management', 'Search and performance', 'Hosting and analytics'],
    work: [project('travel'), project('leads'), project('metalens')],
  },
  {
    id: 'app-development', title: 'App Development', lines: ['App', 'Development'],
    role: 'App Developer', hue: '#786583',
    intro: 'Mobile apps for everyday tasks, from signing in to making sense of a month of spending.',
    services: ['Flutter, Dart and FlutterFlow', 'Android apps with Capacitor', 'Onboarding and sign-in', 'Push notifications', 'In-app navigation'],
    work: [project('pinflow'), project('finance')],
  },
  {
    id: 'bubble-development', title: 'Bubble.io', lines: ['Bubble.io', 'Development'],
    role: 'Bubble Developer', hue: '#94ac80',
    intro: 'Senior Bubble.io development, no-code and low-code applications, reliable workflows, data rules and integrations; proprietary client work stays confidential.',
    services: ['Senior Bubble.io development', 'FlutterFlow, Webflow and Lovable', 'User permissions', 'Workflow automation', 'Admin dashboards'],
    work: [{
      id: 'bookings', kind: 'Client work', name: 'Booking & scheduling',
      summary: 'The team needs to see which requests are still open, who is available and which bookings have been confirmed.',
      contribution: 'I built scheduling and invoicing workflows in Bubble.io so staff can track a job through each step.',
      detail: 'The diagram shows a typical booking flow. The original interface and client data are private.',
      stack: ['Bubble.io', 'Workflows', 'Data modelling'],
      preview: 'Illustrative workflow',
    }],
  },
  {
    id: 'integrations', title: 'API Integrations', lines: ['API', 'Integrations'],
    role: 'API Developer', hue: '#ca6f41',
    intro: 'I build and troubleshoot REST APIs, webhooks and the tools teams use for calendars, payments and accounting.',
    services: ['REST APIs', 'Payment flows with Stripe', 'QuickBooks invoicing', 'Google Calendar events', 'Authentication and webhooks'],
    work: [project('pulsekit'), project('lastseat'), project('autoqa'), project('namma'), {
      id: 'systems', kind: 'Client work', name: 'Connected workflows',
      summary: 'An appointment can involve a calendar event, a payment and an invoice. Each lives in a different tool.',
      contribution: 'I work with the Google Calendar, Stripe and QuickBooks APIs to keep these tasks inside the apps that teams use every day.',
      detail: 'I can walk through my role and the integration approach while keeping client systems private.',
      stack: ['REST APIs', 'OAuth', 'Webhooks'],
      preview: 'Illustrative architecture',
    }],
  },
] as const

export type Room = typeof rooms[number]
export type Work = Room['work'][number]
