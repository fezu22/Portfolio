import { useState, useEffect, useRef } from 'react'
import { links, profile } from '../data/profile'
import { INTRO_SECONDS, ScrollTrigger, gsap, introPlays, magnetic, useGsap } from '../lib/motion'

const navLinks = ['About', 'Projects', 'Skills', 'Contact']

export default function Navbar() {
  const scope = useRef(null)
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  // ScrollTrigger's callback outlives this render, so it reads the menu from a ref
  const menuOpenRef = useRef(false)
  menuOpenRef.current = menuOpen

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useGsap(scope, (reduced) => {
    if (reduced) return
    const q = gsap.utils.selector(scope)

    gsap.from(q('[data-nav]'), {
      y: -20,
      autoAlpha: 0,
      duration: 0.7,
      stagger: 0.06,
      delay: introPlays ? INTRO_SECONDS * 0.8 : 0.1,
    })

    q('[data-magnetic]').forEach((el) => magnetic(el, 0.25))

    // Tuck the bar away when scrolling down, bring it back on the way up
    ScrollTrigger.create({
      start: 'top -120',
      end: 'max',
      onUpdate: (self) => {
        const hide = self.direction === 1 && !menuOpenRef.current
        gsap.to(scope.current, { yPercent: hide ? -100 : 0, duration: 0.45, overwrite: true })
      },
      onLeaveBack: () => gsap.to(scope.current, { yPercent: 0, duration: 0.3, overwrite: true }),
    })
  })

  const solid = scrolled || menuOpen

  return (
    <nav
      ref={scope}
      aria-label="Main"
      className={`fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color] duration-300 ${
        solid ? 'bg-paper/90 backdrop-blur-md border-ink/10' : 'bg-transparent border-transparent'
      }`}
    >
      <div className="page-x mx-auto flex h-16 max-w-page items-center justify-between">
        <a href="#home" data-nav className="flex items-center gap-2.5 no-underline" aria-label={`${profile.name}, back to top`}>
          <span className="grid h-8 w-8 place-items-center rounded-md bg-ink font-display text-sm font-bold text-marker">
            F
          </span>
          <span className="font-display text-[15px] font-semibold tracking-tight text-ink">Faraz Khalil</span>
        </a>

        <ul data-nav className="hidden items-center gap-8 md:flex list-none">
          {navLinks.map((link) => (
            <li key={link}>
              <a
                href={`#${link.toLowerCase()}`}
                className="text-sm font-medium text-muted no-underline transition-colors hover:text-ink"
              >
                {link}
              </a>
            </li>
          ))}
        </ul>

        <div data-nav className="hidden items-center gap-5 md:flex">
          <a href={links.github} target="_blank" rel="noreferrer" className="text-sm font-medium text-muted no-underline hover:text-ink">
            GitHub
          </a>
          <a href="#contact" data-magnetic className="btn-primary !px-5 !py-2.5">Hire me</a>
        </div>

        <button
          data-nav
          className="flex flex-col gap-1.5 p-2 md:hidden"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
        >
          <span className={`block h-0.5 w-6 bg-ink transition-transform duration-300 ${menuOpen ? 'translate-y-2 rotate-45' : ''}`} />
          <span className={`block h-0.5 w-6 bg-ink transition-opacity duration-300 ${menuOpen ? 'opacity-0' : ''}`} />
          <span className={`block h-0.5 w-6 bg-ink transition-transform duration-300 ${menuOpen ? '-translate-y-2 -rotate-45' : ''}`} />
        </button>
      </div>

      {menuOpen && (
        <div id="mobile-menu" className="page-x border-t border-ink/10 bg-paper py-6 md:hidden">
          <ul className="flex flex-col gap-4 list-none">
            {navLinks.map((link) => (
              <li key={link}>
                <a
                  href={`#${link.toLowerCase()}`}
                  onClick={() => setMenuOpen(false)}
                  className="font-display text-2xl font-semibold text-ink no-underline"
                >
                  {link}
                </a>
              </li>
            ))}
          </ul>
          <a href="#contact" onClick={() => setMenuOpen(false)} className="btn-primary mt-6">Hire me</a>
        </div>
      )}
    </nav>
  )
}
