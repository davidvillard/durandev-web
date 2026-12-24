# Cambios

Versionado `MAJOR.MINOR.PATCH`:

- **MAJOR** (2.0.0): rediseño o cambio que rompe lo anterior.
- **MINOR** (1.1.0): funcionalidad o sección nueva.
- **PATCH** (1.0.1): arreglo, texto, color o ajuste pequeño.

Cada versión se publica con una etiqueta de git `vX.Y.Z`. Las versiones en desarrollo de un rediseño llevan sufijo (`2.0.0-alpha.1`) y viven en su rama hasta publicarse.

## 2.6.5

- Trabajos: la vista previa de un proyecto ya no se queda flotando sobre otras secciones al bajar rápido

## 2.6.4

- "Sobre mí": las tarjetas se oscurecían antes de que nada las tapase, porque las posiciones se calculaban solo al cargar. Ahora el tono depende de cuánto está tapada cada una en ese momento

## 2.6.3

- Pie: las letras de "durandev." ya no se cortan por la derecha (se notaba en la "v")

## 2.6.2

- "Sobre mí": las tarjetas vuelven al gris de siempre, todas iguales; cada una se oscurece poco a poco solo cuando le cae otra encima

## 2.6.1

- "Sobre mí": las tarjetas son claras y cada una se vuelve oscura mientras la siguiente la tapa; la última se queda clara. Ahora también se apilan en el móvil
- Pie más ligero: el haz de luz se queda quieto (antes repintaba todo el pie en cada fotograma) y la luz que sigue al ratón cuesta mucho menos

## 2.6.0

Los servicios pasan solos, los proyectos que se pueden visitar van primero y ya no se cortan letras.

- Servicios: cambian solos cada 6 segundos, con una línea que marca el tiempo, en vez de al hacer scroll. Se paran al elegir uno y se pausan con el ratón encima o fuera de la vista; con "reducir movimiento" no cambian solos
- Trabajos: primero los que se pueden abrir (¿Qué coche es?, Andén, Votar Sabiendo y StackHub) y después Orla, Llavero, Tilo y La Huella de Puri. Orla y Tilo pasan a "App en desarrollo"
- "Sobre mí": cada tarjeta se ve clara y se oscurece solo cuando la siguiente la tapa (antes se ponía negra de golpe)
- Letras cortadas: títulos, portada, palabra que rota y menú dejan sitio a la g, la p, la q y las tildes; el menú se ajusta a la altura de la pantalla
- Portada: fuera "Escribo desde Cangas" y la hora

## 2.5.0

Cangas pasa a ser la zona principal y las cookies se pueden configurar y cambiar en cualquier momento.

- Título, descripción, datos para Google, portada, "Sobre mí", preguntas, pie, chat y README hablan de Cangas; Vigo y Galicia quedan como zona ampliada
- El formulario pregunta por "En Cangas", "En Vigo", "En otra parte de Galicia" o "Fuera de Galicia", y las mini demos usan Cangas, Coiro, Darbo y Aldán
- El aviso de cookies añade "Configurar", con un interruptor para las estadísticas (apagado por defecto)
- Después de elegir queda una pestaña "Cookies" abajo a la izquierda, que dice qué hay activado y permite cambiarlo; al retirar el permiso se borran las cookies de Analytics
- Arreglado en móvil: las pestañas de servicios ensanchaban la página y sacaban de la pantalla el botón de menú, a Polbo y el aviso de cookies
- Política de cookies actualizada

## 2.4.0

El formulario de contacto pasa a Web3Forms y sustituye a la 2.3.0 (Nodemailer), que no llegó a publicarse.

- El navegador envía el contacto a Web3Forms, que lo reenvía a `davidvillarduran@icloud.com`; asunto con el nombre del contacto y "Responder" directo a su correo
- Sin contraseñas guardadas: solo `NEXT_PUBLIC_WEB3FORMS_KEY`, que es pública por diseño
- Se quitan la ruta `/api/lead`, Nodemailer y las variables SMTP; el campo trampa contra bots sigue en el formulario
- Sin clave, en local se puede recorrer el formulario (el contacto sale en la consola) y en producción se muestra un error en vez de fingir el envío
- Política de privacidad, README y TODO actualizados (Web3Forms como destinatario de los datos)

