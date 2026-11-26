// Single source of truth for personal details. Edit here, never in JSX.
export const profile = {
  name: 'Muhammad Faraz Khalil',
  shortName: 'Faraz',
  initials: 'MFK',
  role: 'Web & Mobile App Developer',
  location: 'Mingora, Pakistan',
  email: 'muhammadfarazkhalil94@gmail.com',
  yearsExperience: 6,
  projectsDelivered: 120,
}

export const links = {
  github: 'https://github.com/fezu22',
  linkedin: 'https://www.linkedin.com/in/faraz-khan-3358a8327',
  upwork: 'https://www.upwork.com/freelancers/~0191a794b18706812e',
  email: `mailto:${profile.email}`,
}

// Shown in Contact and Footer. `display` is what the visitor reads, so it
// must match `href`.
export const socials = [
  { label: 'Email', display: profile.email, href: links.email, desc: 'Best way to reach me' },
  { label: 'GitHub', display: 'github.com/fezu22', href: links.github, desc: 'Code and side projects' },
  { label: 'LinkedIn', display: 'linkedin.com/in/faraz-khan-3358a8327', href: links.linkedin, desc: 'Professional profile' },
  { label: 'Upwork', display: 'Upwork profile', href: links.upwork, desc: 'Hire me through Upwork' },
]
