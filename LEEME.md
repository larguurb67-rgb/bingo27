# bingo 27 — web instalable (PWA)

Es una web normal que en el móvil se puede instalar como app: icono en la pantalla de inicio, pantalla completa y funciona sin conexión.

## Archivos
- `index.html` — la app entera
- `manifest.json` — nombre, colores e iconos de la app instalada
- `sw.js` — permite abrirla sin conexión. Si cambias archivos, sube `V` (bingo27-v1 → v2) para que los móviles cojan la versión nueva.
- `icons/` — iconos de la app

## Publicarla (gratis, 2 minutos)
Para que se pueda instalar tiene que estar en una dirección https. La forma más rápida:

1. Entra en https://app.netlify.com/drop
2. Arrastra esta carpeta `bingo27` entera a la página.
3. Te da un enlace tipo `https://algo.netlify.app`. Ese es el que se comparte.

También vale Vercel: `npx vercel` dentro de la carpeta.

## Instalarla en el móvil
- **Android (Chrome):** abrir el enlace y pulsar el botón «Instalar app» de arriba.
- **iPhone (Safari):** Compartir → «Añadir a pantalla de inicio». El botón «Instalar app» explica los pasos.

## Ojo
Sigue siendo un prototipo: los datos (y fotos/vídeos) se guardan solo en el móvil de cada persona, y compartir con amigos es de ejemplo. Para cuentas, compartir de verdad y fotos en la nube, el siguiente paso es conectarlo a Supabase.
