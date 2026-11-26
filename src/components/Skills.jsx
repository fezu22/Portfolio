import { useEffect, useRef, useState } from 'react'
import { SKILL_EDGES as EDGES, SKILL_GROUPS, SKILLS } from '../data/skills'
import { gsap, revealOnScroll, splitReveal, useGsap } from '../lib/motion'
import SectionHeading from './SectionHeading'

// The constellation needs width to stay legible and is pure motion, so it is
// only shown on wide screens to visitors who have not asked for reduced motion.
const CANVAS_QUERY = '(min-width: 1024px) and (prefers-reduced-motion: no-preference)'

function useMediaQuery(query) {
  const [matches, setMatches] = useState(() => typeof window !== 'undefined' && window.matchMedia(query).matches)
  useEffect(() => {
    const mql = window.matchMedia(query)
    const onChange = () => setMatches(mql.matches)
    onChange()
    mql.addEventListener('change', onChange)
    return () => mql.removeEventListener('change', onChange)
  }, [query])
  return matches
}

const rgba = (hex, a) => {
  const n = parseInt(hex.slice(1), 16)
  return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${a})`
}

function Constellation() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')

    let W, H, animId
    let mx = -9999, my = -9999
    let visible = true

    const nodes = SKILLS.map((d) => ({
      ...d,
      color: SKILL_GROUPS[d.cat].color,
      x: 0, y: 0, ox: 0, oy: 0,
      phase: Math.random() * Math.PI * 2,
      driftR: 10 + Math.random() * 8,
      driftSpeed: 0.17 + Math.random() * 0.11,
      ringAngle: Math.random() * Math.PI * 2,
      r: 34, glow: 0, dim: 0,
    }))

    const pulses = []
    let lastSpawn = 0

    function spawnPulse(edgeIdx, depth = 0) {
      if (depth > 3 || !EDGES[edgeIdx]) return
      pulses.push({ edgeIdx, t: 0, speed: 0.005 + Math.random() * 0.007, dir: Math.random() > 0.5, depth })
    }

    function resize() {
      const rect = canvas.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      W = rect.width
      H = rect.height
      canvas.width = W * dpr
      canvas.height = H * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.font = "500 12px Inter, system-ui"
      nodes.forEach((n) => {
        n.ox = n.xf * W
        n.oy = n.yf * H
        // Size each node to fit its label
        n.r = Math.max(34, ctx.measureText(n.label).width / 2 + 12)
      })
    }

    const onMove = (e) => { const r = canvas.getBoundingClientRect(); mx = e.clientX - r.left; my = e.clientY - r.top }
    const onLeave = () => { mx = -9999; my = -9999 }
    canvas.addEventListener('mousemove', onMove)
    canvas.addEventListener('mouseleave', onLeave)
    window.addEventListener('resize', resize)
    resize()
    // Re-measure once the web font has loaded
    document.fonts?.ready.then(resize)

    // Stop drawing while the canvas is off screen
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (visible && !animId) animId = requestAnimationFrame(frame)
    })
    io.observe(canvas)

    const lerp = (a, b, t) => a + (b - a) * t
    let prevT = 0, hoveredIdx = -1

    function frame(ts) {
      if (!visible) { animId = 0; return }
      animId = requestAnimationFrame(frame)
      const dt = Math.min((ts - prevT) / 1000, 0.05)
      prevT = ts
      const sec = ts / 1000

      ctx.fillStyle = '#111318'
      ctx.fillRect(0, 0, W, H)

      const nb = ctx.createRadialGradient(W / 2, H / 2, 0, W / 2, H / 2, W * 0.55)
      nb.addColorStop(0, 'rgba(43,75,238,0.16)')
      nb.addColorStop(0.5, 'rgba(43,75,238,0.05)')
      nb.addColorStop(1, 'transparent')
      ctx.fillStyle = nb; ctx.fillRect(0, 0, W, H)

      ctx.strokeStyle = 'rgba(255,255,255,0.04)'; ctx.lineWidth = 0.5
      const gs = 66
      for (let x = 0; x < W; x += gs) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke() }
      for (let y = 0; y < H; y += gs) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke() }

      hoveredIdx = -1
      let minDist = Infinity
      nodes.forEach((n, i) => {
        n.x = n.ox + Math.sin(sec * n.driftSpeed + n.phase) * n.driftR
        n.y = n.oy + Math.cos(sec * n.driftSpeed * 0.77 + n.phase + 1) * n.driftR * 0.7
        n.ringAngle += dt * 0.42
        const d = Math.hypot(n.x - mx, n.y - my)
        if (d < n.r + 12 && d < minDist) { minDist = d; hoveredIdx = i }
      })

      const connNodes = new Set(); const connEdges = new Set()
      if (hoveredIdx >= 0) {
        connNodes.add(hoveredIdx)
        EDGES.forEach(([a, b], i) => {
          if (a === hoveredIdx || b === hoveredIdx) { connNodes.add(a); connNodes.add(b); connEdges.add(i) }
        })
      }
      canvas.style.cursor = hoveredIdx >= 0 ? 'pointer' : 'default'

      nodes.forEach((n, i) => {
        n.glow += ((hoveredIdx < 0 ? 0 : i === hoveredIdx ? 1 : 0) - n.glow) * 0.1
        n.dim += ((hoveredIdx < 0 ? 0 : connNodes.has(i) ? 0 : 1) - n.dim) * 0.1
      })

      EDGES.forEach(([ai, bi], ei) => {
        const a = nodes[ai], b = nodes[bi]
        const conn = hoveredIdx < 0 || connEdges.has(ei)
        const alpha = hoveredIdx < 0 ? 0.14 : conn ? 0.55 : 0.022
        ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y)
        ctx.strokeStyle = a.cat === b.cat ? rgba(a.color, alpha) : `rgba(169,172,180,${alpha})`
        ctx.lineWidth = hoveredIdx < 0 ? 0.7 : conn ? 1.5 : 0.3
        ctx.stroke()
      })

      if (ts - lastSpawn > 860) { spawnPulse(Math.floor(Math.random() * EDGES.length)); lastSpawn = ts }

      for (let i = pulses.length - 1; i >= 0; i--) {
        const p = pulses[i]; p.t += p.speed
        if (p.t >= 1) {
          const arrival = p.dir ? EDGES[p.edgeIdx][1] : EDGES[p.edgeIdx][0]
          if (Math.random() < 0.42) {
            const nexts = EDGES.map((_, idx) => idx).filter((idx) => idx !== p.edgeIdx && EDGES[idx].includes(arrival))
            if (nexts.length) spawnPulse(nexts[Math.floor(Math.random() * nexts.length)], p.depth + 1)
          }
          pulses.splice(i, 1); continue
        }
        const [ai, bi] = EDGES[p.edgeIdx]
        const a = nodes[p.dir ? ai : bi], b = nodes[p.dir ? bi : ai]
        const px = lerp(a.x, b.x, p.t), py = lerp(a.y, b.y, p.t)
        for (let k = 1; k <= 14; k++) {
          const tf = Math.max(0, p.t - k * 0.016), fac = 1 - k / 14
          ctx.fillStyle = `rgba(255,210,63,${fac * 0.3})`
          ctx.beginPath(); ctx.arc(lerp(a.x, b.x, tf), lerp(a.y, b.y, tf), fac * 3.2, 0, Math.PI * 2); ctx.fill()
        }
        const pg = ctx.createRadialGradient(px, py, 0, px, py, 15)
        pg.addColorStop(0, 'rgba(255,236,170,0.9)'); pg.addColorStop(0.4, 'rgba(255,210,63,0.35)'); pg.addColorStop(1, 'transparent')
        ctx.fillStyle = pg; ctx.beginPath(); ctx.arc(px, py, 15, 0, Math.PI * 2); ctx.fill()
        ctx.fillStyle = '#FFFBEA'; ctx.beginPath(); ctx.arc(px, py, 2.5, 0, Math.PI * 2); ctx.fill()
      }

      nodes.forEach((n) => {
        const g = n.glow, da = 1 - n.dim * 0.78
        ctx.save(); ctx.globalAlpha = da
        const br = n.r + 40 + g * 30
        const bloom = ctx.createRadialGradient(n.x, n.y, 0, n.x, n.y, br)
        bloom.addColorStop(0, rgba(n.color, 0.07 + g * 0.26)); bloom.addColorStop(1, 'transparent')
        ctx.fillStyle = bloom; ctx.beginPath(); ctx.arc(n.x, n.y, br, 0, Math.PI * 2); ctx.fill()

        ctx.beginPath(); ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2)
        ctx.fillStyle = 'rgba(27,30,37,0.96)'; ctx.fill()
        ctx.strokeStyle = n.color; ctx.globalAlpha = da * (0.65 + g * 0.35); ctx.lineWidth = 1.2 + g * 1.3; ctx.stroke()

        ctx.save(); ctx.translate(n.x, n.y); ctx.rotate(n.ringAngle)
        ctx.beginPath(); ctx.arc(0, 0, n.r - 7, 0, Math.PI * 2); ctx.setLineDash([5, 11])
        ctx.strokeStyle = n.color; ctx.globalAlpha = da * (0.12 + g * 0.26); ctx.lineWidth = 0.7
        ctx.stroke(); ctx.setLineDash([]); ctx.restore()

        ctx.globalAlpha = da
        ctx.fillStyle = '#F5F2EB'
        ctx.font = `${g > 0.45 ? 600 : 500} 12px Inter, system-ui`
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle'
        ctx.fillText(n.label, n.x, n.y); ctx.restore()
      })
    }

    animId = requestAnimationFrame(frame)
    return () => {
      cancelAnimationFrame(animId)
      io.disconnect()
      canvas.removeEventListener('mousemove', onMove)
      canvas.removeEventListener('mouseleave', onLeave)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <div className="relative mb-8 overflow-hidden rounded-2xl border border-white/10">
      <canvas ref={canvasRef} className="block h-[560px] w-full" aria-hidden="true" />
    </div>
  )
}

export default function Skills() {
  const scope = useRef(null)
  const showCanvas = useMediaQuery(CANVAS_QUERY)

  useGsap(scope, (reduced) => {
    if (reduced) return
    const q = gsap.utils.selector(scope)

    revealOnScroll(q('[data-reveal]'), scope.current, { y: 20 })
    splitReveal(q('#skills-title')[0], { stagger: 0.05 })

    // The constellation wipes open from the centre
    gsap.from(q('canvas'), {
      clipPath: 'inset(45% 0% 45% 0%)',
      autoAlpha: 0,
      duration: 1.2,
      scrollTrigger: { trigger: q('canvas')[0], start: 'top 85%', once: true },
    })

    revealOnScroll(q('[data-legend] li'), q('[data-legend]')[0], { y: 16, stagger: 0.07 })
    revealOnScroll(q('[data-group]'), q('[data-groups]')[0], { y: 28, stagger: 0.1 })
  })

  return (
    <section id="skills" ref={scope} aria-labelledby="skills-title" className="page-x bg-ink py-28 text-paper md:py-40">
      <div className="mx-auto max-w-page">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading dark id="skills-title" index="03" eyebrow="Tech stack" lines={['What I build with.']} className="!mb-0" />
          {showCanvas && (
            <p className="eyebrow text-muted-dark md:pb-3" data-reveal>Hover a node to see its connections</p>
          )}
        </div>

        <div className="mt-12 md:mt-16">
          {showCanvas && <Constellation />}

          {/* Always in the DOM: the readable list on small screens / reduced motion,
              and the screen-reader version of the canvas on desktop. */}
          <div
            data-groups
            className={showCanvas ? 'sr-only' : 'grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-2'}
            // Never fade the screen-reader copy: hidden elements are skipped by assistive tech
            data-reveal={showCanvas ? undefined : ''}
          >
            {SKILL_GROUPS.map((group, gi) => (
              <div key={group.name} data-group className="bg-ink-2 p-6">
                <h3 className="eyebrow mb-4 flex items-center gap-2" style={{ color: group.color }}>
                  <span className="h-2 w-2 rounded-full" style={{ background: group.color }} aria-hidden="true" />
                  {group.name}
                </h3>
                <ul className="flex list-none flex-wrap gap-2">
                  {SKILLS.filter((s) => s.cat === gi).map((s) => (
                    <li key={s.label} className="rounded-md border border-white/10 px-3 py-1.5 text-sm text-paper">
                      {s.label}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {showCanvas && (
            <ul data-legend className="flex list-none flex-wrap items-center justify-center gap-8" aria-hidden="true">
              {SKILL_GROUPS.map(({ color, name }) => (
                <li key={name} className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full" style={{ background: color }} />
                  <span className="eyebrow" style={{ color }}>{name}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  )
}
