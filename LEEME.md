# Tu portafolio: guía rápida

Hola, Amon. Esta guía explica cómo cambiar tu página sin saber programar, cómo publicarla gratis y cómo ponerle tu propio dominio. El código es tuyo: puedes copiarlo, moverlo de sitio y editarlo cuando quieras, sin pedirle permiso a nadie.

> **Tu página ya está publicada** en https://amonportafolio.pages.dev y conectada a GitHub: cada cambio que guardes ahí se publica solo. Para el día a día, sigue la guía corta **[COMO-EDITAR.md](COMO-EDITAR.md)**, que explica cómo editar desde el navegador. Esta guía es la versión completa.

## Qué hay en la carpeta

| Archivo | Para qué sirve | ¿Lo editas? |
| --- | --- | --- |
| `index.html` | La página. Arriba del todo está el bloque **EDITA AQUÍ**. | Sí, solo ese bloque |
| `styles.css` | Colores, tamaños y diseño. | No hace falta |
| `app.js` | Carruseles, reproductor y botones. | No hace falta |
| `img/logo.webp` | Tu foto de perfil recortada en círculo (la "o" de tu nombre). Ligera, 33 KB. | Puedes reemplazarla |
| `img/logo.png` | La misma imagen en PNG con fondo transparente (512 px), como original de respaldo. | No |
| `img/favicon.png`, `img/apple-touch-icon.png` | Ícono de la pestaña del navegador y del acceso directo en celular. | Puedes reemplazarlos |
| `img/estrellas.svg` | Las estrellas del fondo. | No |
| `_headers` | Ajustes de seguridad para Cloudflare o Netlify. | No |

