import { useRef } from 'react'
import { domains, hero } from '../data/content'
import { profile } from '../data/profile'
import { asset } from '../lib/asset'
import {
  Draggable,
  INTRO_SECONDS,
  SplitText,
  gsap,
  introPlays,
  magnetic,
  useGsap,
  velocityMarquee,
} from '../lib/motion'

function Receipt() {
  const rows = [
    ...hero.stats.map((s) => ({ label: s.label, value: s.value, suffix: s.suffix, count: true })),
    { label: 'Based in', value: profile.location },
    { label: 'Status', value: 'Available' },
  ]
  return (
    <div
      data-hero="receipt"
      data-cursor-grow
      className="relative w-full max-w-[300px] cursor-grab rounded-xl bg-card p-5 font-mono text-[13px] text-ink shadow-[0_24px_60px_-20px_rgba(17,19,24,0.35)] ring-1 ring-ink/10 active:cursor-grabbing"
    >
      <div className="mb-3 flex items-center justify-between text-[11px] uppercase tracking-[0.14em] text-muted">
        <span>Profile</span>
        <span>{profile.initials}</span>
      </div>
      <div className="mb-3 border-t border-dashed border-ink/25" />
      <dl className="space-y-2">
        {rows.map((r) => (
          <div key={r.label} className="flex items-baseline gap-2">
            <dt className="text-muted">{r.label}</dt>
            <span className="flex-1 translate-y-[-3px] border-b border-dotted border-ink/25" aria-hidden="true" />
            <dd className="font-medium">
              {r.count ? (
                <>
                  <span data-count={r.value}>{r.value}</span>
                  {r.suffix}
                </>
              ) : (
                r.value
              )}
            </dd>
          </div>
        ))}
      </dl>
      <div className="mt-3 border-t border-dashed border-ink/25 pt-3 text-center text-[11px] uppercase tracking-[0.14em] text-muted">
        Drag me
      </div>
    </div>
  )
}