## 2.3.0

El formulario de contacto envía los avisos con Nodemailer por SMTP, desde y hacia `davidvillarduran@icloud.com`, en lugar de Resend.

- Variables nuevas: `SMTP_HOST` (por defecto `smtp.mail.me.com`), `SMTP_PORT` (587), `SMTP_USER`, `SMTP_PASS` (contraseña de app de iCloud) y `LEAD_TO_EMAIL`; desaparece `RESEND_API_KEY`
- El asunto lleva el nombre del contacto y "Responder" va directo a su correo
- Si falta la configuración, producción sigue rechazando el contacto (503) en vez de aceptar algo que no llegaría; si el servidor de correo falla, responde 502 y lo deja en el registro
- Política de privacidad, README y TODO actualizados (Apple/iCloud en lugar de Resend)

## 2.2.0

David se presenta también como desarrollador de software.

- Servicio nuevo, "Aplicaciones a medida", con su mini demo: tres obras de Vigo (Coia, Teis, Bouzas) pasan de "Por medir" a "Aceptada"
- El formulario de contacto añade la opción "Una aplicación a medida"
- El chat responde sobre aplicaciones a medida (apps, programas de gestión, extensiones…) y ya no las trata como algo que no se hace; cuando alguien dice "mi taller" responde "tu taller"
- Textos, título de la página, datos para Google, pie, aviso legal y README hablan de "desarrollador web y de software" e incluyen las aplicaciones a medida

## 2.1.0

Cuatro proyectos nuevos en "Trabajos", ordenados por peso y nivel.

- Orla: app a medida para una tienda de ventanas de PVC (cliente, privada). Captura del modo prueba con datos inventados
- Llavero: gestor de contraseñas cifrado con extensión de Chrome. Captura de la pantalla de entrada
- Tilo: presupuesto del hogar compartido (uso privado). Captura con datos de ejemplo
- Votar Sabiendo: fichas verificadas de candidatos, con enlace a la web publicada
- Orden: Orla, Llavero, Tilo, ¿Qué coche es?, Andén, Votar Sabiendo, La Huella de Puri y StackHub

## 2.0.1

- El botón "Aceptar" del aviso de cookies se veía blanco sobre blanco; ahora es naranja con texto negro

## 2.0.0

Rediseño completo publicado. Reúne las versiones 2.0.0-alpha.1 a 2.0.0-rc.1:

- Todas las secciones con estructura nueva y el mismo contenido: hero de píxeles con negocio rotando, servicios con mini demos, proyectos en índice con vista previa flotante, proceso como camino, "Sobre mí" con tarjetas apiladas, preguntas en dos columnas y contacto con ficha que se rellena
- Polbo, la mascota: saluda, comenta secciones, corrige el formulario, responde en el chat, se duerme y se despide
- Scroll suave (Lenis) y animaciones con GSAP; todo respeta "reducir movimiento"
- Cabecera con menú a pantalla completa y cursor propio con botones magnéticos
- Limpieza de CSS, dependencias y archivos antiguos, y mejoras de accesibilidad

## 2.0.0-rc.1

Pulido antes de publicar (rama `redesign-v2`, sin publicar).

- Limpieza: unas 2.850 líneas de CSS de la estructura anterior que ya nada usaba
- Fuera dependencias sin uso (`@base-ui/react`, `class-variance-authority`, `clsx`, `shadcn`, `tailwind-merge`, `tw-animate-css`) y archivos sin uso (la foto antigua de 880 KB, `david-hero.webp`, placeholders, `components.json`, `lib/utils.ts`)
- Los logos de herramientas se sirven desde la propia web (`public/tools/`) en vez de svgl.app
- Accesibilidad: enlace "Saltar al contenido", el resto de la página queda inactivo con el menú abierto, los nombres de proyectos son títulos y suben de contraste los textos apagados (ficha de contacto y pasos del proceso)
- Los enlaces directos a una sección (`/#contacto`) bajan a ella al cargar la página

