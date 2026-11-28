'use client'

import { useRef, type ReactNode } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { FACTS } from '@/lib/content'

gsap.registerPlugin(useGSAP, ScrollTrigger)

function Msg({ from, children }: { from: 'orballo' | 'david'; children: ReactNode }) {
  return (
    <div className={`v-msg is-${from}`}>
      <img className="v-msg-avatar" src={from === 'david' ? '/pic-hero-2.png' : '/orballo.svg'} alt="" />
      <div className="v-msg-bubble">
        <span className="sr-only">{from === 'david' ? 'David: ' : 'Orballo: '}</span>
        {children}
      </div>
    </div>
  )
}

/** "Sobre mí" as a short interview: Orballo asks, David answers. */
export function AboutChat() {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
        ScrollTrigger.batch('.v-msg', {
          start: 'top 88%',
          once: true,
          onEnter: (items) =>
            gsap.from(items, {
              y: 28,
              scale: 0.94,
              autoAlpha: 0,
              transformOrigin: (_: number, el: Element) => (el.classList.contains('is-david') ? '100% 100%' : '0% 100%'),
              duration: 0.6,
              stagger: 0.22,
              ease: 'back.out(1.5)',
            }),
        })
      })
    },
    { scope: root },
  )

  return (
    <section className="v-about" id="sobre-mi" ref={root}>
      <div className="v-wrap v-about-in">
        <h2 className="v-h2">Orballo entrevista a David.</h2>
        <div className="v-chat">
          <Msg from="orballo">¿A qué te dedicas, David?</Msg>
          <Msg from="david">
            <p className="v-msg-big">Desarrollo webs y tiendas online para negocios de Vigo. Resuelvo lo técnico para que tú te ocupes de vender.</p>
          </Msg>
          <Msg from="orballo">¿Y por qué contigo?</Msg>
          <Msg from="david">
            <dl className="v-facts">
              {FACTS.map((f) => (
                <div key={f.title}>
                  <dt>{f.title}</dt>
                  <dd>{f.text}</dd>
                </div>
              ))}
            </dl>
          </Msg>
          <Msg from="orballo">¿Cómo te escribo?</Msg>
          <Msg from="david">
            <p>Cuéntame tu proyecto aquí abajo y te respondo en menos de 24 horas.</p>
            <a className="v-btn" href="#contacto" data-track="puente:sobre-mi" data-magnetic>Cuéntame tu proyecto</a>
          </Msg>
        </div>
      </div>
    </section>
  )
}
