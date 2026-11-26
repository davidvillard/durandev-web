# Pendiente

## Resend (envío de avisos del formulario) — sin configurar

Mientras se use el remitente de pruebas `onboarding@resend.dev`, Resend solo entrega al correo con el que se creó la cuenta. El destino es `davidvillarduran@icloud.com`.

- Crear la cuenta de Resend con `davidvillarduran@icloud.com` (o verificar un dominio propio para poder enviar a cualquier correo).
- Generar una API key nueva (la de `.env.local` se compartió por chat: no usarla en producción).
- Añadir en Vercel → Settings → Environment Variables:
  - `RESEND_API_KEY`
  - `LEAD_TO_EMAIL=davidvillarduran@icloud.com`
  - `LEAD_FROM_EMAIL=onboarding@resend.dev` (o el remitente del dominio verificado)
  - `NEXT_PUBLIC_SITE_URL=https://durandev.vercel.app`
- Probar el formulario en producción y mirar la carpeta de spam.

## Publicación

- Comprobar en Vercel → Deployments por qué `durandev.vercel.app` daba 404 (despliegue fallido, framework o dominio).
- Search Console: verificar el sitio y enviar `sitemap.xml`; probar también Bing Webmaster Tools.
- Comprobar que el Instagram `durandev_` existe y que el apellido de los textos legales es el correcto.
- Dominio propio (por ejemplo `durandev.es`) y apuntarlo a Vercel.

## Contenido

- Url de La Huella de Puri para enlazar el proyecto.
- Definir plazos habituales, condiciones de pago y rangos orientativos, y reflejarlos en el chatbot (`lib/chat-knowledge.ts`).
- Crear y optimizar Google Business Profile.
- Conseguir reseñas reales y enlaces de directorios locales.
- Páginas de servicios por ciudad y blog, si se quiere más SEO local.

## Arranque local

```bash
pnpm install
pnpm dev
```

La web estará disponible en `http://localhost:3000`.
