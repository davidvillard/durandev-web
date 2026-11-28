'use client'

import { useState } from 'react'
import { FAQS } from '@/lib/content'
import { trackEvent } from '@/lib/track'

/** Questions on the left, the chosen answer large on the right; an accordion on small screens. */
export function FaqPanel() {
  const [open, setOpen] = useState(0)

  return (
    <section className="v-faq" id="preguntas">
      <div className="v-wrap">
        <h2 className="v-h2">Lo que suelen preguntarme.</h2>
        <ul className="v-faq-list">
          {FAQS.map(([question, answer], i) => (
            <li key={question} data-open={open === i}>
              <button
                type="button"
                className="v-faq-q"
                aria-expanded={open === i}
                aria-controls={`v-faq-a-${i}`}
                onClick={() => {
                  if (open !== i) trackEvent('faq_open', { question: i + 1 })
                  setOpen(i)
                }}
              >
                {question}
              </button>
              <div id={`v-faq-a-${i}`} className="v-faq-a" hidden={open !== i}>
                <p>{answer}</p>
              </div>
            </li>
          ))}
        </ul>
        <p className="v-faq-more">
          ¿No encuentras tu respuesta? <a href="#contacto" data-track="puente:faq">Escríbeme y lo resolvemos.</a>
        </p>
      </div>
    </section>
  )
}
