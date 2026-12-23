'use client'

import { useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { PixelField } from '@/components/home/pixel-field'
import { trackEvent } from '@/lib/track'

gsap.registerPlugin(useGSAP, ScrollTrigger)

// Kinds of local business the headline speaks to, one after another.
const BUSINESSES = ['restaurante', 'tienda', 'taller', 'clínica', 'academia', 'peluquería', 'negocio']

/** A big typographic opening over a field of pixels that answers the cursor. */
export function Hero() {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', (context) => {
        gsap.timeline({ defaults: { ease: 'expo.out' }, delay: 0.15 })
          .from('.v-line > span', { yPercent: 120, duration: 1.2, stagger: 0.12 })
          .from('.v-hero-for', { y: 20, autoAlpha: 0, duration: 0.9 }, 0.55)
          .from('.v-hero-foot > *', { y: 24, autoAlpha: 0, duration: 0.9, stagger: 0.1 }, 0.8)

        // The business word rolls up to the next one, and its box resizes to fit it.
        // It waits for the font, and measures in em, so the box is never narrower than the word.
        let alive = true
        document.fonts.ready.then(() => {
          if (!alive) return
          context.add(() => {
            const roll = root.current!.querySelector<HTMLElement>('.v-hero-roll')!
            const words = gsap.utils.toArray<HTMLElement>('.v-hero-roll > span')
            const size = parseFloat(getComputedStyle(roll).fontSize)
            const width = (word: HTMLElement) => `${word.getBoundingClientRect().width / size}em`
            gsap.set(roll, { width: width(words[0]) })
            const tl = gsap.timeline({ repeat: -1, delay: 2 })
            words.slice(1).forEach((word, i) => {
              tl.to(words, { yPercent: -100 * (i + 1), duration: 0.7, ease: 'power3.inOut' }, `+=${i === 0 ? 0 : 1.4}`)
                .to(roll, { width: width(word), duration: 0.7, ease: 'power3.inOut' }, '<')
            })
            tl.to({}, { duration: 2.4 })
          })
        })

        gsap.to('.v-hero-in', {
          yPercent: -12,
          autoAlpha: 0.2,
          ease: 'none',
          scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: 1 },
        })
        return () => {
          alive = false
        }
      })
    },
    { scope: root },
  )

  return (
    <section className="v-hero" ref={root}>
      <PixelField />
      <div className="v-wrap v-hero-in">
        <h1 className="v-hero-title">
          <span className="v-line"><span>Desarrollo webs</span></span>
          <span className="v-line"><span>que te traen</span></span>
          <span className="v-line"><span>clientes.</span></span>
        </h1>
        <p className="v-hero-for">
          <span className="sr-only">Para tu negocio en Cangas.</span>
          <span aria-hidden="true">
            Para tu{' '}
            <span className="v-hero-roll">
              {BUSINESSES.map((b) => (
                <span key={b}>{b}</span>
              ))}
            </span>{' '}
            en Cangas.
          </span>
        </p>

        <div className="v-hero-foot">
          <div className="v-hero-cta">
            <p className="v-hero-lead">Diseño y programo webs, tiendas online y aplicaciones a medida para negocios de Cangas, Vigo y Galicia. Rápidas, claras y hechas para vender.</p>
            <a className="v-btn" href="#contacto" data-magnetic onClick={() => trackEvent('cta_click', { origin: 'hero' })}>
              Cuéntame tu proyecto
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
