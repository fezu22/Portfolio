// Files in public/ must be prefixed with Vite's base ('/Portfolio/' on GitHub Pages).
export const asset = (path) => `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`
