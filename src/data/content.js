import { profile } from './profile'

export const hero = {
  badge: 'Available for Work',
  // Rendered as: before + <highlighted>mark</highlighted> + after
  headline: {
    before: 'I build business software that runs on the ',
    mark: 'shop floor',
    after: ', not in a slide deck.',
  },
  tagline:
    'Custom web and mobile apps for inventory, sales, invoices, customer accounts and online stores.',
  stats: [
    { value: profile.yearsExperience, suffix: '+', label: 'Years experience' },
    { value: profile.projectsDelivered, suffix: '+', label: 'Projects delivered' },
  ],
}

// Scrolling strip under the hero
export const domains = [
  'Inventory', 'POS & billing', 'Invoices', 'Customer khata', 'Staff roles', 'Reports',
  'E-commerce', 'Payments', 'iOS', 'Android',
]

export const about = {
  eyebrow: 'About',
  heading: ['Six years of shipping', 'software businesses run on.'],
  facts: [
    { label: 'Experience', value: `${profile.yearsExperience}+ years` },
    { label: 'Projects delivered', value: `${profile.projectsDelivered}+` },
    { label: 'Based in', value: profile.location },
    { label: 'Works with', value: 'Clients worldwide' },
  ],
  paragraphs: [
    `I'm ${profile.name}, a web and mobile app developer. Over ${profile.yearsExperience}+ years I've delivered ${profile.projectsDelivered}+ client projects outside Upwork — some on my own, some as part of a team.`,
    'I handle the whole job: planning, design, frontend, backend, testing and deployment.',
    "My strongest work is business management systems — inventory, sales and invoices, customer accounts, staff roles and reports. I also build e-commerce stores and iOS and Android apps.",
  ],
  location: `Based in ${profile.location} · Working with clients worldwide`,
  highlights: [
    { title: 'Inventory & POS systems', desc: 'Stock by batch and supplier, billing, returns, khata ledgers and daily reports.' },
    { title: 'E-commerce & payments', desc: 'Online stores with catalogues, carts, checkout and payment integration.' },
    { title: 'iOS & Android apps', desc: 'Cross-platform mobile apps with React Native and Flutter.' },
    { title: 'Fixing and extending existing apps', desc: 'Picking up a codebase someone else started, fixing what is broken and adding what is missing.' },
  ],
}

export const contact = {
  eyebrow: "Let's talk",
  heading: ['Have a system that needs', 'building or fixing?'],
  intro: 'Tell me what your business needs to track and I will tell you how I would build it.',
  cta: 'Email me',
  // Only promise what you can keep. Set to '' to hide.
  responseNote: 'I reply to every message within 2 working days.',
}
