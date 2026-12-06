<div align="center">

# Amon · Portafolio de edición de video

**Sitio web profesional para un editor de video especializado en contenido de gaming, directos IRL y roleplay de Roblox.**

HTML5 · CSS3 · JavaScript (vanilla) · Sin frameworks · Sin build · Sin rastreadores

</div>

![Portada del portafolio en escritorio](docs/portada-escritorio.jpg)

---

## Tabla de contenido

1. [Resumen](#resumen)
2. [Contexto y objetivo](#contexto-y-objetivo)
3. [Público y propuesta de valor](#público-y-propuesta-de-valor)
4. [Alcance y secciones](#alcance-y-secciones)
5. [Funcionalidades clave](#funcionalidades-clave)
6. [Identidad visual](#identidad-visual)
7. [Arquitectura técnica](#arquitectura-técnica)
8. [Estructura del repositorio](#estructura-del-repositorio)
9. [Gestión de contenido](#gestión-de-contenido)
10. [Desarrollo local](#desarrollo-local)
11. [Despliegue y dominio](#despliegue-y-dominio)
12. [Calidad, accesibilidad y rendimiento](#calidad-accesibilidad-y-rendimiento)
13. [Decisiones de diseño y producto](#decisiones-de-diseño-y-producto)
14. [Estado y próximos pasos](#estado-y-próximos-pasos)
15. [Propiedad](#propiedad)

---

## Resumen

Portafolio de una sola página para **Amon**, editor de video freelance. El sitio presenta su trabajo organizado por formato y estilo, y convierte la visita en una solicitud de cotización por WhatsApp, Discord o X.

| | |
| --- | --- |
| **Cliente** | Amon, editor de video (4 años de experiencia) |
| **Tipo de proyecto** | Sitio estático de una página (one-page portfolio) |
| **Idioma** | Español |
| **Tecnología** | HTML, CSS y JavaScript sin dependencias (solo Google Fonts) |
| **Hosting objetivo** | Cloudflare Pages o Netlify (plan gratuito, uso comercial permitido) |
| **Peso inicial** | ≈ 115 KB entre HTML, CSS, JS, logo e íconos, sin contar la tipografía ni las miniaturas, que cargan de forma diferida |
| **Estado** | Terminado, con precios y datos de contacto reales; listo para publicar |

## Contexto y objetivo

Amon edita videos para creadores de contenido y necesitaba un sitio propio que reemplazara el envío de enlaces sueltos por mensaje. El proyecto parte de un primer avance y se llevó a una versión de producción con tres metas:

1. **Claridad inmediata.** En cinco segundos, un visitante debe entender *quién es*, *qué edita* y *qué hacer a continuación* (ver trabajos o cotizar).
2. **Exploración sin saturación.** El cliente potencial busca un formato concreto (por ejemplo, shorts con edición completa). Los ejemplos se agrupan por categoría en carruseles horizontales, en lugar de una cuadrícula interminable de videos.
3. **Autonomía total del cliente.** Amon debe poder agregar, quitar o reordenar videos sin saber programar, sin pedir permiso a nadie y sin pagar herramientas. El código y el dominio son suyos.

### Restricciones del proyecto

- Editable en un solo bloque, comentado en español, sin compilación.
- Publicable gratis en un hosting que permita uso comercial. Vercel Hobby queda descartado porque solo permite uso no comercial.
- Sin dependencias externas salvo la tipografía, y sin rastreadores.
- Sin videos alojados en el sitio: todo se enlaza o se incrusta desde YouTube y TikTok (límite de 25 MB por archivo en Cloudflare Pages).
- Adaptable a celular, tableta y escritorio, y respetuoso de `prefers-reduced-motion`.

## Público y propuesta de valor

**Público:** streamers, youtubers y tiktokers de gaming, directos IRL y Roblox que necesitan delegar la edición de videos largos o de clips verticales.

**Propuesta:** Amon edita *videos largos* (16:9, YouTube) y *shorts y clips* (9:16, TikTok y YouTube Shorts). Ofrece tres niveles de edición vertical y muestra ejemplos reales de cada estilo antes de que el cliente pida una cotización.

## Alcance y secciones

| # | Sección | Propósito |
| --- | --- | --- |
| 1 | **Portada** | Nombre a gran escala con el logo como la letra "o", rol ("editor de video"), frase de servicio y dos acciones: *Cotizar un video* y *Ver trabajos* |
| 2 | **Videos largos** | Carrusel 16:9 filtrable: *Gameplay* · *Directos IRL* · *Roblox roleplay*, con precio base por estilo |
| 3 | **Shorts y clips** | Carrusel 9:16 filtrable: *Edición sencilla* · *Edición estándar* · *Edición completa*, con precio fijo por duración |
| 4 | **Sobre mí** | Datos clave y biografía con "Mostrar más" |
| 5 | **Contacto** | WhatsApp (principal), Discord y X, cada uno con el dato visible en texto |
| 6 | **Pie de página** | Llamada final a cotizar, enlaces y el nombre como cierre visual |

**Fuera de alcance, por decisión:** formularios (no hay backend), descripciones de cada nivel, testimonios, reseñas y logos de clientes. No se publica nada que no exista.

## Funcionalidades clave

### Carruseles filtrables por categoría
- Pestañas accesibles con `role="tab"`, `aria-selected` y `tabpanel`; se navegan con las flechas del teclado, Inicio y Fin.
- Pista horizontal con `scroll-snap-type: x mandatory`, flechas en escritorio y deslizamiento táctil en celular.
- Al cambiar de categoría, las tarjetas se regeneran, el desplazamiento vuelve limpiamente al inicio y un contador anuncia el resultado (`aria-live`).
- Las tarjetas mantienen su proporción natural: **16:9** en videos largos y **9:16** en shorts.
- Cada pestaña muestra su precio junto al nombre (por ejemplo, *Gameplay · desde 20 €*) y, debajo de las pestañas, el precio de la categoría elegida (ver [Precios](#precios)).
- Cada categoría tiene una acción **"Cotizar…"** que abre WhatsApp con un mensaje ya escrito que menciona el estilo elegido.

### Detección automática de plataformas
| Enlace | Presentación |
| --- | --- |
| YouTube (`youtu.be`, `watch?v=`, `/live/`, `/embed/`, `m.youtube.com`) | Miniatura y reproducción en una ventana dentro de la página (`youtube-nocookie.com`) más *Abrir en YouTube* |
| YouTube Shorts (`/shorts/`) | Igual, con reproductor vertical |
| TikTok (enlaces cortos `vt.tiktok.com` y largos) | Tarjeta vertical de color con *Ver en TikTok* |
| Instagram (`/reel/`, `/p/`) | Tarjeta vertical con *Ver en Instagram* |
| Otro enlace | Tarjeta genérica que abre el enlace |

Si la miniatura o el reproductor no cargan, la tarjeta conserva un enlace funcional al video original. Cada video admite un **título opcional** (`"enlace | Título"`); no se muestran títulos inventados.

### Precios
Los precios viven en el bloque **EDITA AQUÍ** y se muestran sin tablas ni tarjetas de plan, en texto grande junto a cada categoría.

| Formato | Categoría | Precio |
| --- | --- | --- |
| Video largo | Gameplay | Desde 20 € *(puede variar)* |
| Video largo | Directos IRL | Desde 25 € *(puede variar)* |
| Video largo | Roblox roleplay | Desde 30 € *(puede variar)* |
| Short | Edición sencilla | 3 € hasta 30 segundos · 6 € hasta 1 minuto |
| Short | Edición estándar | 5 € hasta 30 segundos · 10 € hasta 1 minuto |
| Short | Edición completa | 15 € hasta 1 minuto |

Los videos largos llevan además una nota bajo el título de la sección: los precios son base y pueden variar según el material bruto y la duración final. Los shorts son precios fijos. En celular, cada precio de shorts lleva su duración debajo, en dos columnas, para que nada quede apretado.

### Biografía con "Mostrar más"
La presentación y el objetivo profesional se ven desde el inicio. Los párrafos intermedios se ocultan con un desvanecido suave (una máscara, no una línea) y un botón *Mostrar más* / *Mostrar menos* con `aria-expanded` y `aria-controls`. El texto oculto sigue disponible para los lectores de pantalla.

### Contacto resiliente
Cada canal muestra el dato en texto junto a su botón, para el caso en que un navegador dentro de una app no abra enlaces externos. Discord admite enlace de invitación y/o un botón *Copiar usuario*. Los canales sin configurar no aparecen.

| Canal | Dato |
| --- | --- |
| WhatsApp | +593 96 866 2632 (`wa.me/593968662632`, con mensaje prellenado) |
| Discord | `amon_editor_` (botón *Copiar usuario*) |
| X | [x.com/a_mon_oficial](https://x.com/a_mon_oficial) |

## Identidad visual

La identidad parte de la foto de perfil de Amon: un tripulante rojo con corona dorada, en un círculo de cielo azul con arcoíris y estrellas.

**Atmósfera:** la portada es un crepúsculo violeta (la opción elegida por Amon entre varias propuestas), con arcoíris pintados en el horizonte y un leve resplandor de atardecer. Al bajar, el fondo se oscurece de forma continua hasta una noche azul casi negra, con estrellas que en pantallas amplias se concentran en los laterales.

| Rol | Valor |
| --- | --- |
| Cielo de portada | `#3b2a9e` · `#5a3fc8` · `#7c67d6` |
| Noche (fondo base) | `#05070c` · `#070d1f` · `#050914` |
| Acción principal | `#df2615` |
| Detalle (foco de teclado y selección) | `#f5b82e` |
| Visor | `#8ec5eb` |
| Arcoíris | `#fd67a0` · `#fd8841` · `#fbba34` · `#7fcc62` · `#74bdf0` |
| Tipografía | [Bricolage Grotesque](https://fonts.google.com/specimen/Bricolage+Grotesque), una sola familia |

**Principios:** minimalismo, mucho espacio, tipografía grande, esquinas redondeadas, botones planos y contraste alto. Fuera del fondo atmosférico no hay sombras, brillos, tarjetas con íconos, etiquetas pequeñas en mayúsculas, numeración decorativa ni fuente monoespaciada.

<p align="center">
  <img src="docs/portada-celular.jpg" alt="Portada del portafolio en celular" width="300">
</p>

## Arquitectura técnica

```
            ┌──────────────────────────────────────────────┐
            │  index.html                                  │
            │  ┌────────────────────────────────────────┐  │
            │  │ Bloque "EDITA AQUÍ" → window.AMON      │  │  ← único punto de edición
            │  │ (videos, categorías, contacto, logo)   │  │
            │  └────────────────────────────────────────┘  │
            │  Marcado semántico de las 6 secciones        │
            └───────────────┬──────────────────────────────┘
                            │ lee la configuración
            ┌───────────────▼──────────────────────────────┐
            │  app.js (IIFE, sin dependencias)             │
            │  · parseEntry(): detecta YouTube/Shorts/     │
            │    TikTok/Instagram y el título opcional     │
            │  · buildReel(): pestañas + pista + cotizar   │
            │  · Reproductor <dialog> youtube-nocookie     │
            │  · "Mostrar más", contacto y portapapeles    │
            │  · Entradas al hacer scroll (IntersectionObserver)│
            └───────────────┬──────────────────────────────┘
                            │ clases y variables CSS
            ┌───────────────▼──────────────────────────────┐
            │  styles.css                                  │
            │  · Tokens de color, tipografía y espacio     │
            │  · Capas de fondo: noche fija → cielo del    │
            │    documento → estrellas fijas → arcoíris    │
            │  · Diseño adaptable y prefers-reduced-motion │
            └──────────────────────────────────────────────┘
```

- **Separación contenido / lógica:** el contenido vive en un objeto de configuración; el código no se toca para actualizar el portafolio.
- **Mejora progresiva:** sin JavaScript se muestran la portada, la biografía completa, el contacto y un aviso con enlace en las secciones de video.
- **Carga diferida:** las miniaturas usan `loading="lazy"` y el reproductor de YouTube solo se crea al hacer clic; se destruye al cerrar la ventana, lo que detiene el video.

## Estructura del repositorio

```
amonportafolio/
├── index.html              # Página y bloque de configuración "EDITA AQUÍ"
├── styles.css              # Estilos, paleta, fondo atmosférico y diseño adaptable
├── app.js                  # Carruseles, detección de enlaces, reproductor e interacciones
├── _headers                # Encabezados de seguridad (Cloudflare Pages / Netlify)
├── LEEME.md                # Manual de uso para el cliente (lenguaje no técnico)
├── COMO-EDITAR.md          # Guía corta para el cliente: editar desde GitHub en el navegador
├── README.md               # Documentación del proyecto
├── img/
│   ├── logo.webp           # Logo circular usado en la página (33 KB)
│   ├── logo.png            # Original con fondo transparente, 512 px (respaldo)
│   ├── favicon.png         # Ícono de pestaña, 64 px
│   ├── apple-touch-icon.png# Ícono de acceso directo en iOS, 180 px
│   └── estrellas.svg       # Mosaico de estrellas del fondo
└── docs/                   # Capturas de este README (no se usan en el sitio)
```

## Gestión de contenido

Todo el contenido editable está en el bloque **EDITA AQUÍ**, al inicio de `index.html`:

```js
window.AMON = {
  whatsapp: "593968662632",           // país + número, solo dígitos
  whatsappTexto: "+593 96 866 2632",  // cómo se ve escrito en Contacto
  mensajeWhatsApp: "Hola Amon, vi tu portafolio y quiero cotizar una edición.",
  discordInvitacion: "",              // "https://discord.gg/…" (opcional)
  discordUsuario: "amon_editor_",     // muestra el botón "Copiar usuario"
  x: "https://x.com/a_mon_oficial",
  logo: "img/logo.webp",

  moneda: "€",
  preciosVideosLargos: { "Gameplay": 20, "Directos IRL": 25, "Roblox roleplay": 30 },
  notaPreciosVideosLargos: "Son precios base. Pueden variar según…",
  preciosShorts: {
    "Edición sencilla": [
      { precio: 3, duracion: "hasta 30 segundos" },
      { precio: 6, duracion: "hasta 1 minuto" },
    ],
    "Edición estándar": [ /* … */ ],
    "Edición completa": [ { precio: 15, duracion: "hasta 1 minuto" } ],
  },

  videosLargos: {
    "Gameplay": [
      "https://youtu.be/-uOrMyaJ5-s",
      "https://youtu.be/T2Yjxv7WwmQ | Título opcional",
    ],
    "Directos IRL": [ /* … */ ],
    "Roblox roleplay": [ /* … */ ],
  },

  shorts: {
    "Edición sencilla": [
      "https://www.youtube.com/shorts/GM8Jk1dvw-U",
      "https://vt.tiktok.com/ZSsRwXapm/",
    ],
    "Edición estándar": [ /* … */ ],
    "Edición completa": [ /* … */ ],
  },
};
```

| Tarea | Cómo |
| --- | --- |
| Agregar un video | Pegar el enlace en la lista de su categoría |
| Quitar un video | Borrar su línea |
| Reordenar | Cambiar el orden de las líneas |
| Nueva categoría | Copiar un bloque `"Nombre": [ … ],`; aparece como pestaña nueva |
| Comprobar un enlace | En la consola del navegador: `AMON_detectar("enlace")` |

El manual paso a paso para el cliente está en **[LEEME.md](LEEME.md)**, y la guía corta para editar desde GitHub, en **[COMO-EDITAR.md](COMO-EDITAR.md)**.

## Desarrollo local

No requiere instalación ni compilación:

```bash
python3 -m http.server 8080
```

Después se abre `http://localhost:8080`. También funciona abriendo `index.html` directamente en el navegador.

## Despliegue y dominio

El sitio es 100 % estático: **sin comando de compilación**, con **la raíz del repositorio como directorio de salida**.

| Plataforma | Publicación | Actualización |
| --- | --- | --- |
| **Cloudflare Pages** (recomendado) | *Workers y Pages → Crear → Pages*: subida directa de la carpeta o conexión con este repositorio | Automática en cada `push` a `main` si se conecta el repositorio |
| **Netlify** | [app.netlify.com/drop](https://app.netlify.com/drop) o conexión con este repositorio | Igual |

`_headers` aplica `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin` (compatible con los embeds de YouTube) y `X-Frame-Options: SAMEORIGIN` en ambas plataformas.

**Dominio propio:** se registra a nombre del cliente. El precio varía según la terminación (`.com`, `.ec`, etc.) y debe revisarse el costo de renovación, no solo el del primer año. La conexión paso a paso para cada plataforma está en [LEEME.md](LEEME.md#e-conectar-tu-propio-dominio-por-ejemplo-amoncom-o-amoneditacom).

## Calidad, accesibilidad y rendimiento

Pruebas automatizadas con Chromium sin interfaz (Playwright) en **1440, 768 y 390 px**, con movimiento normal y reducido:

| Área | Verificación |
| --- | --- |
| Diseño adaptable | Sin desbordamiento horizontal en `html`/`body` en ningún ancho, incluidos los carruseles y el arcoíris |
| Proporciones | Tarjetas exactas a 16:9 (1.778) y 9:16 (0.563) |
| Interacción táctil | Todos los botones y enlaces miden 44 px o más |
| Semántica | Un `h1`, un `h2` por sección, `alt` en todas las imágenes, landmarks y enlace para saltar al contenido |
| Teclado | Foco visible (contorno dorado), pestañas con flechas, ventana del reproductor con Esc y retorno del foco |
| Contraste | Medido sobre el cielo azul; el botón secundario de la portada usa un fondo translúcido para superar 4.5:1 |
| Movimiento | Con `prefers-reduced-motion` desaparecen las animaciones de entrada, el escalado del nombre, la animación de "Mostrar más" y el desplazamiento suave |
| JavaScript | Sin errores en consola; pruebas de detección de enlaces, pestañas, reinicio del carrusel, reproductor, biografía, contacto y funcionamiento sin JS |
| Rendimiento | Unos 115 KB de recursos propios; miniaturas diferidas; reproductor creado bajo demanda; sin rastreadores ni scripts de terceros |

## Decisiones de diseño y producto

| Decisión | Motivo |
| --- | --- |
| Sin frameworks ni build | Un cliente no técnico debe poder editar un archivo y subir la carpeta tal cual |
| Carruseles por categoría en lugar de una cuadrícula | Permiten comparar estilos de un mismo formato sin saturar la página |
| TikTok sin incrustar | Los enlaces cortos no exponen el ID sin servidor, las miniaturas caducan y el script oficial es pesado y rastrea |
| Instagram sin incrustar | El script de Meta es pesado, falla con frecuencia y agrega rastreo; se recomienda publicar los clips también como Shorts |
| `youtube-nocookie.com` | Reproducción integrada con menos cookies de seguimiento |
| Degradado como parte del documento | La transición de cielo a noche no depende de JavaScript y se ve igual con movimiento reducido |
| Sin formulario | No hay backend; el contacto directo es más rápido para este tipo de cliente |
| Cloudflare Pages / Netlify | Gratis y con uso comercial permitido; Vercel Hobby lo prohíbe |

## Estado y próximos pasos

**Estado:** sitio terminado y verificado, con precios y datos de contacto reales; listo para publicar.

- [x] WhatsApp, Discord y X configurados.
- [x] Precios de videos largos y shorts.
- [x] Nombre de la biografía confirmado (Adrian).
- [ ] *(Opcional)* Logo original en PNG de mayor resolución.
- [ ] *(Opcional)* Registrar y conectar el dominio propio.

Mejoras posibles a futuro:

- Imagen para compartir en redes (`og:image`) cuando exista el dominio definitivo.
- Analítica respetuosa con la privacidad y sin cookies, si el cliente la necesita.

## Propiedad

El contenido (videos, logo, biografía y marca) pertenece a **Amon**. El sitio se entrega para que el cliente sea dueño del código y del dominio, y pueda mantenerlo o cambiar de proveedor sin restricciones.
