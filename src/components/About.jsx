import { useRef } from 'react'
import { about } from '../data/content'
import { gsap, revealOnScroll, splitReveal, useGsap } from '../lib/motion'
import SectionHeading from './SectionHeading'

export default function About() {
  const scope = useRef(null)

  useGsap(scope, (reduced) => {
    if (reduced) return
    const q = gsap.utils.selector(scope)

    revealOnScroll(q('[data-reveal]'), scope.current, { y: 20 })
    splitReveal(q('#about-title')[0], { stagger: 0.05 })
    q('[data-para]').forEach((p) => splitReveal(p, { stagger: 0.012, duration: 0.7, yPercent: 80 }))

    // Fact rows slide in from the right, one after another
    revealOnScroll(q('[data-fact]'), q('[data-facts]')[0], { x: 40, y: 0, stagger: 0.1 })

    // Ledger rows wipe open, their numbers scrambling as they land
    q('[data-highlight]').forEach((row, i) => {
      const tl = gsap.timeline({ scrollTrigger: { trigger: row, start: 'top 88%', once: true } })
      tl.from(row, { clipPath: 'inset(0 100% 0 0)', autoAlpha: 0, duration: 0.9, delay: i * 0.08 })
        .from(row.querySelector('[data-num]'), {
          scrambleText: { text: `0${i + 1}`, chars: '0123456789', speed: 0.4 },
          duration: 0.8,
        }, '-=0.5')
    })

    // The whole fact sheet drifts a little slower than the page
    gsap.to(q('[data-facts]'), {
      yPercent: -8,
      ease: 'none',
      scrollTrigger: { trigger: scope.current, start: 'top bottom', end: 'bottom top', scrub: 0.8 },
    })
  })

  return (
    <section id="about" ref={scope} aria-labelledby="about-title" className="page-x bg-paper py-28 md:py-40">
      <div className="mx-auto grid max-w-page gap-14 md:grid-cols-12 md:gap-12">
        <div className="md:col-span-7">
          <SectionHeading id="about-title" index="01" eyebrow={about.eyebrow} lines={about.heading} />

          <div className="max-w-2xl space-y-5 text-lg leading-relaxed text-muted">
            {about.paragraphs.map((p, i) => (
              <p key={p} data-para className={i === 0 ? 'text-ink' : ''}>{p}</p>
            ))}
          </div>
        </div>

        {/* Fact sheet */}
        <aside className="md:col-span-5 md:pt-24">
          <dl className="rounded-2xl border border-ink/10 bg-card" data-facts>
            {about.facts.map((f, i) => (
              <div
                key={f.label}
                data-fact
                className={`flex items-baseline justify-between gap-4 px-6 py-5 ${i ? 'border-t border-ink/10' : ''}`}
              >
                <dt className="eyebrow text-muted">{f.label}</dt>
                <dd className="text-right font-display text-xl font-semibold tracking-tight text-ink">{f.value}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </div>

      {/* What I do: ledger rows rather than cards */}
      <div className="mx-auto mt-20 max-w-page md:mt-28">
        <p className="eyebrow mb-6 text-muted" data-reveal>What I'm hired for</p>
        <ol className="grid list-none border-t border-ink sm:grid-cols-2 lg:grid-cols-4">
          {about.highlights.map((h, i) => (
            <li
              key={h.title}
              data-highlight
              className="group border-b border-ink/15 py-8 sm:px-6 sm:[&:nth-child(odd)]:pl-0 lg:border-b-0 lg:border-r lg:px-6 lg:first:pl-0 lg:last:border-r-0"
            >
              <span data-num className="mb-6 block font-mono text-sm text-cobalt">0{i + 1}</span>
              <h3 className="mb-3 font-display text-xl font-semibold leading-snug tracking-tight text-ink">{h.title}</h3>
              <p className="text-[15px] leading-relaxed text-muted">{h.desc}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
