import { useRef, useState } from 'react'
import { INTRO_SECONDS, gsap, introPlays, useGsap } from '../lib/motion'
import { profile } from '../data/profile'

const PANELS = 5

/**
 * Curtain that counts to 100 and splits apart. It is aria-hidden and removed from
 * the DOM when finished, so the page content underneath is always the real content.
 */
export default function Intro() {
  const scope = useRef(null)
  const [done, setDone] = useState(!introPlays)

  useGsap(scope, (reduced) => {
    if (!introPlays || reduced) {
      setDone(true)
      return
    }

    document.body.style.overflow = 'hidden'
    const counter = { v: 0 }
    const out = () => {
      document.body.style.overflow = ''
      setDone(true)
    }

    const tl = gsap.timeline({ onComplete: out })
    tl.from('[data-intro="name"]', { yPercent: 120, autoAlpha: 0, duration: 0.8 })
      .to(counter, {
        v: 100,
        duration: 1.1,
        ease: 'power2.inOut',
        onUpdate: () => {
          const el = scope.current?.querySelector('[data-intro="count"]')
          if (el) el.textContent = String(Math.round(counter.v)).padStart(3, '0')
        },
      }, 0.1)
      .to('[data-intro="bar"]', { scaleX: 1, duration: 1.1, ease: 'power2.inOut' }, 0.1)
      .to('[data-intro="name"], [data-intro="count"], [data-intro="bar"]', {
        autoAlpha: 0,
        y: -24,
        duration: 0.4,
        ease: 'power2.in',
      })
      .to('[data-intro="panel"]', {
        yPercent: -100,
        duration: 0.8,
        stagger: 0.07,
        ease: 'power3.inOut',
      }, '-=0.1')

    // Never trap the page if a tween is interrupted
    const failsafe = setTimeout(out, (INTRO_SECONDS + 2) * 1000)
    return () => {
      clearTimeout(failsafe)
      document.body.style.overflow = ''
    }
  })

  if (done) return null

  return (
    <div ref={scope} className="fixed inset-0 z-[90] grid place-items-center" aria-hidden="true">
      <div className="absolute inset-0 flex">
        {Array.from({ length: PANELS }, (_, i) => (
          <span key={i} data-intro="panel" className="h-full flex-1 bg-ink" />
        ))}
      </div>

      <div className="relative flex flex-col items-center gap-5 px-6 text-center">
        <span data-intro="name" className="block overflow-hidden font-display text-2xl font-bold tracking-tight text-paper md:text-4xl">
          {profile.name}
        </span>
        <span data-intro="bar" className="block h-px w-40 origin-left scale-x-0 bg-marker md:w-64" />
        <span data-intro="count" className="font-mono text-sm text-muted-dark">000</span>
      </div>
    </div>
  )
}
