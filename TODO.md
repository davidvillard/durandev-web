# Pendiente

## Formulario de contacto (Web3Forms): falta probarlo

El formulario envía los contactos a Web3Forms, que los reenvía al correo con el que se pidió la clave. La clave ya está puesta en producción (comprobado el 24 de diciembre de 2026).

- Enviar un contacto de prueba en producción y comprobar que llega a `davidvillarduran@icloud.com`; mirar también la carpeta de spam.
- Para probar envíos en local, poner la misma clave en `.env.local` como `NEXT_PUBLIC_WEB3FORMS_KEY`. Sin ella, el contacto solo sale en la consola.
- Borrar en Vercel las variables que ya no se usan, si se llegaron a crear: `RESEND_API_KEY`, `SMTP_*`, `LEAD_TO_EMAIL`, `LEAD_FROM_EMAIL`.

## Más adelante: pasar el formulario a Nodemailer

Web3Forms es lo provisional. Cuando haga falta más control (correo con diseño propio y logo, sin límite mensual, sin intermediarios), volver a Nodemailer. La versión hecha está en la etiqueta `v2.3.0` (`app/api/lead/route.ts`): validación en el servidor, campo trampa, plantilla HTML y envío por SMTP de iCloud.

Antes de publicarlo, falta lo que no tenía la 2.3.0:
- Límite de envíos por IP (por ejemplo con Upstash o Vercel KV), para que un bot no use la ruta para mandar cientos de correos desde la cuenta y Apple la bloquee.
- Contraseña de app de iCloud guardada en Vercel como variable "Sensitive" (`SMTP_USER`, `SMTP_PASS`, `LEAD_TO_EMAIL`).
- Con dominio propio (por ejemplo `durandev.es`), mejor un servicio de envío como Resend o Brevo con el dominio verificado que el iCloud personal.
- Al cambiar, quitar Web3Forms de la política de privacidad y la variable `NEXT_PUBLIC_WEB3FORMS_KEY`.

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
