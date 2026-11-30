# Pendiente

## Formulario de contacto (Web3Forms): falta la clave

El formulario envía los contactos a Web3Forms, que los reenvía a `davidvillarduran@icloud.com`. Falta la clave; hasta ponerla, el formulario de producción muestra un error en vez de fingir que envía.

- Pedir la clave gratis en https://web3forms.com con `davidvillarduran@icloud.com` (llega por correo).
- Ponerla en `.env.local` como `NEXT_PUBLIC_WEB3FORMS_KEY` para probar en local.
- Añadirla en Vercel > Settings > Environment Variables como `NEXT_PUBLIC_WEB3FORMS_KEY` y volver a desplegar: al empezar por `NEXT_PUBLIC_` se mete en la web al compilar, así que sin desplegar de nuevo no se aplica.
- Borrar en Vercel las variables que ya no se usan, si se llegaron a crear: `RESEND_API_KEY`, `SMTP_*`, `LEAD_TO_EMAIL`, `LEAD_FROM_EMAIL`.
- Enviar un contacto de prueba en producción y mirar la carpeta de spam.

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
