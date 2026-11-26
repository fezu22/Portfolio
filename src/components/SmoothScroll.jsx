import { useRef } from 'react'
import { ScrollSmoother, ScrollTrigger, useGsap } from '../lib/motion'

/**
 * Wraps the page in ScrollSmoother, which also powers the data-speed / data-lag
 * parallax used by the sections. Skipped under reduced motion and on touch, where
 * the browser's own scrolling is better. Fixed chrome (navbar, cursor) must live
 * outside this wrapper or it would scroll with the transformed content.
 */
export default function SmoothScroll({ children }) {
  const scope = useRef(null)

  useGsap(scope, (reduced) => {
    if (reduced || !window.matchMedia('(min-width: 1024px) and (pointer: fine)').matches) return

    const smoother = ScrollSmoother.create({
      wrapper: '#smooth-wrapper',
      content: '#smooth-content',
      smooth: 1.1,
      effects: true,
      normalizeScroll: false,
    })
    document.documentElement.classList.add('js-smooth')

    // Anchor links have to go through the smoother rather than native scrolling
    const onClick = (e) => {
      const link = e.target.closest('a[href^="#"]')
      const id = link?.getAttribute('href')
      if (!link || !id || id === '#') return
      const target = document.querySelector(id)
      if (!target) return
      e.preventDefault()
      smoother.scrollTo(target, true, 'top 72px')
    }
    document.addEventListener('click', onClick)

    // Images settle after layout; recalculate trigger positions once they do
    const onLoad = () => ScrollTrigger.refresh()
    window.addEventListener('load', onLoad)

    return () => {
      document.removeEventListener('click', onClick)
      window.removeEventListener('load', onLoad)
      document.documentElement.classList.remove('js-smooth')
      smoother.kill()
    }
  })

  return (
    <div id="smooth-wrapper" ref={scope}>
      <div id="smooth-content">{children}</div>
    </div>
  )
}
