// Project cards render in this order.
// `image`: path under public/. If the file is missing the card shows a neutral placeholder.
// `live` / `code`: leave null when there is no public URL — the button is then not rendered.
// `status`: optional short label, e.g. 'Prototype'. Leave null to hide.
export const projects = [
  {
    title: 'Textile Wholesale Management System',
    context: 'Built for a textile wholesale business',
    summary:
      'Billing with discounts, held bills, partial deliveries and customer returns; stock by supplier and batch; supplier ledgers, cheque tracking, shop expenses and sales reports.',
    stack: ['React', 'Node.js', 'MongoDB'],
    image: 'projects/textile-wholesale.png',
    live: null,
    code: null,
    status: null,
  },
  {
    title: 'Electronics Shop Management System',
    context: 'Built for an electronics retail shop',
    summary:
      'Sales, collections and dues dashboard; billing, receipts and installment plans; customer khata, audited returns, reorder levels, bank accounts, daily opening/closing and user access control.',
    stack: ['React', 'Node.js', 'MongoDB'],
    image: 'projects/electronics-shop.png',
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
    image: 'projects/textile-khata.png',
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
    image: 'projects/leadscout.png',
    live: null,
    code: 'https://github.com/fezu22/Leads-Genrator',
    status: null,
  },
  {
    title: 'DevScan AI',
    summary:
      'Scans code for security issues and quality scores, with 3D visualisation, charts, exportable reports and an authenticated dashboard.',
    stack: ['React', 'Express', 'Firebase', 'Three.js'],
    image: 'projects/devscan-ai.jpg',
    live: null,
    code: 'https://github.com/fezu22/Devscan-ai',
    status: null,
  },
  {
    title: 'Monkey VPN',
    summary:
      'A gamified VPN app with a jungle theme: animated mascot, server territories, speed tests, kill switch and multi-hop. Web app, React Native app and Go backend.',
    stack: ['React', 'React Native', 'Go'],
    image: 'projects/monkey-vpn.png',
    live: 'https://fezu22.github.io/monkey-vpn/',
    code: 'https://github.com/fezu22/monkey-vpn',
    status: null,
  },
]
