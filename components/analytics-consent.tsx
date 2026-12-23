'use client'

import Link from 'next/link'
import Script from 'next/script'
import { useEffect, useRef, useState } from 'react'
import { Cookie, X } from 'lucide-react'

const GA_ID = 'G-T3EJZDM4RY'
const KEY = 'consent-analytics'

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void
  }
}

type Choice = 'granted' | 'denied'
type View = 'tab' | 'notice' | 'settings'

/** Borra las cookies que Analytics dejó mientras había permiso. */
function clearAnalyticsCookies() {
  const names = document.cookie.split('; ').map((c) => c.split('=')[0]).filter((name) => name.startsWith('_ga'))
  const host = location.hostname.replace(/^www\./, '')
  for (const name of names) {
    for (const domain of ['', `; domain=${host}`]) document.cookie = `${name}=; max-age=0; path=/${domain}`
  }
}

/**
 * Google Analytics 4 con Consent Mode: sin cookies hasta que el visitante acepta. Después de elegir
 * queda una pestaña «Cookies» abajo a la izquierda para ver la elección y cambiarla.
 */
export function AnalyticsConsent() {
  // null hasta leer lo guardado, para no pintar nada en el servidor.
  const [view, setView] = useState<View | null>(null)
  const [choice, setChoice] = useState<Choice | null>(null)
  const [stats, setStats] = useState(false)
  const panel = useRef<HTMLDivElement>(null)
  const tab = useRef<HTMLButtonElement>(null)
  const moveFocus = useRef(false)

  useEffect(() => {
    let saved: string | null = null
    try {
      saved = localStorage.getItem(KEY)
    } catch {
      // sin almacenamiento: se pregunta en cada visita
    }
    if (saved === 'granted' || saved === 'denied') {
      setChoice(saved)
      setView('tab')
    } else {
      setView('notice')
    }
  }, [])

  // Al abrir o cerrar, el foco del teclado sigue a lo que se ve. El primer aviso no lo roba.
  useEffect(() => {
    if (!moveFocus.current) return
    moveFocus.current = false
    const target = view === 'tab' ? tab.current : panel.current
    target?.focus({ preventScroll: true })
  }, [view])

  function show(next: View) {
    moveFocus.current = true
    if (next === 'settings') setStats(choice === 'granted')
    setView(next)
  }

  function choose(next: Choice) {
    try {
      localStorage.setItem(KEY, next)
    } catch {
      // sin almacenamiento: se volverá a preguntar
    }
    window.gtag?.('consent', 'update', { analytics_storage: next })
    if (next === 'denied') clearAnalyticsCookies()
    setChoice(next)
    show('tab')
  }

  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
      <Script id="ga4" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];
function gtag(){dataLayer.push(arguments);}
window.gtag=gtag;
gtag('consent','default',{analytics_storage:'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
try{if(localStorage.getItem('${KEY}')==='granted')gtag('consent','update',{analytics_storage:'granted'});}catch(e){}
gtag('js',new Date());
gtag('config','${GA_ID}');`}
      </Script>
      {view === 'tab' && (
        <button ref={tab} type="button" className="consent-tab" aria-haspopup="dialog" onClick={() => show('notice')}>
          <Cookie size={18} aria-hidden="true" />
          Cookies
        </button>
      )}
      {(view === 'notice' || view === 'settings') && (
        <div
          ref={panel}
          className="consent"
          role="dialog"
          aria-label="Cookies"
          tabIndex={-1}
          onKeyDown={(e) => {
            if (e.key === 'Escape' && choice) show('tab')
          }}
        >
          <p className="consent-title">
            <Cookie size={20} aria-hidden="true" />
            Cookies
          </p>
          {choice && (
            <button type="button" className="consent-close" aria-label="Cerrar sin cambiar nada" onClick={() => show('tab')}>
              <X size={18} aria-hidden="true" />
            </button>
          )}
          {view === 'notice' ? (
            <>
              <p>
                {choice
                  ? `Las estadísticas de Google Analytics están ${choice === 'granted' ? 'activadas' : 'desactivadas'}. Puedes cambiarlo cuando quieras.`
                  : 'Uso Google Analytics para medir las visitas. Solo se activa si aceptas.'}{' '}
                <Link href="/politica-de-cookies">Más información</Link>
              </p>
              <div className="consent-actions">
                <button type="button" onClick={() => choose('denied')}>Rechazar</button>
                <button type="button" onClick={() => show('settings')}>Configurar</button>
                <button type="button" className="is-primary" onClick={() => choose('granted')}>Aceptar</button>
              </div>
            </>
          ) : (
            <>
              <div className="consent-row">
                <p><strong>Necesarias</strong> Recuerdan tu elección en este aviso.</p>
                <span>Siempre activas</span>
              </div>
              <label className="consent-row">
                <p><strong>Estadísticas</strong> Google Analytics mide las visitas de forma agregada.</p>
                <input type="checkbox" role="switch" checked={stats} onChange={(e) => setStats(e.target.checked)} />
              </label>
              <div className="consent-actions">
                <button type="button" onClick={() => show('notice')}>Volver</button>
                <button type="button" className="is-primary" onClick={() => choose(stats ? 'granted' : 'denied')}>Guardar</button>
              </div>
            </>
          )}
        </div>
      )}
    </>
  )
}
