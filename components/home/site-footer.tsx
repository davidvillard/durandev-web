import { CONTACT, NAV } from '@/lib/content'

const LEGAL_LINKS = [
  { label: 'Aviso legal', href: '/aviso-legal' },
  { label: 'Privacidad', href: '/politica-de-privacidad' },
  { label: 'Cookies', href: '/politica-de-cookies' },
]

const WORD = '¿Hablamos?'

/** A big invitation to write, the email, and the usual links. */
export function SiteFooter() {
  return (
    <footer className="v-footer">
      <div className="v-wrap">
        <h2 className="v-footer-word">
          <span className="sr-only">{WORD}</span>
          {[...WORD].map((ch, i) => (
            <span key={i} aria-hidden="true">
              {ch}
            </span>
          ))}
        </h2>
        <a className="v-footer-mail" href={`mailto:${CONTACT.email}`} data-magnetic data-track="pie:email">
          {CONTACT.email}
        </a>

        <div className="v-footer-cols">
          <nav aria-label="Secciones">
            <ul>
              {NAV.map((l) => (
                <li key={l.href}><a href={l.href}>{l.label}</a></li>
              ))}
            </ul>
          </nav>
          <ul aria-label="Redes">
            {CONTACT.socials.map((s) => (
              <li key={s.label}><a href={s.href} target="_blank" rel="noopener noreferrer">{s.label}</a></li>
            ))}
          </ul>
          <ul aria-label="Legal">
            {LEGAL_LINKS.map((l) => (
              <li key={l.href}><a href={l.href}>{l.label}</a></li>
            ))}
          </ul>
        </div>

        <div className="v-footer-base">
          <span>© {new Date().getFullYear()} David Villar Durán</span>
          <span>Hecho en Vigo</span>
        </div>
      </div>
    </footer>
  )
}
