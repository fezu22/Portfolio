import { useRef } from 'react'
import { experience } from '../data/experience'
import { gsap, revealOnScroll, splitReveal, useGsap } from '../lib/motion'
import SectionHeading from './SectionHeading'

export default function Experience() {
  const scope = useRef(null)

  useGsap(scope, (reduced) => {
    if (reduced) return
    const q = gsap.utils.selector(scope)
    revealOnScroll(q('[data-reveal]'), scope.current, { y: 20 })
    splitReveal(q('#experience-title')[0], { stagger: 0.05 })
    revealOnScroll(q('[data-job]'), q('[data-jobs]')[0], { y: 28, stagger: 0.1 })
  })

  return (
    <section id="experience" ref={scope} aria-labelledby="experience-title" className="page-x border-t border-ink/10 bg-paper py-28 md:py-40">
      <div className="mx-auto max-w-page">
        <SectionHeading id="experience-title" index="02" eyebrow="Experience" lines={['Where I have worked.']} />
        <ol data-jobs className="list-none border-t border-ink">
          {experience.map((job) => (
            <li key={job.role} data-job className="grid gap-4 border-b border-ink/15 py-8 md:grid-cols-12 md:gap-8">
              <p className="font-mono text-sm text-cobalt md:col-span-3 md:pt-1">{job.period}</p>
              <div className="md:col-span-4">
                <h3 className="font-display text-xl font-semibold leading-snug tracking-tight text-ink">{job.role}</h3>
                <p className="mt-1 text-muted">{job.org}</p>
              </div>
              <ul className="list-none space-y-2 md:col-span-5">
                {job.points.map((pt) => (
                  <li key={pt} className="text-[15px] leading-relaxed text-muted">{pt}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
