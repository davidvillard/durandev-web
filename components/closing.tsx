import BeamWordmarkFooter from '@/components/ui/beam-wordmark-footer'

const mailIcon = (
  <g fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3.5" y="5.5" width="17" height="13" rx="2.5" />
    <path d="m4.5 7.5 7.5 6 7.5-6" />
  </g>
)

export function SiteFooter() {
  return (
    <BeamWordmarkFooter
      brand="durandev."
      company="David Villar Durán"
      year={2026}
      socials={[
        { label: 'LinkedIn', href: 'https://www.linkedin.com/in/davidvillard/', icon: 'linkedin' },
        { label: 'Instagram', href: 'https://www.instagram.com/durandev_/', icon: 'instagram' },
        { label: 'GitHub', href: 'https://github.com/davidvillard', icon: 'github' },
        { label: 'Email', href: 'mailto:davidvillarduran@icloud.com', icon: mailIcon },
      ]}
      credits={[
        { lead: 'Desarrollador web y de software en ', label: 'Cangas, Vigo y Galicia' },
        { label: 'davidvillarduran@icloud.com', href: 'mailto:davidvillarduran@icloud.com' },
      ]}
      columns={[
        {
          title: 'Enlaces',
          links: [
            { label: 'Servicios', href: '#servicios' },
            { label: 'Sobre mí', href: '#sobre-mi' },
            { label: 'Proyectos', href: '#trabajos' },
            { label: 'Contacto', href: '#contacto' },
          ],
        },
        {
          title: 'Legal',
          links: [
            { label: 'Aviso legal', href: '/aviso-legal' },
            { label: 'Privacidad', href: '/politica-de-privacidad' },
            { label: 'Cookies', href: '/politica-de-cookies' },
          ],
        },
      ]}
      background="#050505"
      ink="#f5f5f7"
      muted="#5f5f5f"
      accent="#ff7a1a"
      animate={false}
      wordTop="#656565"
      wordFoot="#101010"
      fontSans="var(--font-inter), Arial, sans-serif"
      wordWeight={700}
    />
  )
}