export default function Hero() {
  const scope = useRef(null)

  useGsap(scope, (reduced) => {
    const q = gsap.utils.selector(scope)

    // Text, numbers and the highlighter are rendered in their final state already,
    // so reduced motion simply leaves everything as the markup has it.
    if (reduced) return

    const counters = q('[data-count]').map((el) => {
      const state = { v: 0 }
      el.textContent = '0'
      return { el, target: Number(el.dataset.count), state }
    })

    // Masked character reveal for the headline, word reveal for the rest
    const title = SplitText.create(q('[data-hero="title"]'), { type: 'chars,words', mask: 'chars' })
    const tagline = SplitText.create(q('[data-hero="tagline"]'), { type: 'words', mask: 'words' })

    const tl = gsap.timeline({ delay: introPlays ? INTRO_SECONDS * 0.75 : 0.15 })

    tl.from('[data-hero="badge"]', { yPercent: 60, autoAlpha: 0, duration: 0.7, stagger: 0.08 })
      .from(title.chars, { yPercent: 120, autoAlpha: 0, duration: 0.8, stagger: { each: 0.012, from: 'start' } }, '-=0.35')
      .fromTo('[data-hero="title"] .marker', { '--marker': 0 }, { '--marker': 1, duration: 0.7, ease: 'power2.inOut' }, '-=0.5')
      .from(tagline.words, { yPercent: 80, autoAlpha: 0, duration: 0.6, stagger: 0.015 }, '-=0.6')
      .from('[data-hero="cta"] > *', { y: 24, autoAlpha: 0, scale: 0.94, duration: 0.6, stagger: 0.1 }, '-=0.45')
      .from('[data-hero="photo"]', { yPercent: 12, autoAlpha: 0, scale: 0.92, rotate: -3, duration: 1.2 }, 0.1)
      .from('[data-hero="grid"]', { autoAlpha: 0, duration: 1.2 }, '<')
      .from('[data-hero="receipt"]', { y: 60, autoAlpha: 0, rotate: -8, duration: 0.9, ease: 'back.out(1.4)' }, '-=0.7')

    counters.forEach(({ el, target, state }) => {
      tl.to(state, {
        v: target,
        duration: 1.5,
        ease: 'power2.out',
        onUpdate: () => { el.textContent = Math.round(state.v) },
      }, '-=0.6')
    })

    // Background tabs pause requestAnimationFrame; never leave the hero half-hidden
    const failsafe = setTimeout(() => tl.progress(1), (INTRO_SECONDS + 5) * 1000)

    // Idle float on the photo, and a drag-anywhere receipt with inertia
    gsap.to('[data-hero="photo"]', { y: -14, duration: 3, ease: 'sine.inOut', repeat: -1, yoyo: true, delay: 2 })
    Draggable.create(q('[data-hero="receipt"]'), {
      type: 'x,y',
      bounds: scope.current,
      inertia: true,
      edgeResistance: 0.7,
      onPress() { gsap.to(this.target, { scale: 1.04, rotate: 1.5, duration: 0.25 }) },
      onRelease() { gsap.to(this.target, { scale: 1, rotate: 0, duration: 0.4 }) },
    })

    q('[data-magnetic]').forEach((el) => magnetic(el))
    velocityMarquee(q('[data-ticker]')[0], { speed: 42 })

    // Hero drifts away as the next section arrives
    gsap.to('[data-hero="text"]', {
      yPercent: -14,
      autoAlpha: 0.15,
      ease: 'none',
      scrollTrigger: { trigger: scope.current, start: 'top top', end: 'bottom 40%', scrub: 0.6 },
    })

    return () => {
      clearTimeout(failsafe)
      // gsap's revert restores styles but not text, so put the real numbers back
      counters.forEach(({ el, target }) => { el.textContent = target })
    }
  })

  const { before, mark, after } = hero.headline

  return (
    <section id="home" ref={scope} className="relative overflow-hidden bg-paper pt-28 md:pt-36">
      <div className="ruled pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" aria-hidden="true" />

      <div className="page-x relative mx-auto grid max-w-page items-center gap-14 pb-20 md:grid-cols-12 md:gap-10 md:pb-28">
        <div className="md:col-span-7" data-hero="text">
          <p data-hero="badge" className="eyebrow mb-6 inline-flex items-center gap-2 rounded-full border border-ink/15 bg-card px-3 py-1.5 text-ink">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cobalt opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-cobalt" />
            </span>
            {hero.badge}
          </p>

          <p data-hero="badge" className="mb-4 font-mono text-sm text-muted">
            {profile.name} — {profile.role}
          </p>

          <h1
            data-hero="title"
            className="mb-7 font-display font-bold leading-[1.02] tracking-[-0.035em] text-ink text-[clamp(2.4rem,6.2vw,5rem)]"
          >
            {before}
            <span className="marker">{mark}</span>
            {after}
          </h1>

          <p data-hero="tagline" className="mb-10 max-w-xl text-lg leading-relaxed text-muted md:text-xl">
            {hero.tagline}
          </p>

          <div data-hero="cta" className="flex flex-wrap gap-3">
            <a href="#projects" data-magnetic className="btn-primary">
              See my work <span aria-hidden="true">→</span>
            </a>
            <a href="#contact" data-magnetic className="btn-ghost">Start a project</a>
          </div>
        </div>

        {/* Photo on a cobalt card, receipt overlapping on wide screens */}
        <div className="md:col-span-5">
          <div className="relative mx-auto w-full max-w-[420px]">
            <div data-hero="photo" className="relative aspect-[4/5] overflow-hidden rounded-[28px] bg-cobalt" data-speed="0.92">
              <div
                data-hero="grid"
                className="absolute inset-0 opacity-30"
                style={{
                  backgroundImage:
                    'linear-gradient(rgba(255,255,255,0.18) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.18) 1px, transparent 1px)',
                  backgroundSize: '32px 32px',
                }}
                aria-hidden="true"
              />
              <img
                src={asset('profile.png')}
                alt={`Portrait of ${profile.name}`}
                width="420"
                height="525"
                fetchpriority="high"
                className="absolute inset-x-0 bottom-0 h-[92%] w-full object-contain object-bottom"
              />
            </div>
            <div className="mt-5 flex justify-center md:absolute md:-bottom-10 md:-left-16 md:mt-0 md:block">
              <Receipt />
            </div>
          </div>
        </div>
      </div>

      {/* Domain ticker */}
      <div className="relative overflow-hidden border-y border-ink bg-ink py-4 text-paper">
        <ul data-ticker className="ticker-track flex w-max list-none" aria-label="What I build">
          {[0, 1].map((copy) =>
            domains.map((d) => (
              <li
                key={`${copy}-${d}`}
                aria-hidden={copy === 1 ? 'true' : undefined}
                className="flex items-center gap-6 pr-6 font-display text-lg font-medium md:text-xl"
              >
                {d}
                <span className="text-marker" aria-hidden="true">✦</span>
              </li>
            )),
          )}
        </ul>
      </div>
    </section>
  )
}
