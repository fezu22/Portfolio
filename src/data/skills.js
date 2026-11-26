// cat indexes into SKILL_GROUPS. xf/yf place each node in the desktop constellation (0–1).
export const SKILL_GROUPS = [
  { name: 'Frontend', color: '#8FA6FF' },
  { name: 'Backend', color: '#FFD23F' },
  { name: 'Data & services', color: '#7FE0C2' },
  { name: 'Domain', color: '#FF9B85' },
]

export const SKILLS = [
  { label: 'React', cat: 0, xf: 0.20, yf: 0.30 },
  { label: 'Next.js', cat: 0, xf: 0.32, yf: 0.14 },
  { label: 'React Native', cat: 0, xf: 0.08, yf: 0.44 },
  { label: 'Flutter', cat: 0, xf: 0.16, yf: 0.12 },
  { label: 'JavaScript', cat: 0, xf: 0.30, yf: 0.44 },
  { label: 'TypeScript', cat: 0, xf: 0.06, yf: 0.22 },
  { label: 'Tailwind CSS', cat: 0, xf: 0.20, yf: 0.58 },
  { label: 'HTML / CSS', cat: 0, xf: 0.42, yf: 0.28 },

  { label: 'Node.js', cat: 1, xf: 0.60, yf: 0.30 },
  { label: 'Express', cat: 1, xf: 0.74, yf: 0.18 },
  { label: 'Laravel', cat: 1, xf: 0.90, yf: 0.28 },
  { label: 'Python', cat: 1, xf: 0.58, yf: 0.12 },
  { label: 'REST APIs', cat: 1, xf: 0.76, yf: 0.40 },

  { label: 'MongoDB', cat: 2, xf: 0.62, yf: 0.56 },
  { label: 'Firebase', cat: 2, xf: 0.90, yf: 0.52 },
  { label: 'Supabase', cat: 2, xf: 0.80, yf: 0.66 },
  { label: 'PostgreSQL', cat: 2, xf: 0.50, yf: 0.68 },

  { label: 'Inventory systems', cat: 3, xf: 0.32, yf: 0.76 },
  { label: 'POS & billing', cat: 3, xf: 0.14, yf: 0.82 },
  { label: 'CRM', cat: 3, xf: 0.46, yf: 0.88 },
  { label: 'Payments', cat: 3, xf: 0.66, yf: 0.84 },
  { label: 'E-commerce', cat: 3, xf: 0.86, yf: 0.84 },
]

// Pairs of indexes into SKILLS
export const SKILL_EDGES = [
  [0, 1], [0, 2], [0, 4], [0, 6], [1, 4], [2, 3], [3, 5], [4, 5], [4, 7], [6, 7],
  [8, 9], [8, 11], [8, 12], [9, 12], [10, 12], [11, 9],
  [13, 14], [13, 16], [14, 15], [15, 16],
  [17, 18], [17, 19], [19, 20], [20, 21], [18, 20],
  [0, 8], [7, 8], [8, 13], [12, 14], [10, 16], [12, 15],
  [6, 17], [16, 17], [13, 19], [15, 21], [2, 18], [16, 20],
]