## 2.0.0-alpha.6

Mascota nueva: Polbo (rama `redesign-v2`, sin publicar).

- Polbo, un pulpo gallego programando en un portátil, sustituye a la nube Orballo. Hace lo mismo: saluda, comenta secciones, señala y corrige el formulario, responde en el chat, se duerme y se despide en el pie; en vez de gotas, mueve los tentáculos
- El bocadillo de la mascota sale encima de ella para no tapar los botones de la página
- En el proceso, Polbo se para en el último paso y ya no pisa los textos de los pasos de arriba
- El código de la mascota pasa a llamarse `Mascot` (`components/mascot.tsx`, `lib/mascot.ts`) para no depender del nombre

## 2.0.0-alpha.5

Cambios pedidos tras revisar la alpha.4 (rama `redesign-v2`, sin publicar).

- Hero sin foto ni lluvia 3D: titular grande sobre una rejilla de píxeles que se ilumina alrededor del cursor, con algunos píxeles naranjas que parpadean; debajo, "Para tu restaurante / tienda / taller… en Vigo" rotando. El botón pasa a la izquierda para que el saludo de Orballo no lo tape
- Sobre mí: fuera la entrevista; la frase principal queda fija a la izquierda y las tres razones son tarjetas que se apilan al hacer scroll
- Pie: vuelve el anterior, con la palabra "durandev." grande y el haz de luz; Orballo se despide señalándola
- Se quitan three.js y React Three Fiber, que ya no se usan, y Three.js de la cinta de herramientas

## 2.0.0-alpha.4

Estructura nueva en todas las secciones, con el mismo contenido (rama `redesign-v2`, sin publicar).

- Cabecera: logo, "Pide presupuesto" y un menú a pantalla completa con enlaces grandes (se cierra con Escape)
- Hero: el titular ocupa todo el ancho y lleva la foto de David dentro, en una cápsula entre las palabras; debajo, la hora real de Vigo
- Servicios: nombres grandes a la izquierda y un escenario con una mini demo de cada uno (la web se monta, el carrito suma, tu negocio sube al primer resultado, el mantenimiento se marca como hecho). En escritorio cambian con el scroll; en móvil son pestañas
- Proyectos: índice de nombres en filas; con ratón, la captura flota junto al cursor; en móvil cada fila muestra su captura
- Proceso: un camino que se dibuja con el scroll y que Orballo recorre parando en los cuatro pasos; en móvil, una línea vertical que se llena
- Sobre mí: una entrevista en burbujas de chat, Orballo pregunta y David responde
- Preguntas: lista a la izquierda y la respuesta grande a la derecha; acordeón en móvil
- Contacto: una ficha "Tu proyecto" que se rellena según respondes, y opciones en filas grandes
- Pie: "¿Hablamos?" gigante, el correo y los enlaces; Orballo se despide señalando el correo y las letras saltan
- El contenido vive en `lib/content.ts`; se eliminan los componentes de la estructura anterior

## 2.0.0-alpha.3

Proceso, "Sobre mí", pie y un Orballo con más vida (rama `redesign-v2`, sin publicar).

- Proceso: en pantallas grandes la sección se fija y los escalones suben desde el suelo con el scroll; el marcador salta al escalón que toca. En móvil se construyen al pasar por ellos
- "Sobre mí": la frase grande se ilumina palabra a palabra al leerla y los iconos aparecen con un giro
- Pie: al llegar, Orballo se despide señalando la palabra grande, saluda y las letras de "durandev." saltan una tras otra
- Orballo se duerme a los 25 segundos sin actividad (ojos cerrados, "zzz" y flota más despacio) y se despierta de un salto al mover el ratón, hacer scroll o tocar la pantalla
- El botón "Pide presupuesto" de la cabecera ya no se parte en dos líneas en móvil

