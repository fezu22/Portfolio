import { useRef, useState } from 'react'
import { projects } from '../data/projects'
import { asset } from '../lib/asset'
import { ScrollTrigger, gsap, revealOnScroll, splitReveal, tilt, useGsap } from '../lib/motion'
import SectionHeading from './SectionHeading'

function ProjectImage({ src, title }) {
  const [missing, setMissing] = useState(!src)

  if (missing) {
    return (
      <div
        className="ruled relative flex h-full w-full flex-col items-center justify-center gap-3 bg-paper"
        role="img"
        aria-label={`${title} — screenshots upload soon`}
      >
        <span className="grid h-11 w-11 place-items-center rounded-full bg-cobalt/10 text-cobalt" aria-hidden="true">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="4" width="18" height="16" rx="2.5" />
            <circle cx="8.5" cy="9.5" r="1.6" />
            <path d="M3.5 16.5 9 11.5l3.5 3 2.5-2 5.5 4.5" />
          </svg>
        </span>
        <span className="font-display text-base font-semibold tracking-tight text-ink">Upload soon</span>
        <span className="eyebrow !text-[10px] text-muted">Screenshots on the way</span>
      </div>
    )
  }

  return (
    <img
      src={asset(src)}
      alt={`Screenshot of ${title}`}
      loading="lazy"
      decoding="async"
      onError={() => setMissing(true)}
      data-shot
      className="h-[115%] w-full object-cover object-top"
    />
  )
}

export default function Projects() {
  const scope = useRef(null)

  useGsap(scope, (reduced) => {
    if (reduced) return
    const q = gsap.utils.selector(scope)

    revealOnScroll(q('[data-reveal]'), scope.current, { y: 20 })
    splitReveal(q('#projects-title')[0], { stagger: 0.05 })

    // Cards rise and rotate into place in batches
    const cards = q('[data-card]')
    gsap.set(cards, { autoAlpha: 0, y: 60, rotateX: -12, transformPerspective: 1000, transformOrigin: 'center top' })
    ScrollTrigger.batch(cards, {
      start: 'top 90%',
      once: true,
      onEnter: (batch) =>
        gsap.to(batch, { autoAlpha: 1, y: 0, rotateX: 0, duration: 1, stagger: 0.12, overwrite: true }),
    })

    // Each screenshot drifts inside its frame as the card passes
    q('[data-shot]').forEach((img) => {
      gsap.fromTo(
        img,
        { yPercent: -12 },
        {
          yPercent: 0,
          ease: 'none',
          scrollTrigger: { trigger: img.closest('[data-card]'), start: 'top bottom', end: 'bottom top', scrub: 0.5 },
        },
      )
    })

    if (window.matchMedia('(pointer: fine)').matches) {
      cards.forEach((card) => tilt(card, { max: 6 }))
    }

    // The whole grid leans with scroll speed
    const grid = q('[data-grid]')[0]
    ScrollTrigger.create({
      trigger: grid,
      start: 'top bottom',
      end: 'bottom top',
      onUpdate: (self) => {
        const v = gsap.utils.clamp(-6, 6, self.getVelocity() / 300)
        gsap.to(grid, { skewY: v * 0.12, duration: 0.5, overwrite: 'auto' })
      },
    })
  })

  return (
    <section id="projects" ref={scope} aria-labelledby="projects-title" className="page-x border-t border-ink/10 bg-paper py-28 md:py-40">
      <div className="mx-auto max-w-page">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading id="projects-title" index="02" eyebrow="Selected work" lines={['Things I have built', 'and shipped.']} className="!mb-0" />
          <p className="max-w-sm text-muted md:pb-2" data-reveal>
            Business systems first — the work I'm hired for most — then products and experiments.
          </p>
        </div>

        <ul data-grid className="mt-14 grid list-none grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 md:mt-16">
          {projects.map((p, i) => (
            <li
              key={p.title}
              data-card
              className="flex flex-col overflow-hidden rounded-2xl border border-ink/10 bg-card transition-[border-color,box-shadow] duration-300 hover:border-ink/30 hover:shadow-[0_20px_50px_-24px_rgba(17,19,24,0.35)]"
            >
              {/* Browser-chrome frame around the screenshot */}
              <div className="border-b border-ink/10">
                <div className="flex items-center gap-1.5 bg-paper px-4 py-2.5" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-ink/15" />
                  <span className="h-2.5 w-2.5 rounded-full bg-ink/15" />
                  <span className="h-2.5 w-2.5 rounded-full bg-ink/15" />
                </div>
                <div className="aspect-[16/10] overflow-hidden">
                  <ProjectImage src={p.image} title={p.title} />
                </div>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <div className="mb-3 flex items-center justify-between gap-3">
                  <span className="font-mono text-sm text-cobalt">{String(i + 1).padStart(2, '0')}</span>
                  {(p.context || p.status) && (
                    <span className="eyebrow text-right !text-[10px] text-muted">
                      {[p.context, p.status].filter(Boolean).join(' · ')}
                    </span>
                  )}
                </div>
                <h3 className="mb-2 font-display text-[1.35rem] font-semibold leading-snug tracking-tight text-ink">{p.title}</h3>
                <p className="mb-5 text-[15px] leading-relaxed text-muted">{p.summary}</p>

                <ul className="mb-6 flex list-none flex-wrap gap-1.5" aria-label="Tech stack">
                  {p.stack.map((t) => (
                    <li key={t} className="rounded-md bg-paper px-2.5 py-1 font-mono text-xs text-ink">
                      {t}
                    </li>
                  ))}
                </ul>

                {(p.live || p.code) && (
                  <div className="mt-auto flex gap-5 border-t border-ink/10 pt-4">
                    {p.live && (
                      <a href={p.live} target="_blank" rel="noreferrer" className="text-sm font-semibold text-cobalt no-underline hover:underline">
                        Live demo ↗
                      </a>
                    )}
                    {p.code && (
                      <a href={p.code} target="_blank" rel="noreferrer" className="text-sm font-semibold text-ink no-underline hover:underline">
                        Source code ↗
                      </a>
                    )}
                  </div>
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
