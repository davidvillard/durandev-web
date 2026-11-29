'use client'

import { useEffect, useRef, useState, type FormEvent } from 'react'
import Link from 'next/link'
import { AnimatePresence, MotionConfig, motion, useInView } from 'motion/react'
import { ArrowLeft } from 'lucide-react'
import { trackEvent } from '@/lib/track'
import { LEAD_EVENT } from '@/lib/funnel'
import { mascotSay } from '@/lib/mascot'

const questions = [
  { key: 'necesidad', label: 'Qué necesitas', title: '¿Qué necesitas?', options: ['Una web nueva', 'Una tienda online', 'Una aplicación a medida', 'Salir en Google', 'Mantenimiento web', 'Aún no lo sé'] },
  { key: 'plazo', label: 'Para cuándo', title: '¿Para cuándo lo quieres?', options: ['Lo antes posible', 'En 1–3 meses', 'Solo estoy mirando'] },
  { key: 'zona', label: 'Dónde está tu negocio', title: '¿Dónde está tu negocio?', options: ['En Vigo', 'En Galicia', 'Fuera de Galicia'] },
] as const

const EMAIL_STEP = questions.length

type Status = 'idle' | 'sending' | 'sent' | 'error'

export function LeadFunnel() {
  const ref = useRef<HTMLElement>(null)
  const headingRef = useRef<HTMLHeadingElement>(null)
  const seenView = useRef(false)
  const inView = useInView(ref, { amount: 0.35 })
  const [step, setStep] = useState(0)
  const [answers, setAnswers] = useState<Record<string, string>>({})
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [consent, setConsent] = useState(false)
  const [website, setWebsite] = useState('')
  const [status, setStatus] = useState<Status>('idle')

  useEffect(() => {
    if (inView && !seenView.current) {
      seenView.current = true
      trackEvent('cta_view')
    }
  }, [inView])

  useEffect(() => {
    if (step === EMAIL_STEP) trackEvent('cta_email_step_view')
    if (step > 0) headingRef.current?.focus({ preventScroll: true })
  }, [step])

  // A service row elsewhere on the page can answer question 1 for the visitor.
  useEffect(() => {
    const onPick = (event: Event) => {
      const { key, value } = (event as CustomEvent<{ key: string; value: string }>).detail
      trackEvent('cta_answer', { step: 1, question: key, answer: value, origin: 'servicio' })
      setAnswers((prev) => ({ ...prev, [key]: value }))
      setStep((s) => (s === 0 ? 1 : s))
    }
    window.addEventListener(LEAD_EVENT, onPick)
    return () => window.removeEventListener(LEAD_EVENT, onPick)
  }, [])

  const choose = (key: string, option: string) => {
    trackEvent('cta_answer', { step: step + 1, question: key, answer: option })
    setAnswers((prev) => ({ ...prev, [key]: option }))
    window.setTimeout(() => setStep((s) => Math.min(s + 1, EMAIL_STEP)), 220)
  }

  const submit = async (event: FormEvent) => {
    event.preventDefault()
    if (status === 'sending') return
    setStatus('sending')
    try {
      const res = await fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, consent, website, answers }),
      })
      if (!res.ok) throw new Error(String(res.status))
      trackEvent('cta_submit', { ok: true })
      setStatus('sent')
      mascotSay('¡Recibido! David te escribe en menos de 24 horas.')
    } catch {
      trackEvent('cta_submit', { ok: false })
      setStatus('error')
      mascotSay('Vaya, no se ha enviado. Prueba otra vez o escribe a David por correo.', { mood: 'warn' })
    }
  }

  // The mascot points at the first field the browser rejects and says what is wrong.
  const invalid = (event: FormEvent<HTMLFormElement>) => {
    const field = event.target as HTMLInputElement
    if (field !== field.form?.querySelector(':invalid')) return
    const text =
      field.type === 'checkbox'
        ? 'Marca la casilla de privacidad para poder enviarlo.'
        : field.name === 'name'
          ? 'Te falta tu nombre: así David sabe a quién escribe.'
          : field.value
            ? 'Ese correo no parece válido. ¿Lo revisas?'
            : 'Falta tu correo para enviarte la propuesta.'
    mascotSay(text, { mood: 'warn', target: field })
  }

  const done = status === 'sent'
  const label = done ? 'Enviado' : step < EMAIL_STEP ? `Pregunta ${step + 1} de ${questions.length}` : 'Último paso'
  const progress = done ? 1 : step / (questions.length + 1)

  return (
    <MotionConfig reducedMotion="user">
      <section className="v-contact" id="contacto" ref={ref}>
        <div className="v-wrap v-contact-in">
          <aside className="v-ticket" aria-label="Tu proyecto" data-done={done}>
            <p className="v-ticket-title">Tu proyecto</p>
            <dl>
              {questions.map((q) => (
                <div key={q.key} data-filled={Boolean(answers[q.key])}>
                  <dt>{q.label}</dt>
                  <dd>{answers[q.key] ?? 'Por elegir'}</dd>
                </div>
              ))}
              <div data-filled={Boolean(name.trim())}>
                <dt>Nombre</dt>
                <dd>{name.trim() || 'Por escribir'}</dd>
              </div>
              <div data-filled={Boolean(email.trim())}>
                <dt>Correo</dt>
                <dd>{email.trim() || 'Por escribir'}</dd>
              </div>
            </dl>
            <div className="v-ticket-bar" role="progressbar" aria-label="Progreso" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(progress * 100)} aria-valuetext={label}>
              <i style={{ transform: `scaleX(${progress})` }} />
            </div>
            <p className="v-ticket-status">{label}</p>
            {done && <span className="v-ticket-stamp">Enviado</span>}
          </aside>

          <div className="v-contact-main">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div key={done ? 'done' : step} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -16 }} transition={{ duration: 0.28 }}>
                {done ? (
                  <>
                    <h2 ref={headingRef} tabIndex={-1} className="v-contact-q">Recibido, {name.trim().split(' ')[0]}.</h2>
                    <p className="v-contact-sub">Te escribo en menos de 24 horas.</p>
                  </>
                ) : step < EMAIL_STEP ? (
                  <>
                    <h2 ref={headingRef} tabIndex={-1} className="v-contact-q">{questions[step].title}</h2>
                    <div className="v-opts" role="group" aria-label={questions[step].title}>
                      {questions[step].options.map((option) => (
                        <button key={option} type="button" className="v-opt" data-selected={answers[questions[step].key] === option} onClick={() => choose(questions[step].key, option)}>
                          <span aria-hidden="true" />
                          {option}
                        </button>
                      ))}
                    </div>
                  </>
                ) : (
                  <form className="v-contact-form" onSubmit={submit} onInvalidCapture={invalid}>
                    <h2 ref={headingRef} tabIndex={-1} className="v-contact-q">¿Dónde te envío la propuesta?</h2>
                    <label className="v-field">
                      <span>Tu nombre</span>
                      <input type="text" name="name" required maxLength={80} autoComplete="given-name" value={name} onChange={(e) => setName(e.target.value)} />
                    </label>
                    <label className="v-field">
                      <span>Tu correo</span>
                      <input type="email" name="email" required autoComplete="email" inputMode="email" placeholder="tu@email.com" value={email} onChange={(e) => setEmail(e.target.value)} />
                    </label>
                    <input className="lf-trap" type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" value={website} onChange={(e) => setWebsite(e.target.value)} />
                    <label className="v-consent">
                      <input type="checkbox" required checked={consent} onChange={(e) => setConsent(e.target.checked)} />
                      <span>
                        Acepto que me escribas y la <Link href="/politica-de-privacidad">política de privacidad</Link>.
                      </span>
                    </label>
                    <button type="submit" className="v-btn v-btn-lg" disabled={status === 'sending'}>
                      {status === 'sending' ? 'Enviando…' : 'Quiero mi propuesta'}
                    </button>
                    <p className="v-contact-note">Te respondo en menos de 24 horas.</p>
                    <p className="v-contact-error" role="alert">{status === 'error' ? 'No se ha podido enviar. Inténtalo de nuevo o escríbeme a davidvillarduran@icloud.com.' : ''}</p>
                  </form>
                )}
              </motion.div>
            </AnimatePresence>

            {!done && step > 0 && (
              <button type="button" className="v-back" onClick={() => setStep((s) => Math.max(0, s - 1))}>
                <ArrowLeft size={18} aria-hidden="true" /> Atrás
              </button>
            )}
          </div>
        </div>
      </section>
    </MotionConfig>
  )
}
