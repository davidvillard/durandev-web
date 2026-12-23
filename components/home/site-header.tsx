'use client'

import { useEffect, useRef, useState } from 'react'
import { CONTACT, NAV } from '@/lib/content'
import { smoothScroll } from '@/lib/smooth-scroll'

/** Logo, quote button and a full-screen menu. */
export function SiteHeader() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const menu = useRef<HTMLDivElement>(null)
  const toggle = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    document.documentElement.classList.add('v-locked')
    smoothScroll.lenis?.stop()
    // Everything behind the menu goes inert so keyboard focus stays inside it.
    const behind = document.querySelectorAll('main, footer, .orb, .consent-tab')
    behind.forEach((el) => el.setAttribute('inert', ''))
    menu.current?.querySelector('a')?.focus()
    return () => {
      window.removeEventListener('keydown', onKey)
      document.documentElement.classList.remove('v-locked')
      smoothScroll.lenis?.start()
      behind.forEach((el) => el.removeAttribute('inert'))
      toggle.current?.focus()
    }
  }, [open])

  return (
    <header className={`v-header${scrolled ? ' is-solid' : ''}${open ? ' is-open' : ''}`}>
      <a className="v-skip" href="#servicios">Saltar al contenido</a>
      <div className="v-wrap v-header-in">
        <a href="#top" className="v-brand" onClick={() => setOpen(false)}>
          <img src="/logo.png" alt="" width={22} height={25} />
          <span>durandev.</span>
        </a>
        <div className="v-header-actions">
          <a className="v-btn v-btn-sm" href="#contacto" data-track="cabecera" data-magnetic>
            Pide presupuesto
          </a>
          <button ref={toggle} type="button" className="v-menu-btn" aria-expanded={open} aria-controls="v-menu" onClick={() => setOpen(!open)}>
            <span>{open ? 'Cerrar' : 'Menú'}</span>
            <i aria-hidden="true" />
          </button>
        </div>
      </div>

      <div id="v-menu" ref={menu} className="v-menu" data-open={open} inert={!open} data-lenis-prevent>
        <nav className="v-wrap" aria-label="Secciones">
          <ul className="v-menu-links">
            {NAV.map((link, i) => (
              <li key={link.href} style={{ '--i': i } as React.CSSProperties}>
                <a href={link.href} onClick={() => setOpen(false)}>{link.label}</a>
              </li>
            ))}
          </ul>
          <div className="v-menu-foot">
            <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
            <ul>
              {CONTACT.socials.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer">{s.label}</a>
                </li>
              ))}
            </ul>
          </div>
        </nav>
      </div>
    </header>
  )
}