Para editar, abre `index.html` con un editor de texto sencillo, por ejemplo el Bloc de notas (Windows), TextEdit en modo texto plano (Mac) o, mejor aún, [Visual Studio Code](https://code.visualstudio.com/), que es gratis y colorea el texto. No uses Word.

Después de cada cambio, guarda el archivo y abre `index.html` en tu navegador (doble clic) para ver cómo quedó **antes** de publicarlo.

---

## a) Agregar o quitar videos y categorías

Todo está en el bloque **EDITA AQUÍ**, al principio de `index.html`.

### Agregar un video

Busca la categoría y pega tu enlace en una línea nueva, **entre comillas y con una coma al final**:

```js
    "Gameplay": [
      "https://youtu.be/-uOrMyaJ5-s",
      "https://youtu.be/T2Yjxv7WwmQ",
      "https://youtu.be/TU_NUEVO_VIDEO",
    ],
```

La página detecta sola qué tipo de enlace es:

| Pegas un enlace de… | Se ve como… |
| --- | --- |
| YouTube (`youtu.be/…` o `youtube.com/watch?v=…`) | Miniatura. Al hacer clic se reproduce dentro de la página. |
| YouTube Shorts (`youtube.com/shorts/…`) | Miniatura vertical, se reproduce dentro de la página. |
| TikTok (`vt.tiktok.com/…` o `tiktok.com/@…/video/…`) | Tarjeta de color con "Ver en TikTok". Abre TikTok. |
| Instagram (`instagram.com/reel/…`) | Tarjeta de color con "Ver en Instagram". Abre Instagram. |

El orden de la lista es el orden en que aparecen en el carrusel: el primero de la lista sale primero.

### Título opcional

Si quieres que un video tenga título, escríbelo después del enlace con una barra `|`:

```js
      "https://youtu.be/T2Yjxv7WwmQ | Mi mejor edición de 2026",
```

Si no pones título, no se muestra ninguno.

### Quitar un video

Borra la línea completa del enlace (con sus comillas y su coma).

### Crear, renombrar o quitar una categoría

Cada categoría es un bloque así:

```js
    "Nombre de la categoría": [
      "enlace 1",
      "enlace 2",
    ],
```

- **Crear:** copia un bloque completo, pégalo debajo y cámbiale el nombre. Aparecerá como una pestaña nueva.
- **Renombrar:** cambia el texto entre comillas antes de los dos puntos. Si esa categoría tiene precio, cambia también su nombre en los precios (sección b).
- **Quitar:** borra el bloque completo, desde el nombre hasta `],`.
- Una categoría sin videos no se muestra.
- `videosLargos` se ve horizontal (16:9) y `shorts` se ve vertical (9:16).

### Si algo deja de verse

Casi siempre es una comilla o una coma que falta. Revisa que:

1. cada enlace empiece y termine con `"`;
2. cada línea de enlace termine en `,`;
3. cada categoría termine en `],`.

Truco: abre la página en Chrome, presiona `F12`, ve a la pestaña **Console** y escribe `AMON_detectar("tu enlace")`. Te dirá si la página lo reconoce como `youtube`, `tiktok`, `instagram` o `link`.

---

## b) Cambiar los precios

Los precios también están en el bloque **EDITA AQUÍ**, en la parte que dice `PRECIOS`. Solo cambia los números; la página les pone el símbolo `€` y el formato.

### Videos largos

```js
  preciosVideosLargos: {
    "Gameplay": 20,
    "Directos IRL": 25,
    "Roblox roleplay": 30,
  },
```

- En la página se ven como **Desde 20 €** con *(puede variar)* al lado, y como "desde 20 €" dentro de cada pestaña.
- La nota que aparece debajo del título "Videos largos" se cambia en `notaPreciosVideosLargos`. Si la dejas vacía (`""`), la nota desaparece.

### Shorts y clips

```js
  preciosShorts: {
    "Edición sencilla": [
      { precio: 3, duracion: "hasta 30 segundos" },
      { precio: 6, duracion: "hasta 1 minuto" },
    ],
    "Edición completa": [
      { precio: 15, duracion: "hasta 1 minuto" },
    ],
  },
```

- Cada línea `{ precio: …, duracion: "…" },` es un precio con su duración. Puedes tener una o dos por nivel (más también funciona, pero dos se leen mejor en celular).
- Los shorts son precio fijo: no llevan "(puede variar)".

### Reglas importantes

1. **El nombre debe ser idéntico** al de la categoría de videos, con las mismas mayúsculas y tildes: `"Edición sencilla"` no es lo mismo que `"Edicion sencilla"`. Si no coincide, esa categoría simplemente se muestra sin precio.
2. Si renombras una categoría de videos, cambia también su nombre en los precios.
3. Para precios con decimales usa comillas: `"7,50"`. Los números enteros van sin comillas.
4. Para cambiar de moneda, cambia `moneda: "€"` (por ejemplo, `"USD"`). Se escribe después del número: `20 USD`.
5. Para no mostrar precio en una categoría, borra su línea en los precios.

---

## c) Tu WhatsApp, tu Discord y tu X

Ya están puestos en el bloque **EDITA AQUÍ**:

```js
  whatsapp: "593968662632",
  whatsappTexto: "+593 96 866 2632",
```

- `whatsapp` es el número que usa el botón: **con código de país**, solo números, sin `+`, sin espacios y sin guiones. Ecuador es `593` seguido del número sin el `0` inicial.
- `whatsappTexto` es cómo se ve el número escrito en Contacto. Puedes ponerle espacios para que se lea mejor. Si lo dejas vacío, se muestra el número tal cual con `+` adelante.
- Si algún día cambias de número, **cambia los dos**.
- Si dejas `whatsapp` vacío (`""`), el botón de WhatsApp no aparece y los botones "Cotizar" llevan a la sección de Contacto.
- Todos los botones "Cotizar" abren WhatsApp con un mensaje ya escrito. Los del carrusel incluyen el estilo que estaba viendo el cliente, por ejemplo: *"…quiero cotizar un video largo (Gameplay)."*
- Puedes cambiar el mensaje general en `mensajeWhatsApp`.

```js
  discordInvitacion: "",
  discordUsuario: "amon_editor_",
```

- `discordUsuario` muestra tu usuario en texto y el botón **Copiar usuario**.
- Si algún día tienes servidor, pon su enlace en `discordInvitacion` (por ejemplo `"https://discord.gg/tu-codigo"`) y aparecerá también el botón **Unirme al servidor**.
- Si dejas los dos vacíos, Discord no aparece.

```js
  x: "https://x.com/a_mon_oficial",
```

- Tu perfil de X. El texto que se ve (`x.com/a_mon_oficial`) sale solo del enlace.

En Contacto, junto a cada botón se ve el dato en texto (número, usuario, perfil), porque algunos navegadores dentro de apps no abren esos enlaces y el cliente puede copiarlo.

### Cambiar el logo

Tu foto de perfil ya está puesta: se recortó en círculo con fondo transparente y aparece como la "o" de "Amon" en la portada. Si algún día cambias de foto:

1. Prepara una imagen **cuadrada**, con el dibujo **centrado** y, de preferencia, **fondo transparente** (PNG o WebP). Unos 512 × 512 px y menos de 100 KB es ideal.
2. Ponla en la carpeta `img`, por ejemplo como `img/logo-nuevo.png`.
3. En el bloque **EDITA AQUÍ** cambia `logo: "img/logo.webp",` por `logo: "img/logo-nuevo.png",`.
4. Para el ícono de la pestaña, reemplaza `img/favicon.png` (64 × 64 px) y `img/apple-touch-icon.png` (180 × 180 px, con fondo, sin transparencia) por versiones nuevas con el mismo nombre.

---

## d) Publicarla gratis

Elige **una** de estas dos opciones. Las dos son gratis, permiten uso comercial y te dan HTTPS. (Vercel en su plan gratuito no sirve, porque solo permite uso no comercial.)

Antes de subir: tu carpeta solo debe tener los archivos de la tabla de arriba (además de `README.md`, `.gitignore` y la carpeta `docs/` del repositorio, que no afectan la página). No subas videos, porque cada archivo debe pesar menos de 25 MB y aquí todo se enlaza desde YouTube y TikTok.

> Los nombres de los botones pueden cambiar un poco con el tiempo. Si no encuentras uno exacto, busca el más parecido.

### Opción 1: Cloudflare Pages (recomendada)

1. Crea una cuenta gratis en [dash.cloudflare.com](https://dash.cloudflare.com/sign-up) con tu correo. Activa la verificación en dos pasos.
2. En el menú, entra a **Workers y Pages** (Workers & Pages) y pulsa **Crear** (Create).
3. Elige la pestaña o la opción **Pages** y luego **Subir recursos** (Upload assets / "Use direct upload").
4. Ponle un nombre al proyecto, por ejemplo `amon-portafolio`. Ese nombre será tu dirección: `amon-portafolio.pages.dev`.
5. Arrastra **la carpeta completa** del portafolio (o un `.zip` con ella) y pulsa **Implementar** (Deploy).
6. Listo: abre la dirección `.pages.dev` que te muestra.

**Para actualizar** después de editar: entra al proyecto, pulsa **Crear nueva implementación** (Create deployment) y vuelve a arrastrar la carpeta.

### Opción 2: Netlify

1. Crea una cuenta gratis en [app.netlify.com/signup](https://app.netlify.com/signup).
2. Entra a [app.netlify.com/drop](https://app.netlify.com/drop) (con tu sesión iniciada; si no, el sitio se borra en una hora).
3. Arrastra **la carpeta completa** del portafolio.
4. Netlify te da una dirección como `nombre-al-azar.netlify.app`. Puedes cambiarla en **Site configuration → Change site name**.

**Para actualizar:** entra al sitio, ve a la pestaña **Deploys** y arrastra de nuevo la carpeta en el recuadro de abajo.

### Más adelante (opcional): actualizar desde GitHub

Si guardas la carpeta en un repositorio de GitHub (gratis), puedes conectarlo a Cloudflare Pages o a Netlify. Cada vez que cambies `index.html` en GitHub, la página se actualiza sola. No hay paso de compilación: deja vacío el "build command" y usa `/` como carpeta de salida.

---

## e) Conectar tu propio dominio (por ejemplo `amon.com` o `amonedita.com`)

### Comprarlo

- **Cómpralo a tu nombre**, con tu correo y tu cuenta. Así el dominio es tuyo aunque cambies de hosting o de persona que te ayuda.
- Lugares confiables: **Cloudflare Registrar** (cobra precio de costo, sin margen), Porkbun o Namecheap. Si quieres la terminación de un país (por ejemplo `.ec` o `.es`), búscala en un registrador acreditado para ese país.
- **El precio varía según la terminación**: `.com` suele ser de los más económicos, mientras que `.ec`, `.tv` o `.studio` pueden costar bastante más.
- **Revisa el precio de renovación**, no solo el del primer año: muchos dominios se anuncian baratos el primer año y renuevan más caros.
- Activa la **renovación automática** y la **verificación en dos pasos** en tu cuenta. Si el dominio vence, otra persona puede comprarlo.
- La protección de privacidad de WHOIS suele venir gratis: déjala activada.

### Conectarlo a Cloudflare Pages

1. Lo más fácil es tener el dominio en Cloudflare (comprarlo en Cloudflare Registrar o agregarlo a tu cuenta de Cloudflare y cambiar los "nameservers" en tu registrador, siguiendo los pasos que te muestra Cloudflare).
2. Entra a tu proyecto en **Workers y Pages → Dominios personalizados** (Custom domains) → **Configurar un dominio**.
3. Escribe tu dominio (por ejemplo `amon.com`) y confirma. Cloudflare crea los registros DNS solo.
4. Repite con `www.amon.com` si quieres que también funcione con `www`.
5. El certificado HTTPS se activa solo, normalmente en minutos (a veces tarda hasta 24 horas).

### Conectarlo a Netlify

1. Entra a tu sitio → **Domain management** → **Add a domain**.
2. Escribe tu dominio y sigue las instrucciones. Netlify te dará dos opciones:
   - usar **Netlify DNS** (cambias los nameservers en tu registrador por los que te da Netlify), o
   - dejar el DNS donde está y crear los registros que te indique (un registro `A` o `ALIAS` para el dominio y un `CNAME` para `www`).
3. HTTPS se activa solo (Let's Encrypt) cuando el DNS ya apunta bien.

---

## Sobre videos de Instagram

Preguntaste si se pueden poner videos de Instagram. Respuesta honesta:

- **Sí se pueden enlazar.** Pega el enlace del Reel en cualquier categoría y aparecerá una tarjeta "Ver en Instagram" que lo abre.
- **No conviene incrustarlos** (que se reproduzcan dentro de la página). El código de Instagram es pesado, agrega rastreadores de Meta, a veces pide iniciar sesión y falla con frecuencia. Haría la página más lenta y menos confiable.
- **Recomendación:** si un Reel es importante, súbelo también como YouTube Short o a TikTok y pon ese enlace. Los Shorts de YouTube se reproducen dentro de tu página con su miniatura, que es la mejor experiencia para un cliente.

Lo mismo aplica a TikTok: por eso tus clips de TikTok se muestran como tarjetas que abren la app, en lugar de incrustar el reproductor de TikTok.
