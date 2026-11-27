'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'motion/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(useGSAP, ScrollTrigger)

const STEP_MS = 2200

const steps = [
  { title: 'Cuéntame', text: 'Dime qué necesitas, qué quieres conseguir y qué te preocupa.' },
  { title: 'Te propongo', text: 'Defino una solución clara, con alcance y prioridades.' },
  { title: 'Construyo', text: 'Diseño y desarrollo, con revisiones contigo en cada paso.' },
  { title: 'Publico', text: 'Lanzo, mido y dejo todo listo para que sigas creciendo.' },
]

export function ProcessStairs() {
  const section = useRef<HTMLElement>(null)
  const ref = useRef<HTMLOListElement>(null)
  const inView = useInView(ref, { margin: '-15% 0px' })
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const [autoplay, setAutoplay] = useState(false)
  // With motion allowed, scrolling builds the stairs and picks the step; otherwise it plays by itself.
  const [scrollDriven, setScrollDriven] = useState(false)

  useGSAP(
    () => {
      const build = (scrollTrigger: ScrollTrigger.Vars) => {
        setScrollDriven(true)
        // The steps' CSS transform transition would fight GSAP for the same property.
        gsap.set('.st-step', { transition: 'none', y: 0 })
        let current = -1
        const tl = gsap.timeline({
          scrollTrigger: {
            ...scrollTrigger,
            onUpdate: (self) => {
              const step = Math.min(steps.length - 1, Math.floor(self.progress * steps.length * 1.05))
              if (step !== current) setActive((current = step))
            },
          },
        })
        tl.from('.st-step', { yPercent: 100, ease: 'power3.out', stagger: 0.25, duration: 0.6 })
          .from('.st-step > :not(.st-walker):not(.st-flag)', { y: 24, autoAlpha: 0, ease: 'power2.out', stagger: 0.08, duration: 0.4 }, 0.2)
        return () => setScrollDriven(false)
      }
      const mm = gsap.matchMedia()
      // Tall enough screens pin the section while the stairs rise...
      mm.add('(min-width: 769px) and (min-height: 860px) and (prefers-reduced-motion: no-preference)', () => {
        section.current!.classList.add('is-pinned')
        const undo = build({ trigger: section.current, start: 'top top', end: '+=140%', pin: true, scrub: 1 })
        return () => {
          undo()
          section.current?.classList.remove('is-pinned')
        }
      })
      // ...the rest build them while scrolling past.
      mm.add('(max-width: 768px), (max-height: 859px)', () => {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
        return build({ trigger: ref.current, start: 'top 85%', end: 'bottom 45%', scrub: 1 })
      })
      return () => mm.revert()
    },
    { scope: section },
  )

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setAutoplay(!query.matches)
    update()
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])

  useEffect(() => {
    if (!autoplay || scrollDriven || paused || !inView) return
    const id = setInterval(() => setActive((i) => (i + 1) % steps.length), STEP_MS)
    return () => clearInterval(id)
  }, [autoplay, scrollDriven, paused, inView])

  return (
    <section className="section process-section" id="proceso" ref={section}>
      <div className="container">
        <div className="section-kicker">// cómo trabajo</div>
        <h2>
          Sin sorpresas,
          <br />
          <span>paso a paso.</span>
        </h2>

        <ol className="st-grid" ref={ref}>
          {steps.map((step, i) => (
            <li
              key={step.title}
              className="st-step"
              data-active={i === active}
              onMouseEnter={() => {
                if (scrollDriven) return
                setPaused(true)
                setActive(i)
              }}
              onMouseLeave={() => setPaused(false)}
            >
              {i === active && (
                <motion.span
                  layoutId="st-walker"
                  className="st-walker"
                  aria-hidden="true"
                  transition={{ type: 'spring', stiffness: 260, damping: 18 }}
                />
              )}
              {i === steps.length - 1 && active === i && (
                <motion.span
                  className="st-flag"
                  aria-hidden="true"
                  initial={{ opacity: 0, y: 10, scale: 0.8 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ delay: 0.25, type: 'spring', stiffness: 300, damping: 16 }}
                >
                  ¡En línea!
                </motion.span>
              )}
              <span className="st-no" aria-hidden="true">{i + 1}</span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>

        <div className="bridge">
          <p>¿Empezamos por el paso 1?</p>
          <a className="button" href="#contacto" data-track="puente:proceso" data-magnetic>Cuéntame tu proyecto</a>
        </div>

      </div>
    </section>
  )
}