## 2.0.0-alpha.2

Secciones con más personalidad (rama `redesign-v2`, sin publicar).

- Cursor propio: un anillo que sigue al ratón con retraso, crece sobre enlaces y botones y se vuelve naranja con "Ver web" sobre los proyectos. Solo con ratón; el cursor normal sigue visible
- Botones magnéticos: los de presupuesto y contacto se inclinan hacia el ratón
- Proyectos en galería horizontal: en escritorio la sección se fija y los proyectos pasan de lado con el scroll, con barra de progreso naranja y una tarjeta final para pedir presupuesto. En móvil siguen en columna
- Servicios: el que está en el centro de la pantalla se ilumina y los demás se atenúan
- Herramientas en una cinta infinita que acelera al hacer scroll y cambia de sentido al subir; añade WooCommerce, GSAP y Three.js
- Quita el enlace "Ver todos los trabajos", que llevaba a una página que no existe
- Orballo dice "toca" en vez de "pasa el ratón" en pantallas táctiles

## 2.0.0-alpha.1

Rediseño con animación y 3D (rama `redesign-v2`, sin publicar).

- Orballo, la mascota: una nube gallega con auriculares en SVG animada con GSAP. Flota, parpadea, sigue el cursor con los ojos, saluda al entrar, comenta las secciones de trabajos, proceso y contacto, y mueve la boca mientras responde en el chat
- Orballo corrige el formulario: señala el campo que falta o está mal y explica qué pasa; también avisa si el envío falla o sale bien
- Scroll suave con Lenis sincronizado con GSAP ScrollTrigger
- Títulos que suben línea a línea (SplitText), filas y tarjetas que entran escalonadas, y el hero que se separa al hacer scroll
- Hero con lluvia 3D (three.js / React Three Fiber): orballo con algunas gotas naranjas y cámara que sigue el cursor; solo se dibuja mientras el hero está en pantalla y menos gotas en móvil
- Todo se desactiva con `prefers-reduced-motion`

## 1.2.1

Correo de contacto único.

- Todos los avisos y enlaces de contacto usan davidvillarduran@icloud.com (formulario, pie, datos estructurados y textos legales)

## 1.2.0

Chatbot con memoria e intención.

- Recuerda de qué se hablaba: "¿cómo?", "cuéntame más" o "por qué" amplían el último tema; a la tercera remite al formulario
- Distingue preguntar de necesitar: "necesito una tienda de bicis" responde con una propuesta de siguiente paso y repite lo que ha pedido
- Charla básica: "qué tal", saludos, "gracias", "vale"
- Respuestas en tercera persona (habla de David, no como David) y tema nuevo "¿Haces páginas web?"
- Quita la mención a Odoo de la sección "Sobre mí" (ya no se ofrece)
- Corrige que "cuánto se tarda en hacer una web" se tomara como pregunta sobre webs

## 1.1.0

Chatbot que entiende lo que se escribe.

- Caja de texto en Orballo: responde sin IA, buscando palabras clave en `lib/chat-knowledge.ts`
- Entiende tildes, mayúsculas, plurales y erratas pequeñas
- 15 temas nuevos o ampliados: dominio, qué incluye, pago, tecnología, renovar una web, quién es David
- Si no sabe, lo dice y remite al formulario; no inventa
- Evento `chat_message` en analítica (solo el tema, nunca el texto escrito)

## 1.0.0

Lanzamiento de la web.

- Recorrido guiado con formulario en pasos y aviso por correo (Resend) en HTML
- Servicios: web nueva, tienda online, SEO local y mantenimiento
- Proyectos con capturas reales
- Chatbot Orballo de preguntas frecuentes
- Marca durandev: logo, favicons, Open Graph
- SEO: sitemap, robots, canonical, datos estructurados, Search Console
- Aviso legal, política de privacidad y de cookies
- Google Analytics 4 con aviso de consentimiento
- Paleta 60/30/10: negro, grafito y naranja
- Next.js 16.4.6, pnpm 10
