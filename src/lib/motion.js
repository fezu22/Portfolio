import { useLayoutEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ScrollSmoother } from 'gsap/ScrollSmoother'
import { SplitText } from 'gsap/SplitText'
import { Draggable } from 'gsap/Draggable'
import { InertiaPlugin } from 'gsap/InertiaPlugin'
import { Observer } from 'gsap/Observer'
import { Flip } from 'gsap/Flip'
import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin'
import { ScrambleTextPlugin } from 'gsap/ScrambleTextPlugin'
import { MotionPathPlugin } from 'gsap/MotionPathPlugin'
import { CustomEase } from 'gsap/CustomEase'

gsap.registerPlugin(
  ScrollTrigger,
  ScrollSmoother,
  SplitText,
  Draggable,
  InertiaPlugin,
  Observer,
  Flip,
  DrawSVGPlugin,
  ScrambleTextPlugin,
  MotionPathPlugin,
  CustomEase,
)

CustomEase.create('swift', '0.16, 1, 0.3, 1')
gsap.defaults({ ease: 'swift', duration: 0.9 })

export { gsap, ScrollTrigger, ScrollSmoother, SplitText, Draggable, Observer, Flip }

// The intro curtain plays once per browser tab; Hero delays its own timeline to match.
export const INTRO_SECONDS = 2.1
export const introPlays = (() => {
  try {
    if (sessionStorage.getItem('intro-seen')) return false
    sessionStorage.setItem('intro-seen', '1')
    return true
  } catch {
    return true
  }
})()

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

/**
 * Runs `setup(reduced)` inside a gsap.context scoped to `scopeRef`, re-running when
 * the reduced-motion preference changes. Every tween, ScrollTrigger, SplitText and
 * Draggable it creates is reverted on unmount, restoring the original markup.
 */
export function useGsap(scopeRef, setup) {
  useLayoutEffect(() => {
    const mm = gsap.matchMedia()
    const ctx = gsap.context(() => {
      mm.add(
        { reduced: '(prefers-reduced-motion: reduce)', full: '(prefers-reduced-motion: no-preference)' },
        ({ conditions }) => setup(conditions.reduced),
      )
    }, scopeRef)
    return () => {
      mm.revert()
      ctx.revert()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
}

/** Fades `targets` up once when `trigger` scrolls into view. */
export function revealOnScroll(targets, trigger, vars = {}) {
  return gsap.from(targets, {
    autoAlpha: 0,
    y: 30,
    duration: 0.9,
    stagger: 0.08,
    ...vars,
    scrollTrigger: { trigger, start: 'top 85%', once: true },
  })
}

/**
 * Splits an element into masked words (or chars) and reveals them on scroll.
 *
 * Deliberately never splits into lines: line <div>s are measured once and do not
 * re-wrap when the web font finishes loading or the window is resized, which
 * strands words on their own line. Words and chars keep the browser's own wrapping.
 */
export function splitReveal(el, { type = 'words', trigger, start = 'top 82%', stagger = 0.045, ...vars } = {}) {
  if (!el) return null
  const chars = type === 'chars'
  const split = SplitText.create(el, { type: chars ? 'chars,words' : 'words', mask: type })
  gsap.from(chars ? split.chars : split.words, {
    yPercent: 110,
    autoAlpha: 0,
    duration: 0.9,
    stagger,
    ...vars,
    scrollTrigger: trigger === null ? undefined : { trigger: trigger ?? el, start, once: true },
  })
  return split
}

/** Pulls an element toward the pointer, then springs back on leave. */
export function magnetic(el, strength = 0.35) {
  const xTo = gsap.quickTo(el, 'x', { duration: 0.5, ease: 'power3' })
  const yTo = gsap.quickTo(el, 'y', { duration: 0.5, ease: 'power3' })
  const onMove = (e) => {
    const r = el.getBoundingClientRect()
    xTo((e.clientX - (r.left + r.width / 2)) * strength)
    yTo((e.clientY - (r.top + r.height / 2)) * strength)
  }
  const onLeave = () => {
    xTo(0)
    yTo(0)
  }
  el.addEventListener('pointermove', onMove)
  el.addEventListener('pointerleave', onLeave)
  // gsap.context collects this cleanup automatically
  return () => {
    el.removeEventListener('pointermove', onMove)
    el.removeEventListener('pointerleave', onLeave)
  }
}

/** Subtle 3D tilt that follows the pointer across a card. */
export function tilt(el, { max = 7, scale = 1.015 } = {}) {
  const rotX = gsap.quickTo(el, 'rotationX', { duration: 0.6, ease: 'power3' })
  const rotY = gsap.quickTo(el, 'rotationY', { duration: 0.6, ease: 'power3' })
  gsap.set(el, { transformPerspective: 900, transformStyle: 'preserve-3d' })
  const onMove = (e) => {
    const r = el.getBoundingClientRect()
    rotY(((e.clientX - r.left) / r.width - 0.5) * max * 2)
    rotX(-((e.clientY - r.top) / r.height - 0.5) * max * 2)
  }
  const onEnter = () => gsap.to(el, { scale, duration: 0.4 })
  const onLeave = () => {
    rotX(0)
    rotY(0)
    gsap.to(el, { scale: 1, duration: 0.5 })
  }
  el.addEventListener('pointermove', onMove)
  el.addEventListener('pointerenter', onEnter)
  el.addEventListener('pointerleave', onLeave)
  return () => {
    el.removeEventListener('pointermove', onMove)
    el.removeEventListener('pointerenter', onEnter)
    el.removeEventListener('pointerleave', onLeave)
  }
}

/** Seamless marquee that speeds up and skews with scroll velocity. */
export function velocityMarquee(track, { speed = 60 } = {}) {
  const loop = gsap.to(track, {
    xPercent: -50,
    duration: speed,
    ease: 'none',
    repeat: -1,
  })
  const st = ScrollTrigger.create({
    onUpdate: (self) => {
      const v = gsap.utils.clamp(-3, 3, self.getVelocity() / 350)
      gsap.to(loop, { timeScale: 1 + Math.abs(v), duration: 0.3, overwrite: true })
      gsap.to(track, { skewX: -v * 2, duration: 0.4, overwrite: 'auto' })
    },
  })
  return () => {
    loop.kill()
    st.kill()
  }
}
