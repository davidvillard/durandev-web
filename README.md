# durandev

**[durandev.vercel.app](https://durandev.vercel.app)** · Web de durandev, mi marca de desarrollo web y de software en Cangas: páginas web, tiendas online, aplicaciones a medida, SEO y mantenimiento para negocios de Cangas, Vigo y Galicia.

## Qué incluye

- Home con servicios, proyectos, preguntas frecuentes y cierre con llamada a la acción
- Formulario de contacto en pasos que envía el aviso por correo con [Web3Forms](https://web3forms.com) desde el navegador (`lib/send-lead.ts`)
- Polbo, la mascota, y el chat de preguntas frecuentes (`components/mascot.tsx`, `components/chatbot.tsx`, `lib/chat-knowledge.ts`)
- Aviso legal, política de privacidad y de cookies, con analítica solo tras el consentimiento
- SEO técnico: `sitemap.ts`, `robots.ts`, imágenes Open Graph y verificación de Search Console

## Tecnología

**Next.js** (App Router) · **React 19** · **TypeScript** · **Tailwind CSS 4** · animaciones con **GSAP**, **Lenis** y **Motion** · iconos de `lucide-react` · **Web3Forms** · Vercel Analytics y GA4 con consentimiento. Publicada en **Vercel**.

## Arrancar

```bash
pnpm install
pnpm dev
```

Abre http://localhost:3000.

### Variables de entorno

| Variable | Para qué |
|---|---|
| `NEXT_PUBLIC_WEB3FORMS_KEY` | Clave de Web3Forms para el formulario de contacto (pública; los avisos llegan al correo con el que se pidió) |
| `NEXT_PUBLIC_SITE_URL` | URL pública, para el sitemap y las etiquetas canónicas |
