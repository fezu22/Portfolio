import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { prefersReducedMotion } from './lib/motion'

// Lets CSS hand its fallback animations over to GSAP once JS is running
if (!prefersReducedMotion()) document.documentElement.classList.add('js-motion')

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
