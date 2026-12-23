'use client'

import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import { useGSAP } from '@gsap/react'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'
import { smoothScroll } from '@/lib/smooth-scroll'

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText)

/**
 * Smooth scroll (Lenis, driven by the GSAP ticker so ScrollTrigger stays in sync) and the one
 * motion every section shares: its title rising line by line. Each section animates the rest
 * itself. Everything is skipped when the visitor prefers reduced motion.
 */
export function MotionSystem() {
  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const lenis = new Lenis({ lerp: 0.09, smoothWheel: true, anchors: true })
      smoothScroll.lenis = lenis
      lenis.on('scroll', ScrollTrigger.update)
      const tick = (time: number) => lenis.raf(time * 1000)
      gsap.ticker.add(tick)
      gsap.ticker.lagSmoothing(0)

      for (const el of gsap.utils.toArray<HTMLElement>('.v-h2')) {
        SplitText.create(el, {
          type: 'lines',
          mask: 'lines',
          linesClass: 'v-h2-line',
          autoSplit: true,
          onSplit: (self) =>
            gsap.from(self.lines, {
              yPercent: 110,
              duration: 1.05,
              ease: 'power4.out',
              stagger: 0.1,
              scrollTrigger: { trigger: el, start: 'top 85%', once: true },
            }),
        })
      }

      // A link to a section (/#contacto) lands there once the pinned sections have their real size.
      const hash = window.location.hash
      const target = hash.length > 1 ? document.getElementById(decodeURIComponent(hash.slice(1))) : null
      const toHash = target
        ? window.setTimeout(() => {
            ScrollTrigger.refresh()
            lenis.scrollTo(target, { immediate: true, force: true })
          }, 350)
        : undefined

      return () => {
        window.clearTimeout(toHash)
        gsap.ticker.remove(tick)
        lenis.destroy()
        smoothScroll.lenis = null
      }
    })
    return () => mm.revert()
  })

  return null
}
