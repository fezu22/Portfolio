import { useRef } from 'react'
import { gsap, useGsap } from '../lib/motion'

/** Thin bar across the top that tracks how far down the page you are. */
export default function ScrollProgress() {
  const scope = useRef(null)

  useGsap(scope, (reduced) => {
    if (reduced) return
    gsap.to('[data-progress]', {
      scaleX: 1,
      ease: 'none',
      scrollTrigger: { start: 0, end: 'max', scrub: 0.3 },
    })
  })

  return (
    <div ref={scope} className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[3px]" aria-hidden="true">
      <span data-progress className="block h-full w-full origin-left scale-x-0 bg-cobalt" />
    </div>
  )
}
