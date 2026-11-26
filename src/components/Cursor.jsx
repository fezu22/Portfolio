import { useRef } from 'react'
import { gsap, useGsap } from '../lib/motion'

/**
 * Pointer ring that trails the real cursor and grows over interactive elements.
 * Only runs for a fine pointer with motion allowed; the native cursor is never hidden.
 */
export default function Cursor() {
  const scope = useRef(null)

  useGsap(scope, (reduced) => {
    if (reduced || !window.matchMedia('(pointer: fine)').matches) return

    const ring = scope.current.querySelector('[data-cursor="ring"]')
    const dot = scope.current.querySelector('[data-cursor="dot"]')
    gsap.set([ring, dot], { xPercent: -50, yPercent: -50, autoAlpha: 0 })

    const ringX = gsap.quickTo(ring, 'x', { duration: 0.55, ease: 'power3' })
    const ringY = gsap.quickTo(ring, 'y', { duration: 0.55, ease: 'power3' })
    const dotX = gsap.quickTo(dot, 'x', { duration: 0.12, ease: 'power3' })
    const dotY = gsap.quickTo(dot, 'y', { duration: 0.12, ease: 'power3' })

    let shown = false
    const onMove = (e) => {
      if (!shown) {
        shown = true
        gsap.to([ring, dot], { autoAlpha: 1, duration: 0.3 })
      }
      ringX(e.clientX)
      ringY(e.clientY)
      dotX(e.clientX)
      dotY(e.clientY)

      const over = e.target.closest('a, button, [data-cursor-grow]')
      gsap.to(ring, { scale: over ? 2.1 : 1, borderColor: over ? '#2B4BEE' : 'rgba(17,19,24,0.4)', duration: 0.3, overwrite: 'auto' })
    }
    const onLeave = () => {
      shown = false
      gsap.to([ring, dot], { autoAlpha: 0, duration: 0.2 })
    }

    window.addEventListener('pointermove', onMove)
    document.documentElement.addEventListener('pointerleave', onLeave)
    return () => {
      window.removeEventListener('pointermove', onMove)
      document.documentElement.removeEventListener('pointerleave', onLeave)
    }
  })

  return (
    <div ref={scope} className="pointer-events-none fixed inset-0 z-[80] hidden md:block" aria-hidden="true">
      <span data-cursor="ring" className="absolute left-0 top-0 block h-9 w-9 rounded-full border border-ink/40 opacity-0" />
      <span data-cursor="dot" className="absolute left-0 top-0 block h-1.5 w-1.5 rounded-full bg-cobalt opacity-0" />
    </div>
  )
}
