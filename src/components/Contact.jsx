import { useRef } from 'react'
import { contact } from '../data/content'
import { links, profile, socials } from '../data/profile'
import { gsap, magnetic, revealOnScroll, splitReveal, useGsap } from '../lib/motion'

// Text on cobalt stays pure white: anything dimmer drops below 4.5:1.
export default function Contact() {
  const scope = useRef(null)

  useGsap(scope, (reduced) => {
    if (reduced) return
    const q = gsap.utils.selector(scope)

    revealOnScroll(q('[data-reveal]'), scope.current, { y: 24 })
    splitReveal(q('#contact-title')[0], { type: 'chars', stagger: 0.018, duration: 0.8 })

    // Underline draws itself when the address arrives
    gsap.from(q('[data-underline]'), {
      drawSVG: '0%',
      duration: 1,
      scrollTrigger: { trigger: q('[data-email]')[0], start: 'top 85%', once: true },
    })

    // Address scrambles back into place on hover
    const email = q('[data-email-text]')[0]
    const emailLink = email?.closest('a')
    const onEnter = () =>
      gsap.to(email, {
        duration: 0.6,
        scrambleText: { text: profile.email, chars: 'lowerCase', speed: 0.6, revealDelay: 0.1 },
      })
    emailLink?.addEventListener('pointerenter', onEnter)

    q('[data-magnetic]').forEach((el) => magnetic(el, 0.2))

    // Grid behind the section drifts upward as you scroll through it
    gsap.to(q('[data-grid]'), {
      yPercent: -12,
      ease: 'none',
      scrollTrigger: { trigger: scope.current, start: 'top bottom', end: 'bottom top', scrub: 0.8 },
    })

    // Link rows fan in
    revealOnScroll(q('[data-social]'), q('[data-socials]')[0], { y: 36, stagger: 0.09 })

    return () => {
      emailLink?.removeEventListener('pointerenter', onEnter)
      // gsap reverts styles but not text, so restore the address itself
      if (email) email.textContent = profile.email
    }
  })

  return (
    <section
      id="contact"
      ref={scope}
      aria-labelledby="contact-title"
      className="page-x relative overflow-hidden bg-cobalt py-28 text-white md:py-40"
    >
      <div
        data-grid
        className="pointer-events-none absolute inset-0 opacity-[0.12]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
          maskImage: 'radial-gradient(ellipse at 80% 0%, black, transparent 70%)',
          WebkitMaskImage: 'radial-gradient(ellipse at 80% 0%, black, transparent 70%)',
        }}
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-page">
        <p className="eyebrow mb-5 flex items-center gap-3" data-reveal>
          <span>04</span>
          <span className="h-px w-8 bg-white/50" aria-hidden="true" />
          {contact.eyebrow}
        </p>
        <h2
          id="contact-title"
          className="mb-6 max-w-4xl font-display font-bold leading-[1.02] tracking-[-0.03em] text-[clamp(2.25rem,6vw,4.5rem)]"
        >
          {contact.heading.join(' ')}
        </h2>
        <p className="mb-12 max-w-xl text-lg leading-relaxed" data-reveal>
          {contact.intro}
        </p>

        <div data-email className="mb-16" data-reveal>
          <a
            href={links.email}
            data-magnetic
            className="group inline-flex max-w-full flex-col font-display font-semibold tracking-tight text-white no-underline"
          >
            <span className="inline-flex items-center gap-3 text-[clamp(1.15rem,3.6vw,2.5rem)]">
              <span data-email-text className="break-all">{profile.email}</span>
              <span className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" aria-hidden="true">↗</span>
            </span>
            <svg className="mt-1 h-2 w-full" viewBox="0 0 600 8" preserveAspectRatio="none" aria-hidden="true">
              <path data-underline d="M2 5 Q 150 1, 300 5 T 598 4" fill="none" stroke="#FFD23F" strokeWidth="3" strokeLinecap="round" />
            </svg>
          </a>
        </div>

        <ul data-socials className="grid list-none border-t border-white/30 sm:grid-cols-2 lg:grid-cols-4">
          {socials.map((s) => {
            const external = s.label !== 'Email'
            return (
              <li
                key={s.label}
                data-social
                className="border-b border-white/30 sm:[&:nth-child(odd)]:border-r lg:border-b-0 lg:border-r lg:last:border-r-0"
              >
                <a
                  href={s.href}
                  target={external ? '_blank' : undefined}
                  rel={external ? 'noreferrer' : undefined}
                  className="group flex h-full items-start justify-between gap-4 py-6 text-white no-underline sm:px-6 lg:first:pl-0"
                >
                  <span className="min-w-0">
                    <span className="mb-1 block font-display text-xl font-semibold">{s.label}</span>
                    <span className="block break-all font-mono text-[13px]">{s.display}</span>
                  </span>
                  <span className="transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true">→</span>
                </a>
              </li>
            )
          })}
        </ul>

        {contact.responseNote && <p className="mt-10 font-mono text-sm" data-reveal>{contact.responseNote}</p>}
      </div>
    </section>
  )
}
