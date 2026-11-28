'use client'

import { useEffect, useRef, useState } from 'react'
import dynamic from 'next/dynamic'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { trackEvent } from '@/lib/track'

gsap.registerPlugin(useGSAP, ScrollTrigger)

// three.js loads after the page is interactive and never on the server.
const HeroRain = dynamic(() => import('@/components/hero-rain'), { ssr: false })

/** Vigo's local time, ticking every minute. Rendered only on the client so it never mismatches. */
function VigoTime() {
  const [time, setTime] = useState<string | null>(null)
  useEffect(() => {
    const format = new Intl.DateTimeFormat('es-ES', { hour: '2-digit', minute: '2-digit', timeZone: 'Europe/Madrid' })
    const update = () => setTime(format.format(new Date()))
    update()
    const id = setInterval(update, 30_000)
    return () => clearInterval(id)
  }, [])
  return <time>{time ?? '--:--'}</time>
}

/** The headline carries David's portrait inside it, set in a capsule between the words. */
export function Hero() {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
        gsap.timeline({ defaults: { ease: 'expo.out' }, delay: 0.15 })
          .from('.v-line > span', { yPercent: 110, duration: 1.2, stagger: 0.12 })
          .from('.v-hero-pill', { scaleX: 0, duration: 1.1, ease: 'expo.inOut' }, 0.35)
          .from('.v-hero-pill img', { scale: 2.6, duration: 1.4 }, 0.35)
          .from('.v-hero-foot > *', { y: 24, autoAlpha: 0, duration: 0.9, stagger: 0.1 }, 0.8)

        gsap.to('.v-hero-title', {
          yPercent: -18,
          autoAlpha: 0.25,
          ease: 'none',
          scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: 1 },
        })
      })
    },
    { scope: root },
  )

  return (
    <section className="v-hero" ref={root}>
      <HeroRain />
      <div className="v-wrap v-hero-in">
        <h1 className="v-hero-title">
          <span className="v-line"><span>Desarrollo webs</span></span>
          <span className="v-line">
            <span>
              que{' '}
              <span className="v-hero-pill" aria-hidden="true">
                <img src="/pic-hero-2.png" alt="" />
              </span>{' '}
              te traen
            </span>
          </span>
          <span className="v-line"><span>clientes.</span></span>
        </h1>

        <div className="v-hero-foot">
          <p className="v-hero-lead">Diseño y programo webs y tiendas online para negocios de Vigo y Galicia. Rápidas, claras y hechas para vender.</p>
          <div className="v-hero-cta">
            <a className="v-btn" href="#contacto" data-magnetic onClick={() => trackEvent('cta_click', { origin: 'hero' })}>
              Cuéntame tu proyecto
            </a>
            <p className="v-hero-time">
              Escribo desde Vigo. Aquí son las <VigoTime />.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
