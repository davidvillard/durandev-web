'use client'

import { useEffect, useRef, useState, type KeyboardEvent } from 'react'
import { motion, useInView, useReducedMotion } from 'motion/react'
import { SERVICES, type ServiceDemo } from '@/lib/content'
import { startFunnel } from '@/lib/funnel'

/** Counts 0..max once, one step at a time; used by the shop and maintenance demos. */
function useCount(max: number, every = 650) {
  const reduce = useReducedMotion()
  const [n, setN] = useState(reduce ? max : 0)
  useEffect(() => {
    if (reduce) return
    const id = setInterval(() => setN((v) => (v >= max ? v : v + 1)), every)
    return () => clearInterval(id)
  }, [max, every, reduce])
  return n
}

function WebDemo() {
  return (
    <div className="v-demo v-demo-web">
      <div className="v-demo-bar"><i /><i /><i /></div>
      <div className="v-demo-page">
        <b className="d-nav" /><b className="d-h1" /><b className="d-h1 d-short" /><b className="d-p" /><b className="d-btn" />
        <div className="d-cards"><b /><b /><b /></div>
      </div>
    </div>
  )
}

function ShopDemo() {
  const added = useCount(3, 700)
  return (
    <div className="v-demo v-demo-shop">
      <div className="d-cart">Carrito <span key={added}>{added}</span></div>
      <div className="d-products">
        {[0, 1, 2].map((i) => (
          <div key={i} className="d-product" data-added={i < added}>
            <b className="d-img" /><b className="d-line" />
            <span>{i < added ? 'Añadido' : 'Añadir'}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

const RESULTS = ['Otra web de la zona', 'Un directorio', 'La competencia', 'Tu negocio']

function SeoDemo() {
  const reduce = useReducedMotion()
  const [order, setOrder] = useState(reduce ? [3, 0, 1, 2] : [0, 1, 2, 3])
  useEffect(() => {
    if (reduce) return
    const id = setTimeout(() => setOrder([3, 0, 1, 2]), 1100)
    return () => clearTimeout(id)
  }, [reduce])
  return (
    <div className="v-demo v-demo-seo">
      <div className="d-search">diseño web cangas</div>
      <ul className="d-results">
        {order.map((i) => (
          <motion.li key={i} layout transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }} data-you={i === 3}>
            <strong>{RESULTS[i]}</strong>
            <span>{i === 3 ? 'tunegocio.es' : 'resultado.es'}</span>
          </motion.li>
        ))}
      </ul>
    </div>
  )
}

const JOBS = ['Obra en Coiro', 'Reforma en Darbo', 'Cliente de Aldán']
const STAGES = ['Por medir', 'Presupuesto', 'Aceptada']

function AppDemo() {
  // Each job moves through the stages one after another, like a real day in the app.
  const step = useCount(JOBS.length * (STAGES.length - 1), 550)
  return (
    <div className="v-demo v-demo-app">
      <div className="d-app-head">
        <strong>Obras de hoy</strong>
        <span>{JOBS.length}</span>
      </div>
      <ul>
        {JOBS.map((job, i) => {
          const stage = Math.min(STAGES.length - 1, Math.max(0, step - i * (STAGES.length - 1)))
          return (
            <li key={job}>
              <b>{job}</b>
              <span key={stage} data-stage={stage}>{STAGES[stage]}</span>
            </li>
          )
        })}
      </ul>
    </div>
  )
}

const CHECKS = ['Web al día', 'Cambios que necesites', 'Sin sustos']

function CareDemo() {
  const done = useCount(CHECKS.length, 600)
  return (
    <div className="v-demo v-demo-care">
      <ul>
        {CHECKS.map((c, i) => (
          <li key={c} data-done={i < done}>
            <span aria-hidden="true" />
            {c}
          </li>
        ))}
      </ul>
    </div>
  )
}

const DEMOS: Record<ServiceDemo, () => React.JSX.Element> = { web: WebDemo, tienda: ShopDemo, app: AppDemo, seo: SeoDemo, mantenimiento: CareDemo }

/**
 * Service names on the left, a stage with a small working demo of the chosen one on the right.
 * The services take turns on their own until the visitor picks one. The line that fills under the
 * active name is the timer: CSS pauses it on hover and focus, and drops it for reduced motion.
 */
export function Services() {
  const root = useRef<HTMLElement>(null)
  const tabs = useRef<HTMLDivElement>(null)
  const inView = useInView(root, { amount: 0.35 })
  const [active, setActive] = useState(0)
  const [auto, setAuto] = useState(true)

  // On small screens the names are a sideways strip; keep the active one in sight without moving the page.
  useEffect(() => {
    const strip = tabs.current
    const tab = strip?.children[active] as HTMLElement | undefined
    if (!strip || !tab || strip.scrollWidth <= strip.clientWidth) return
    const left = tab.getBoundingClientRect().left - strip.getBoundingClientRect().left + strip.scrollLeft
    strip.scrollTo({ left: left - (strip.clientWidth - tab.offsetWidth) / 2, behavior: 'smooth' })
  }, [active])

  const choose = (i: number) => {
    setAuto(false)
    setActive(i)
  }

  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const step = e.key === 'ArrowDown' || e.key === 'ArrowRight' ? 1 : e.key === 'ArrowUp' || e.key === 'ArrowLeft' ? -1 : 0
    if (!step) return
    e.preventDefault()
    const next = (active + step + SERVICES.length) % SERVICES.length
    choose(next)
    document.getElementById(`v-svc-tab-${next}`)?.focus()
  }

  const service = SERVICES[active]
  const Demo = DEMOS[service.id]

  return (
    <section className="v-services" id="servicios" ref={root}>
      <div className="v-wrap v-services-in">
        <div className="v-services-side">
          <h2 className="v-h2">Resuelvo lo que frena tu negocio online.</h2>
          <p className="v-intro">Una web que se vea bien no basta. La hago cargar rápido, explicarse sola y traerte oportunidades.</p>
          <div className="v-tabs" ref={tabs} data-running={inView} role="tablist" aria-label="Servicios" aria-orientation="vertical" onKeyDown={onKey}>
            {SERVICES.map((s, i) => (
              <button
                key={s.id}
                id={`v-svc-tab-${i}`}
                type="button"
                role="tab"
                aria-selected={i === active}
                aria-controls="v-svc-panel"
                tabIndex={i === active ? 0 : -1}
                onClick={() => choose(i)}
              >
                {s.title}
                {auto && i === active && (
                  <i className="v-tab-timer" aria-hidden="true" onAnimationEnd={() => setActive((i + 1) % SERVICES.length)} />
                )}
              </button>
            ))}
          </div>
        </div>

        <div className="v-stage" id="v-svc-panel" role="tabpanel" aria-labelledby={`v-svc-tab-${active}`}>
          <div className="v-stage-demo" aria-hidden="true">
            <Demo key={service.id} />
          </div>
          {/* Every text shares one cell, so the stage keeps the height of the longest and nothing jumps. */}
          <div className="v-stage-copies">
            {SERVICES.map((s, i) => (
              <div key={s.id} className="v-stage-copy" data-active={i === active}>
                <p className="v-stage-tag">{s.tag}</p>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                <a className="v-btn" href="#contacto" data-track={`servicio:${s.option}`} onClick={() => startFunnel(s.option)}>
                  Lo necesito
                </a>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
