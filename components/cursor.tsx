'use client'

import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(useGSAP)

const INTERACTIVE = 'a, button, [role="button"], input, label, summary'

/**
 * A ring that trails the pointer, grows over anything clickable and shows a label over elements
 * with `data-cursor-label`. Elements with `data-magnetic` lean towards the pointer.
 * Mouse and trackpad only; the native cursor stays visible.
 */
export function Cursor() {
  const ring = useRef<HTMLDivElement>(null)
  const label = useRef<HTMLSpanElement>(null)

  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add('(pointer: fine) and (prefers-reduced-motion: no-preference)', () => {
      const el = ring.current!
      gsap.set(el, { xPercent: -50, yPercent: -50 })
      const x = gsap.quickTo(el, 'x', { duration: 0.45, ease: 'power3.out' })
      const y = gsap.quickTo(el, 'y', { duration: 0.45, ease: 'power3.out' })
      let shown = false

      const onMove = (e: PointerEvent) => {
        if (!shown) {
          shown = true
          gsap.set(el, { x: e.clientX, y: e.clientY })
          gsap.to(el, { autoAlpha: 1, duration: 0.3 })
        }
        x(e.clientX)
        y(e.clientY)
      }
      const onOver = (e: PointerEvent) => {
        const target = e.target as Element
        const labelled = target.closest<HTMLElement>('[data-cursor-label]')
        if (labelled) {
          label.current!.textContent = labelled.dataset.cursorLabel ?? ''
          gsap.to(el, { width: 96, height: 96, backgroundColor: '#ff7a1a', borderColor: '#ff7a1a', duration: 0.35, ease: 'power3.out' })
          gsap.to(label.current, { autoAlpha: 1, duration: 0.2 })
        } else if (target.closest(INTERACTIVE)) {
          gsap.to(el, { width: 56, height: 56, backgroundColor: 'rgba(245,245,247,0.08)', borderColor: 'rgba(245,245,247,0.7)', duration: 0.35, ease: 'power3.out' })
          gsap.to(label.current, { autoAlpha: 0, duration: 0.15 })
        } else {
          gsap.to(el, { width: 36, height: 36, backgroundColor: 'rgba(245,245,247,0)', borderColor: 'rgba(245,245,247,0.45)', duration: 0.35, ease: 'power3.out' })
          gsap.to(label.current, { autoAlpha: 0, duration: 0.15 })
        }
      }
      const onLeave = () => {
        shown = false
        gsap.to(el, { autoAlpha: 0, duration: 0.3 })
      }

      // Magnetic elements: they lean up to a third of the way towards the pointer.
      const magnets = gsap.utils.toArray<HTMLElement>('[data-magnetic]')
      const cleanups = magnets.map((m) => {
        const mx = gsap.quickTo(m, 'x', { duration: 0.5, ease: 'power3.out' })
        const my = gsap.quickTo(m, 'y', { duration: 0.5, ease: 'power3.out' })
        const move = (e: PointerEvent) => {
          const r = m.getBoundingClientRect()
          mx((e.clientX - (r.left + r.width / 2)) * 0.3)
          my((e.clientY - (r.top + r.height / 2)) * 0.3)
        }
        const leave = () => gsap.to(m, { x: 0, y: 0, duration: 0.8, ease: 'elastic.out(1, 0.4)' })
        m.addEventListener('pointermove', move)
        m.addEventListener('pointerleave', leave)
        return () => {
          m.removeEventListener('pointermove', move)
          m.removeEventListener('pointerleave', leave)
        }
      })

      window.addEventListener('pointermove', onMove)
      document.addEventListener('pointerover', onOver)
      document.documentElement.addEventListener('pointerleave', onLeave)
      return () => {
        window.removeEventListener('pointermove', onMove)
        document.removeEventListener('pointerover', onOver)
        document.documentElement.removeEventListener('pointerleave', onLeave)
        cleanups.forEach((c) => c())
      }
    })
    return () => mm.revert()
  })

  return (
    <div className="cursor-ring" ref={ring} aria-hidden="true">
      <span ref={label} />
    </div>
  )
}
