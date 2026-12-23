import { HomePage } from '@/components/home-page'
import { SITE_URL } from '@/lib/site'

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: 'durandev · Desarrollador web y de software',
  url: SITE_URL,
  image: `${SITE_URL}/web-app-manifest-512x512.png`,
  email: 'davidvillarduran@icloud.com',
  description: 'Páginas web, tiendas online, aplicaciones a medida, SEO y mantenimiento web para negocios de Cangas do Morrazo, Vigo y Galicia.',
  areaServed: [{ '@type': 'City', name: 'Cangas do Morrazo' }, { '@type': 'City', name: 'Vigo' }, { '@type': 'AdministrativeArea', name: 'Galicia' }],
  address: { '@type': 'PostalAddress', addressLocality: 'Cangas', addressRegion: 'Galicia', addressCountry: 'ES' },
  sameAs: ['https://www.instagram.com/durandev_/', 'https://github.com/davidvillard', 'https://www.linkedin.com/in/davidvillard/'],
}

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />
      <HomePage />
    </>
  )
}

export const metadata = {
  title: 'Desarrollador web y de software en Cangas | durandev',
  description: 'Desarrollo webs rápidas, tiendas online y aplicaciones a medida para negocios de Cangas do Morrazo, Vigo y Galicia. También SEO y mantenimiento web.',
  alternates: { canonical: '/' },
  openGraph: { title: 'Desarrollador web y de software en Cangas', description: 'Webs y aplicaciones que ayudan a negocios locales a crecer.', type: 'website', url: '/', siteName: 'durandev', locale: 'es_ES' },
}

export const revalidate = 3600

export function generateStaticParams() { return [] }

