'use client'

import { useRef } from 'react'
import { Layers, MessagesSquare, Search } from 'lucide-react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { FACTS } from '@/lib/content'

gsap.registerPlugin(useGSAP)

const ICONS = [Search, MessagesSquare, Layers]

/**
 * What David does, held on the left, and why work with him as cards that stack on top of each
 * other while you scroll. All share one grey; a card darkens as the next one is laid on it.
 */
export function AboutStack() {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
        const cards = gsap.utils.toArray<HTMLElement>('.v-card')
        // How dark a card is follows how much of it the next one covers right now. It is read on
        // every scroll, not precomputed, so sections above changing height can't throw it off.
        const covers = cards.slice(0, -1).map((card) =>
          gsap.fromTo(
            card,
            { scale: 1, backgroundColor: '#1c1c1e', color: '#f5f5f7' },
            { scale: 0.92, backgroundColor: '#0e0e0f', color: '#6e6e73', ease: 'none', paused: true },
          ),
        )
        const update = () => {
          const tops = cards.map((card) => card.getBoundingClientRect().top)
          covers.forEach((cover, i) => {
            const height = cards[i].offsetHeight
            cover.progress(gsap.utils.clamp(0, 1, (tops[i] + height - tops[i + 1]) / (height * 0.9)))
          })
        }
        update()
        window.addEventListener('scroll', update, { passive: true })
        window.addEventListener('resize', update)
        return () => {
          window.removeEventListener('scroll', update)
          window.removeEventListener('resize', update)
        }
      })
    },
    { scope: root },
  )

  return (
    <section className="v-about" id="sobre-mi" ref={root}>
      <div className="v-wrap v-about-in">
        <div className="v-about-side">
          <h2 className="v-h2 v-about-title">Desarrollo webs, tiendas online y aplicaciones a medida para negocios de Cangas.</h2>
          <p className="v-about-lead">Resuelvo lo técnico para que tú te ocupes de vender.</p>
          <a className="v-btn" href="#contacto" data-track="puente:sobre-mi" data-magnetic>Cuéntame tu proyecto</a>
        </div>
        <ul className="v-cards">
          {FACTS.map((fact, i) => {
            const Icon = ICONS[i]
            return (
              <li key={fact.title} className="v-card" style={{ '--i': i } as React.CSSProperties}>
                <Icon size={40} strokeWidth={1.6} aria-hidden="true" />
                <h3>{fact.title}</h3>
                <p>{fact.text}</p>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
