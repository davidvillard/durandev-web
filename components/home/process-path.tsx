'use client'

import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { MotionPathPlugin } from 'gsap/MotionPathPlugin'
import { useGSAP } from '@gsap/react'
import { STEPS } from '@/lib/content'

gsap.registerPlugin(useGSAP, ScrollTrigger, MotionPathPlugin)

// The path is designed in a 1000×240 box and passes exactly through one stop per step. It is
// redrawn at the real width so the SVG maps 1:1 to CSS pixels and Polbo can follow it directly.
const HEIGHT = 240
const STOPS = [
  { x: 125, y: 170 },
  { x: 375, y: 70 },
  { x: 625, y: 170 },
  { x: 875, y: 70 },
]
const SEGMENTS = ['M0 214 C 60 214, 70 170, 125 170', 'S 300 70, 375 70', 'S 550 170, 625 170', 'S 800 70, 875 70', 'S 960 30, 1000 30']

/** Scales every x coordinate (the first number of each pair) from the 1000-wide design to `width`. */
function scale(d: string, width: number) {
  let isX = true
  return d.replace(/-?\d+(\.\d+)?/g, (n) => {
    const out = isX ? String(Math.round(((Number(n) * width) / 1000) * 10) / 10) : n
    isX = !isX
    return out
  })
}

const pathFor = (width: number, upTo = SEGMENTS.length) => scale(SEGMENTS.slice(0, upTo).join(' '), width)

/** How far along the whole path (0..1) each stop sits, measured on the real curve. */
function stopFractions(svg: SVGSVGElement, width: number) {
  const probe = document.createElementNS('http://www.w3.org/2000/svg', 'path')
  svg.appendChild(probe)
  const length = (d: string) => {
    probe.setAttribute('d', d)
    return probe.getTotalLength()
  }
  const total = length(pathFor(width))
  const fractions = STOPS.map((_, i) => length(pathFor(width, i + 1)) / total)
  probe.remove()
  return fractions
}

/**
 * The four steps along a winding path. Scrolling draws the path and Polbo walks it, lighting up
 * each step as he reaches it. On small screens it becomes a vertical line that fills as you go.
 */
export function ProcessPath() {
  const root = useRef<HTMLElement>(null)
  const track = useRef<HTMLDivElement>(null)
  const [width, setWidth] = useState(1000)

  useEffect(() => {
    const el = track.current
    if (!el) return
    const ro = new ResizeObserver(([entry]) => setWidth(Math.round(entry.contentRect.width)))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  useGSAP(
    () => {
      const steps = gsap.utils.toArray<HTMLElement>('.v-step')
      const light = (reached: (i: number) => boolean) => steps.forEach((s, i) => s.classList.toggle('is-on', reached(i)))
      const mm = gsap.matchMedia()

      mm.add('(min-width: 900px) and (prefers-reduced-motion: no-preference)', () => {
        const fractions = stopFractions(root.current!.querySelector('svg')!, width)
        const pinned = window.matchMedia('(min-height: 820px)').matches
        const tl = gsap.timeline({
          defaults: { ease: 'none' },
          scrollTrigger: {
            trigger: pinned ? root.current : '.v-path',
            start: pinned ? 'top top' : 'top 75%',
            end: pinned ? '+=180%' : 'bottom 45%',
            pin: pinned,
            scrub: 1,
            onUpdate: (self) => light((i) => self.progress >= fractions[i] - 0.01),
          },
        })
        tl.fromTo('.v-path-fill', { attr: { 'stroke-dashoffset': 1 } }, { attr: { 'stroke-dashoffset': 0 }, duration: 1 }, 0)
          // Polbo stops at the last step while the line runs on to the edge.
          .fromTo('.v-path-walker', { xPercent: -50, yPercent: -88 }, { duration: fractions[3], motionPath: { path: pathFor(width), end: fractions[3] } }, 0)
        return () => light(() => false)
      })

      mm.add('(max-width: 899px) and (prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          '.v-steps',
          { '--fill': 0 },
          {
            '--fill': 1,
            ease: 'none',
            scrollTrigger: {
              trigger: '.v-steps',
              start: 'top 70%',
              end: 'bottom 60%',
              scrub: 1,
              onUpdate: (self) => light((i) => self.progress >= i / steps.length),
            },
          },
        )
        return () => light(() => false)
      })

      mm.add('(prefers-reduced-motion: reduce)', () => {
        light(() => true)
      })
    },
    { scope: root, dependencies: [width], revertOnUpdate: true },
  )

  const d = pathFor(width)

  return (
    <section className="v-process" id="proceso" ref={root}>
      <div className="v-wrap">
        <h2 className="v-h2">Sin sorpresas, paso a paso.</h2>
        <div className="v-path" ref={track}>
          <div className="v-path-art" aria-hidden="true">
            <svg className="v-path-svg" viewBox={`0 0 ${width} ${HEIGHT}`}>
              <path className="v-path-track" d={d} />
              <path className="v-path-fill" d={d} pathLength={1} />
            </svg>
            <img className="v-path-walker" src="/polbo.svg" alt="" width={72} height={67} />
          </div>
          <ol className="v-steps">
            {STEPS.map((step, i) => (
              <li
                key={step.title}
                className={STOPS[i].y < 120 ? 'v-step is-up' : 'v-step'}
                style={{ '--x': `${STOPS[i].x / 10}%`, '--y': `${STOPS[i].y}px` } as React.CSSProperties}
              >
                <span className="v-step-dot" aria-hidden="true" />
                <span className="v-step-no">{i + 1}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
        <div className="v-process-cta">
          <p>¿Empezamos por el paso 1?</p>
          <a className="v-btn" href="#contacto" data-track="puente:proceso" data-magnetic>Cuéntame tu proyecto</a>
        </div>
      </div>
    </section>
  )
}
