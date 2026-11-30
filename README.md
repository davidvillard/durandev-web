# durandev

**[durandev.vercel.app](https://durandev.vercel.app)** · Web de durandev, mi marca de desarrollo web y de software en Vigo: páginas web, tiendas online, aplicaciones a medida, SEO y mantenimiento para negocios de Vigo y Galicia.

## Qué incluye

- Home con servicios, proyectos, preguntas frecuentes y cierre con llamada a la acción
- Formulario de contacto en pasos que envía el aviso por correo con [Nodemailer](https://nodemailer.com) por SMTP, desde iCloud Mail (`app/api/lead`)
- Polbo, la mascota, y el chat de preguntas frecuentes (`components/mascot.tsx`, `components/chatbot.tsx`, `lib/chat-knowledge.ts`)
- Aviso legal, política de privacidad y de cookies, con analítica solo tras el consentimiento
- SEO técnico: `sitemap.ts`, `robots.ts`, imágenes Open Graph y verificación de Search Console

## Tecnología

**Next.js** (App Router) · **React 19** · **TypeScript** · **Tailwind CSS 4** · animaciones con **GSAP**, **Lenis** y **Motion** · iconos de `lucide-react` · **Nodemailer** · Vercel Analytics y GA4 con consentimiento. Publicada en **Vercel**.

## Arrancar

```bash
pnpm install
pnpm dev
```

Abre http://localhost:3000.

### Variables de entorno

| Variable | Para qué |
|---|---|
| `SMTP_HOST` | Servidor SMTP (por defecto `smtp.mail.me.com`, iCloud) |
| `SMTP_PORT` | Puerto SMTP (por defecto `587`) |
| `SMTP_USER` | Usuario SMTP: el correo de iCloud |
| `SMTP_PASS` | Contraseña de app de iCloud (appleid.apple.com), no la contraseña normal |
| `LEAD_TO_EMAIL` | Correo que recibe los contactos (por defecto `SMTP_USER`) |
| `LEAD_FROM_EMAIL` | Remitente; con iCloud, el propio correo o un alias (por defecto `SMTP_USER`) |
| `NEXT_PUBLIC_SITE_URL` | URL pública, para el sitemap y las etiquetas canónicas |
