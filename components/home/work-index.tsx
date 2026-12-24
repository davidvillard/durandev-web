'use client'

import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { PROJECTS } from '@/lib/content'

gsap.registerPlugin(useGSAP)

/**
 * Projects as an index of names. With a mouse, a preview of the hovered project floats next to
 * the cursor; on touch screens each row shows its own thumbnail.
 */
export function WorkIndex() {
  const root = useRef<HTMLElement>(null)
  const preview = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      gsap.matchMedia().add('(hover: hover) and (pointer: fine)', () => {
        const box = preview.current!
        const shots = gsap.utils.toArray<HTMLElement>('.v-preview-shot', box)
        const x = gsap.quickTo(box, 'x', { duration: 0.6, ease: 'power3.out' })
        const y = gsap.quickTo(box, 'y', { duration: 0.6, ease: 'power3.out' })
        gsap.set(box, { xPercent: 12, yPercent: -55, scale: 0.6, autoAlpha: 0 })

        const move = (e: PointerEvent) => {
          x(e.clientX)
          y(e.clientY)
        }
        // `overwrite` stops a half-done entrance from finishing after the exit and leaving the box on screen.
        const enter = (i: number) => {
          shots.forEach((s, j) => gsap.to(s, { autoAlpha: j === i ? 1 : 0, duration: 0.35, overwrite: 'auto' }))
          gsap.to(box, { autoAlpha: 1, scale: 1, duration: 0.45, ease: 'power3.out', overwrite: 'auto' })
        }
        const leave = () => gsap.to(box, { autoAlpha: 0, scale: 0.6, duration: 0.35, ease: 'power3.in', overwrite: 'auto' })

        const rows = gsap.utils.toArray<HTMLElement>('.v-work-row')
        const offs = rows.map((row, i) => {
          const on = () => enter(i)
          row.addEventListener('pointerenter', on)
          row.addEventListener('pointerleave', leave)
          return () => {
            row.removeEventListener('pointerenter', on)
            row.removeEventListener('pointerleave', leave)
          }
        })
        window.addEventListener('pointermove', move)
        return () => {
          window.removeEventListener('pointermove', move)
          offs.forEach((off) => off())
        }
      })
    },
    { scope: root },
  )

  return (
    <section className="v-work" id="trabajos" ref={root}>
      <div className="v-wrap">
        <h2 className="v-h2">Proyectos que he construido.</h2>
        <ul className="v-work-list">
          {PROJECTS.map((p) => {
            const inner = (
              <>
                <img className="v-work-thumb" src={`/proyectos/${p.slug}.webp`} alt="" loading="lazy" />
                <h3 className="v-work-name">{p.name}</h3>
                <span className="v-work-blurb">{p.blurb}</span>
                <span className="v-work-stack">{p.stack.join(', ')}</span>
                <span className="v-work-go">{p.label}</span>
              </>
            )
            return (
              <li key={p.slug}>
                {p.href ? (
                  <a className="v-work-row" href={p.href} target="_blank" rel="noreferrer" data-track={`proyecto:${p.slug}`} data-cursor-label="Ver web">
                    {inner}
                  </a>
                ) : (
                  <div className="v-work-row">{inner}</div>
                )}
              </li>
            )
          })}
        </ul>
        <div className="v-work-cta">
          <p>¿Quieres una web así para tu negocio?</p>
          <a className="v-btn" href="#contacto" data-track="puente:proyectos" data-magnetic>Cuéntame tu proyecto</a>
        </div>
      </div>

      <div className="v-preview" ref={preview} aria-hidden="true">
        {PROJECTS.map((p) => (
          <div key={p.slug} className="v-preview-shot" style={{ backgroundImage: `url(/proyectos/${p.slug}.webp)` }} />
        ))}
      </div>
    </section>
  )
}
