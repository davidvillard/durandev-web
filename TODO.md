# Pendiente

## Correo del formulario (Nodemailer + iCloud): falta la contraseña de app

El formulario envía los avisos desde `davidvillarduran@icloud.com` a `davidvillarduran@icloud.com` con Nodemailer por SMTP. Falta la contraseña de app de iCloud; hasta ponerla, el formulario de producción responde con error en vez de aceptar contactos que no llegarían.

- Crear una contraseña de app: appleid.apple.com > Inicio de sesión y seguridad > Contraseñas de app (hace falta tener activada la verificación en dos pasos).
- Ponerla en `.env.local` como `SMTP_PASS` para probar en local.
- Añadir en Vercel > Settings > Environment Variables y volver a desplegar:
  - `SMTP_USER=davidvillarduran@icloud.com`
  - `SMTP_PASS=` la contraseña de app
  - `LEAD_TO_EMAIL=davidvillarduran@icloud.com`
  - `NEXT_PUBLIC_SITE_URL=https://durandev.vercel.app`
  - Borrar `RESEND_API_KEY` y `LEAD_FROM_EMAIL=onboarding@resend.dev` si se llegaron a crear.
- Probar el formulario en producción y mirar la carpeta de spam.

## Publicación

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
