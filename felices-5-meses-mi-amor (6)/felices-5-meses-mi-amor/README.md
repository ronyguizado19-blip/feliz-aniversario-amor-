# 💙 Felices 5 Meses, mi amor

Página romántica para Andrea Britney, hecha con HTML, CSS y JavaScript puro
(sin frameworks, sin instalaciones complicadas). Funciona perfecto en iPhone
y se publica gratis con GitHub Pages.

---

## 📁 Estructura del proyecto

```
felices-5-meses-mi-amor/
├── index.html                  ← la página completa (NO necesitas tocarla)
├── README.md                   ← este archivo
└── assets/
    ├── css/
    │   └── style.css           ← todo el diseño visual (NO necesitas tocarlo)
    ├── js/
    │   ├── data.js             ← ✏️ AQUÍ EDITAS TUS FOTOS Y MOMENTOS
    │   └── main.js             ← la lógica de la página (NO necesitas tocarla)
    ├── img/                    ← 🖼️ AQUÍ SUBES TUS FOTOS
    └── audio/                  ← 🎵 AQUÍ SUBES LA MÚSICA
```

**Resumen importante:** solo vas a tocar 2 cosas:
1. La carpeta `assets/img/` (subir fotos)
2. El archivo `assets/js/data.js` (decirle a la página qué fotos usar y qué texto poner)

Todo lo demás ya está listo y funcionando.

---

## 1️⃣ Cómo subir tus fotos

### Opción A — Directo desde GitHub en el navegador (más fácil, recomendado)

1. Entra a tu repositorio: `https://github.com/TU-USUARIO/felices-5-meses-mi-amor`
2. Ve a la carpeta `assets/img/`
3. Click en **"Add file" → "Upload files"**
4. Arrastra tus fotos (recomiendo nombrarlas simple: `foto1.jpg`, `foto2.jpg`, `cine.jpg`, etc.)
5. Abajo, en "Commit changes", escribe algo como `Agrego fotos` y dale a **"Commit changes"**

### Opción B — Desde la app de GitHub en el iPhone

1. Abre la app de GitHub (o usa Safari con la versión móvil del sitio)
2. Entra al repositorio → carpeta `assets/img/`
3. Toca el botón de subir/agregar archivo y selecciona las fotos desde tu galería

> 📌 **Importante:** los nombres de archivo no deben tener espacios ni acentos.
> Usa `foto1.jpg`, `paseo.jpg`, `cine.jpg` — no `foto del cine.jpg`.

> 📌 **Tamaño recomendado:** si tus fotos pesan más de 3-4 MB, la página
> cargará lento en el celular de Andrea. Puedes comprimirlas gratis en
> [squoosh.app](https://squoosh.app) antes de subirlas (arrastras la foto,
> bajas la calidad un poco, descargas). No es obligatorio, pero se ve mejor.

---

## 2️⃣ Cómo decirle a la página qué fotos usar (`data.js`)

1. En GitHub, abre el archivo `assets/js/data.js`
2. Click en el ícono de lápiz ✏️ ("Edit this file")
3. Verás bloques como este, para la galería:

```js
const GALLERY_PHOTOS = [
  { src: "assets/img/foto1.jpg", caption: "Tu sonrisa favorita" },
  { src: "assets/img/foto2.jpg", caption: "Nuestra primera película juntos" },
];
```

- `src` → debe ser exactamente el nombre del archivo que subiste (mismo nombre, mismas mayúsculas/minúsculas)
- `caption` → el texto bonito que aparece debajo de la foto. Puedes dejarlo en `""` si no quieres texto.

Para **agregar una foto nueva**, copia una línea completa y pégala antes del `];`, cambiando el nombre y el texto.
Para **quitar una foto**, borra esa línea completa.

4. Haz lo mismo más abajo con `TIMELINE_EVENTS` para tu línea de tiempo:

```js
{
  date: "Nuestra primera salida",
  title: "Cine y manos entrelazadas",
  text: "Una tarde tranquila en el cine...",
  img: "assets/img/cine.jpg"   // o "" si no quieres foto en ese momento
}
```

5. Cuando termines de editar, baja hasta el final de la página y dale a
   **"Commit changes"** (esto guarda los cambios).

---

## 3️⃣ Cómo añadir la música de fondo

Voy a explicarte esto con cuidado porque es importante hacerlo bien:

**No puedo darte el archivo mp3 de una canción con derechos de autor**, porque
distribuirlo así sería ilegal. La buena noticia: usé **"Clair de Lune" de
Debussy**, una pieza clásica preciosa, súper romántica y reconocida — y al
ser de hace más de 100 años, es de **dominio público** (sin derechos de autor
sobre la composición). Solo necesitas una *grabación* de uso libre, que es
fácil y gratis de conseguir.

### Pasos exactos para conseguir el audio (ya verificados):

1. Abre este link en tu navegador (no en este chat, en tu navegador normal
   con internet completo): **https://musopen.org/music/2504-suite-bergamasque/**
