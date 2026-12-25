import { asset } from '../lib/asset'

// Project cards render in this order.
// `image`: path under public/. If the file is missing the card shows a neutral placeholder.
// `live` / `code`: leave null when there is no public URL — the button is then not rendered.
// `status`: optional short label, e.g. 'Prototype'. Leave null to hide.
export const projects = [
  {
    title: 'Textile Wholesale Management System',
    context: 'Built for a textile wholesale business',
    summary:
      'Billing with discounts, held bills, partial deliveries and customer returns; stock by supplier and batch; supplier ledgers, cheque tracking, shop expenses and sales reports. The demo is a browser prototype with sample data.',
    stack: ['React', 'Node.js', 'MongoDB'],
    image: 'projects/textile-wholesale.jpg',
    live: asset('demos/kapra-khata/index.html'),
    code: 'https://github.com/fezu22/kapra-khata-demo',
    status: null,
  },
  {
    title: 'Electroniki: Electronics Retail Platform',
    context: 'Used by 20+ electronics shops',
    summary:
      'Sales, collections and dues dashboard; billing, receipts and installment plans; customer khata, audited returns, reorder levels, bank accounts and user access control. Gemini reads supplier invoices and drafts the stock entry.',
    stack: ['React', 'Node.js', 'MongoDB', 'Gemini API'],
    image: 'projects/electronics-shop.jpg',
    live: null,
    code: null,
    status: null,
  },
  {
    title: 'Textile Stock & Khata Tracker',
    context: 'Built for a textile trading business',
    summary:
      'Customer and supplier khata, mill stock orders, inventory by shade and quantity, receivable/payable dashboard, low-stock alerts, activity log and cloud backup.',
    stack: ['React', 'Node.js', 'MongoDB'],
    image: 'projects/textile-khata.jpg',
    live: null,
    code: null,
    status: null,
  },
  {
    title: 'FixerHub',
    summary:
      'Local services marketplace with instant jobs, a live map, AI gig generator, subscriptions, worker portfolios, real-time bookings and push notifications. Installable as a PWA.',
    stack: ['React Native', 'Node.js', 'Socket.IO', 'Firebase', 'MongoDB'],
    image: 'projects/fixerhub.png',
    live: null,
    code: null,
    status: null,
  },
  {
    title: 'LeadScout',
    summary:
      'Finds businesses without websites through the Google Places API, extracts contact details, sends WhatsApp messages and lets Gemini handle replies. Dashboard with recurring scans.',
    stack: ['n8n', 'React', 'Node.js', 'Google Places API'],
    image: 'projects/leadscout.jpg',
    live: null,
    code: null,
    status: null,
  },
  {
    title: 'DevScan AI',
    summary:
      'Scans code for security issues and quality scores, with 3D visualisation, charts, exportable reports and an authenticated dashboard.',
    stack: ['React', 'Express', 'Firebase', 'Three.js'],
    image: 'projects/devscan-ai.jpg',
    live: null,
    code: null,
    status: null,
  },
  {
    title: 'Monkey VPN',
    summary:
      'A gamified VPN app with a jungle theme: animated mascot, server territories, speed tests, kill switch and multi-hop. Web app, React Native app and Go backend.',
    stack: ['React', 'React Native', 'Go'],
    image: 'projects/monkey-vpn.png',
    live: null,
    code: null,
    status: null,
  },
  {
    title: 'Prompt Loop Wizard',
    summary:
      'Asks about your project step by step, or through a Gemini-powered chat, then writes a complete build prompt for tools such as Claude, Cursor and v0.',
    stack: ['Next.js', 'Tailwind CSS', 'Gemini API'],
    image: 'projects/prompt-wizard.jpg',
    live: null,
    code: 'https://github.com/fezu22/Prompt-loop-wizard',
    status: null,
  },
]
