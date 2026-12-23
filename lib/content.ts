/** The home page's copy and data, shared by its sections. */

export const CONTACT = {
  email: 'davidvillarduran@icloud.com',
  socials: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/davidvillard/' },
    { label: 'Instagram', href: 'https://www.instagram.com/durandev_/' },
    { label: 'GitHub', href: 'https://github.com/davidvillard' },
  ],
}

export const NAV = [
  { label: 'Servicios', href: '#servicios' },
  { label: 'Trabajos', href: '#trabajos' },
  { label: 'Proceso', href: '#proceso' },
  { label: 'Sobre mí', href: '#sobre-mi' },
  { label: 'Preguntas', href: '#preguntas' },
  { label: 'Contacto', href: '#contacto' },
]

export type ServiceDemo = 'web' | 'tienda' | 'app' | 'seo' | 'mantenimiento'

/** `option` is the answer it pre-selects in the contact funnel. */
export const SERVICES: { id: ServiceDemo; option: string; title: string; text: string; tag: string }[] = [
  { id: 'web', option: 'Una web nueva', title: 'Diseño y desarrollo web', text: 'Diseño y programo webs rápidas y claras que convierten visitas en contactos.', tag: 'Next.js y React' },
  { id: 'tienda', option: 'Una tienda online', title: 'Tiendas online', text: 'Monto tu tienda online con WooCommerce, lista para vender y crecer contigo.', tag: 'WooCommerce' },
  { id: 'app', option: 'Una aplicación a medida', title: 'Aplicaciones a medida', text: 'Programo aplicaciones para el día a día de tu negocio: clientes, presupuestos, citas o trabajo desde la tablet, también sin conexión.', tag: 'Software a medida' },
  { id: 'seo', option: 'Salir en Google', title: 'SEO local', text: 'Optimizo tu web para que te encuentren en Cangas cuando te buscan.', tag: 'SEO técnico' },
  { id: 'mantenimiento', option: 'Mantenimiento web', title: 'Mantenimiento web', text: 'Mantengo tu web al día y resuelvo los cambios que necesites, sin sustos.', tag: 'Soporte' },
]

export type Project = { slug: string; name: string; blurb: string; stack: string[]; url: string; href?: string; label: string }

// The ones visitors can open come first; then the rest. Each group goes from most to least important.
export const PROJECTS: Project[] = [
  { slug: 'quecochees', name: '¿Qué coche es?', blurb: 'Identifica un coche por foto, con ficha técnica y precio.', stack: ['Next.js', 'React'], url: 'quecochees.es', href: 'https://quecochees.es', label: 'Ver la web' },
  { slug: 'anden', name: 'Andén', blurb: 'Retrasos de Renfe y Cercanías en directo.', stack: ['Web app', 'Datos en directo'], url: 'andentren.es', href: 'https://andentren.es', label: 'Ver la web' },
  { slug: 'votar-sabiendo', name: 'Votar Sabiendo', blurb: 'Fichas verificadas de los candidatos a las elecciones generales, con la fuente de cada dato.', stack: ['Next.js', 'Datos verificados'], url: 'votar-sabiendo.vercel.app', href: 'https://votar-sabiendo.vercel.app', label: 'Ver la web' },
  { slug: 'stackhub', name: 'StackHub', blurb: 'Recursos gratis para diseño web, en un solo sitio.', stack: ['React', 'Tailwind'], url: 'stackhub.netlify.app', href: 'https://stackhub.netlify.app', label: 'Ver la web' },
  { slug: 'orla', name: 'Orla', blurb: 'App a medida para una tienda de ventanas de PVC: obras, presupuestos, proveedores y medidas desde la tablet, también sin conexión.', stack: ['App a medida', 'React', 'Supabase'], url: 'Orla', label: 'App en desarrollo' },
  { slug: 'llavero', name: 'Llavero', blurb: 'Gestor de contraseñas cifrado en el navegador, con extensión para Chrome que rellena, genera y guarda contraseñas.', stack: ['Extensión de Chrome', 'Cifrado', 'Firebase'], url: 'Llavero', label: 'Extensión de Chrome' },
  { slug: 'tilo', name: 'Tilo', blurb: 'Presupuesto del hogar: sueldos, gastos por categoría, objetivo de ahorro e informe mensual, compartido en familia.', stack: ['App web', 'React', 'Supabase'], url: 'Tilo', label: 'App en desarrollo' },
  { slug: 'huella-de-puri', name: 'La Huella de Puri', blurb: 'Tienda online de piezas hechas a mano.', stack: ['Tienda online', 'Artesanía'], url: 'La Huella de Puri', label: 'Proyecto de cliente' },
]

export const STEPS = [
  { title: 'Cuéntame', text: 'Dime qué necesitas, qué quieres conseguir y qué te preocupa.' },
  { title: 'Te propongo', text: 'Defino una solución clara, con alcance y prioridades.' },
  { title: 'Construyo', text: 'Diseño y desarrollo, con revisiones contigo en cada paso.' },
  { title: 'Publico', text: 'Lanzo, mido y dejo todo listo para que sigas creciendo.' },
]

export const FACTS = [
  { title: 'Aparece en Google', text: 'Cuido el SEO y la velocidad desde el primer día.' },
  { title: 'Habla conmigo directamente', text: 'Sin intermediarios, de la idea a la publicación.' },
  { title: 'Usa lo que te encaje', text: 'Next.js, WordPress o WooCommerce: elijo lo que mejor te sirva.' },
]

export const FAQS: [string, string][] = [
  ['¿Qué servicios ofreces?', 'Hago páginas web, tiendas online, aplicaciones a medida, SEO y mantenimiento web. Me centro en eso para hacerlo bien.'],
  ['¿Trabajas con negocios fuera de Cangas?', 'Sí. Trabajo en Vigo, en toda Galicia y en remoto para cualquier punto de España.'],
  ['¿WordPress o Next.js?', 'Depende de tu objetivo. Elijo la tecnología que encaje con tu equipo, tu presupuesto y lo que necesites editar tú.'],
  ['¿Haces SEO?', 'Sí: cuido la estructura, el rendimiento, el SEO técnico y las bases locales. El alcance exacto lo defino contigo en la propuesta.'],
  ['¿Cómo empezamos?', 'Cuéntame qué necesitas en el formulario y te respondo para entender tu proyecto, sin compromiso.'],
]