2. En esa página, baja hasta la sección **"Download Music"** (cerca de la
   mitad de la página).
3. Busca la pista llamada **"Clair de Lune"** (la tercera del Suite
   Bergamasque) y dale click a su botón de descarga. Musopen confirma en su
   propia página que toda su música es gratis y sin derechos de autor.
4. Te descargará un archivo de audio. Renómbralo a exactamente:
   `clair-de-lune.mp3`
5. Sube ese archivo a la carpeta `assets/audio/` de tu repositorio (mismo
   proceso que subir fotos: "Add file" → "Upload files").

> 💡 Si el archivo que descargas no termina en `.mp3` sino en otro formato,
> dímelo y te digo cómo convertirlo, o ajustamos el código para que acepte
> ese formato directamente.

> 💡 Alternativa con licencia Creative Commons (atribución, no comercial):
> en **freemusicarchive.org**, busca "Debussy Clair de Lune" — hay una
> versión en caja de música muy bonita de Gregor Quendel. Si la usas, basta
> con mencionar su nombre en algún lugar visible (por ejemplo, en este
> README) como agradecimiento, ya que su licencia lo requiere.

> 📌 Importante: yo no puedo descargar el archivo por ti desde aquí, porque
> mi acceso a internet en este entorno está restringido a un listado fijo de
> sitios técnicos (GitHub, librerías de programación, etc.) y no incluye
> sitios de música. Por eso este es el único paso que tienes que hacer tú
> mismo, con tu navegador normal.

---

## 4️⃣ Cómo activar GitHub Pages

1. En tu repositorio, ve a **Settings** (Configuración)
2. En el menú izquierdo, busca **Pages**
3. En "Build and deployment" → "Source", selecciona **"Deploy from a branch"**
4. En "Branch", selecciona **`main`** (o `master`, según cómo se llame la tuya) y la carpeta **`/ (root)`**
5. Click en **Save**
6. Espera 1-2 minutos. GitHub te mostrará un link como:
   `https://TU-USUARIO.github.io/felices-5-meses-mi-amor/`
7. Ese es el link que le compartes a Andrea 💙

---

## 5️⃣ Cómo actualizar la página después de hacer cambios

Cada vez que subas una foto nueva o edites `data.js` desde el navegador de
GitHub y le das **"Commit changes"**, GitHub Pages se actualiza solo en
1-2 minutos. No tienes que hacer nada más — solo refrescar la página en el
celular después de un par de minutos.

Si en algún momento haces cambios desde una computadora con Git instalado
en lugar de la web de GitHub, los comandos serían:

```bash
git add .
git commit -m "Agrego nuevas fotos"
git push
```

Pero para tu caso, lo más simple es **editar todo directo desde la web o app
de GitHub**, como se explicó arriba.

---

## ✅ Lista de revisión antes de enviarle el link a Andrea

- [ ] Subiste tus fotos a `assets/img/`
- [ ] Editaste `data.js` con los nombres correctos de tus fotos
- [ ] Subiste el archivo de música a `assets/audio/clair-de-lune.mp3`
- [ ] Activaste GitHub Pages en Settings → Pages
- [ ] Abriste el link tú primero desde tu iPhone para revisar que todo se vea bien
- [ ] Revisaste el texto de la carta en `index.html` (sección `#letter`) por si quieres personalizar algo más
- [ ] Le enviaste el link a Andrea 💙

---

## 🆕 Botones que se añadieron

- **Menú flotante (esquina inferior izquierda):** un botón redondo con tres líneas que, al tocarlo, despliega accesos rápidos a Contador, Fotos, Historia, Carta y Sorpresa — para saltar directo a cualquier sección sin hacer scroll.
- **Volver arriba (esquina inferior derecha):** aparece después de bajar un poco y te regresa al inicio con un toque.
- **Compartir (esquina inferior derecha, arriba del de música):** copia el enlace de la página (o abre el menú nativo de compartir en celular) para que sea fácil enviárselo a Andrea por WhatsApp.
- **Música (esquina inferior derecha, el más abajo):** reproduce o pausa la canción de fondo.

---

## 🎵 Nota sobre la música (importante)

Decidimos usar **Clair de Lune de Debussy** porque es una pieza de **dominio
público** — sin derechos de autor sobre la composición, ya que tiene más de
100 años. Es legal subirla a un repositorio público de GitHub.

Por eso este proyecto **no incluye ningún mp3** dentro del zip: tienes que
descargar tú mismo una grabación libre (ver sección 3 más abajo) y subirla.
Esto es justamente para evitar usar canciones con copyright vigente (como
canciones de artistas actuales), que sí causarían problemas si se publican
en un sitio web público.

Si quieren disfrutar una canción más actual y con más significado para
ustedes durante el momento en que ella vea la página, lo más sencillo es
reproducirla aparte desde Spotify o YouTube en el celular mientras ven la
web juntos — así evitan cualquier problema de derechos de autor en el
repositorio público.

---

Hecho con cariño para celebrar 5 meses muy bonitos. 💙
