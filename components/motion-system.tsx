'use client'

import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import { useGSAP } from '@gsap/react'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText)

/**
 * Smooth scroll (Lenis, driven by the GSAP ticker so ScrollTrigger stays in sync) and the page's
 * scroll animations. Everything is skipped when the visitor prefers reduced motion.
 */
export function MotionSystem() {
  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const lenis = new Lenis({ lerp: 0.09, smoothWheel: true, anchors: true })
      lenis.on('scroll', ScrollTrigger.update)
      const tick = (time: number) => lenis.raf(time * 1000)
      gsap.ticker.add(tick)
      gsap.ticker.lagSmoothing(0)

      // Section titles rise line by line from behind a mask.
      for (const el of gsap.utils.toArray<HTMLElement>('main section h2:not(.lf-q):not(.about-statement)')) {
        SplitText.create(el, {
          type: 'lines',
          mask: 'lines',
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

      // "Sobre mí": the statement lights up word by word and the icons pop in as you read it.
      const statement = document.querySelector<HTMLElement>('.about-statement')
      if (statement) {
        SplitText.create(statement, {
          type: 'words',
          wordsClass: 'about-word',
          autoSplit: true,
          onSplit: (self) => {
            const tl = gsap.timeline({ scrollTrigger: { trigger: statement, start: 'top 80%', end: 'bottom 40%', scrub: 1 } })
            statement.querySelectorAll<HTMLElement>('.about-word, .about-pill').forEach((item, i) => {
              if (item.classList.contains('about-pill')) {
                tl.from(item, { scale: 0, rotation: -30, duration: 0.3, ease: 'back.out(2)' }, i * 0.08)
              } else {
                tl.fromTo(item, { opacity: 0.14 }, { opacity: 1, duration: 0.3, ease: 'none' }, i * 0.08)
              }
            })
            return tl
          },
        })
      }

      // The hero drifts apart as you scroll away from it.
      gsap.timeline({ scrollTrigger: { trigger: '.mh', start: 'top top', end: 'bottom top', scrub: 1 } })
        .to('.mh-words', { yPercent: -35, autoAlpha: 0.2, ease: 'none' }, 0)
        .to('.mh-portrait', { y: 90, scale: 0.94, ease: 'none' }, 0)
        .to('.mh-copy', { y: -40, autoAlpha: 0, ease: 'none' }, 0)

      // Services light up one at a time as they cross the middle of the screen.
      const list = document.querySelector('.services-list')
      list?.classList.add('is-scrolly')
      for (const row of gsap.utils.toArray<HTMLElement>('.service-row')) {
        ScrollTrigger.create({ trigger: row, start: 'top 62%', end: 'bottom 38%', toggleClass: { targets: row, className: 'is-active' } })
      }

      // Rows and cards slide in one after another.
      ScrollTrigger.batch('.service-row, .pj-card, .about-facts > div, .faq2-item', {
        start: 'top 88%',
        once: true,
        onEnter: (items) => gsap.from(items, { y: 60, autoAlpha: 0, duration: 0.9, ease: 'power3.out', stagger: 0.08 }),
      })

      return () => {
        gsap.ticker.remove(tick)
        lenis.destroy()
        list?.classList.remove('is-scrolly')
      }
    })
    return () => mm.revert()
  })

  return null
}
