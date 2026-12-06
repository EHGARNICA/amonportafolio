# Cómo editar tu portafolio (guía rápida)

Hola, Amon. Con esta guía puedes cambiar tus videos, precios y datos de contacto tú solo, sin saber programar y sin instalar nada.

Tu página: **https://amonportafolio.pages.dev**

---

## Cómo funciona

- Tu página vive en **GitHub**, que es como una carpeta en internet donde están los archivos de la página.
- Esa carpeta está **conectada** al servicio que publica tu página (Cloudflare).
- Cada vez que guardas un cambio en GitHub, **tu página se actualiza sola en 1 o 2 minutos**. No tienes que subir ni descargar nada.
- GitHub guarda **todas las versiones anteriores**. Si algo sale mal, se puede regresar a como estaba, así que no tengas miedo de equivocarte.

> Hazlo desde una **computadora**. En el celular se puede, pero es incómodo.

---

## Paso 1. Crea tu cuenta de GitHub (solo la primera vez)

1. Entra a **https://github.com/signup**.
2. Escribe tu correo, una contraseña y un **nombre de usuario** (por ejemplo `amon-editor`).
3. Confirma tu correo con el código que te llega.
4. **Mándame tu nombre de usuario** para agregarte como colaborador.

La cuenta es gratis. No necesitas pagar nada.

## Paso 2. Acepta la invitación (solo la primera vez)

1. Te llegará un correo que dice algo como **"EHGARNICA invited you to collaborate on EHGARNICA/amonportafolio"**.
2. Abre el correo y pulsa **View invitation** y después **Accept invitation**.

La invitación vence en 7 días. Si se te pasa, avísame y te mando otra.

Desde ese momento puedes editar tu página.

---

## Paso 3. Abre el archivo que se edita

1. Inicia sesión en GitHub y entra a **https://github.com/EHGARNICA/amonportafolio**.
2. En la lista de archivos, haz clic en **`index.html`**.
3. Arriba a la derecha del archivo, pulsa el **lápiz ✏️** (*Edit this file*).

Se abre un editor dentro del navegador. Funciona como el **Bloc de notas**: escribes, borras, copias y pegas.

## Paso 4. Cambia solo lo que está en "EDITA AQUÍ"

Al principio del archivo hay un recuadro que dice **EDITA AQUÍ**. Todo lo que puedes cambiar está ahí, hasta la línea que dice **FIN DE "EDITA AQUÍ"** (más o menos la línea 143).

**No toques nada de lo que está más abajo.**

### Agregar un video

Busca la categoría y pega tu enlace en una línea nueva, **entre comillas y con coma al final**:

```js
    "Gameplay": [
      "https://youtu.be/-uOrMyaJ5-s",
      "https://youtu.be/T2Yjxv7WwmQ",
      "https://youtu.be/TU_VIDEO_NUEVO",
    ],
```

Sirven enlaces de YouTube, YouTube Shorts, TikTok e Instagram. La página detecta sola de dónde es cada uno. El primero de la lista es el primero que se ve.

### Quitar un video

Borra la línea completa del enlace, con sus comillas y su coma.

### Ponerle título a un video (opcional)

Después del enlace escribe una barra `|` y el título:

```js
      "https://youtu.be/T2Yjxv7WwmQ | Mi mejor edición",
```

### Cambiar un precio

Busca la parte que dice **PRECIOS** y cambia solo el número:

```js
    "Gameplay": 20,
```

```js
      { precio: 3, duracion: "hasta 30 segundos" },
```

### Cambiar tu WhatsApp, Discord o X

Están al principio del bloque. Si cambias de número de WhatsApp, cambia **las dos líneas**: `whatsapp` (solo números, con el 593 adelante) y `whatsappTexto` (como se ve escrito).

## Paso 5. Guarda el cambio

1. Arriba a la derecha, pulsa el botón verde **Commit changes...** ("guardar cambios").
2. En **Commit message**, escribe en pocas palabras qué cambiaste. Por ejemplo: `Agrego video de Gameplay`.
3. Deja marcada la opción **Commit directly to the `main` branch**.
4. Pulsa **Commit changes**.

## Paso 6. Revisa tu página

1. Espera **1 o 2 minutos**.
2. Abre **https://amonportafolio.pages.dev**.
3. Si todavía no ves el cambio, recarga la página: en computadora con `Ctrl + F5` (en Mac `Cmd + Shift + R`); en el celular, cierra la pestaña y vuelve a abrirla.

---

## Si algo deja de verse

Casi siempre es una **comilla o una coma** que falta. Revisa que:

1. cada enlace empiece y termine con `"`;
2. cada línea de enlace termine en `,`;
3. cada categoría termine en `],`.

Si no encuentras el error, **avísame**. Como GitHub guarda todas las versiones, puedo regresar la página a como estaba antes de tu cambio en un minuto.

## Bueno saberlo

- El proyecto es **público**: cualquiera puede ver el código, pero **solo tú y yo podemos cambiarlo**.
- Los nombres de los precios deben ser **idénticos** a los de las categorías de videos, con las mismas mayúsculas y tildes.
- Si quieres una guía más completa (crear categorías, cambiar el logo, conectar un dominio propio), está en [LEEME.md](LEEME.md).
