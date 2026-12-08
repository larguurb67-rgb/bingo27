# bingo 27 — web instalable (PWA)

Es una web normal que en el móvil se puede instalar como app: icono en la pantalla de inicio, pantalla completa y funciona sin conexión.

## Archivos
- `index.html` — la app entera
- `manifest.json` — nombre, colores e iconos de la app instalada
- `sw.js` — permite abrirla sin conexión. Si cambias archivos, sube `V` (bingo27-v1 → v2) para que los móviles cojan la versión nueva.
- `icons/` — iconos de la app

## Dónde está
La app está en **https://bingo27.vercel.app**. Vercel publica solo cada cambio que se sube a GitHub (rama main). La dirección antigua de GitHub Pages redirige ahí.

## Publicarla en otro sitio (opcional)
Para que se pueda instalar tiene que estar en una dirección https. La forma más rápida:

1. Entra en https://app.netlify.com/drop
2. Arrastra esta carpeta `bingo27` entera a la página.
3. Te da un enlace tipo `https://algo.netlify.app`. Ese es el que se comparte.

También vale Vercel: `npx vercel` dentro de la carpeta.

## Instalarla en el móvil
- **Android (Chrome):** abrir el enlace y pulsar el botón «Instalar app» de arriba.
- **iPhone (Safari):** Compartir → «Añadir a pantalla de inicio». El botón «Instalar app» explica los pasos.

## Ojo
Las cuentas, los cartones, las fotos y los vídeos se guardan en Supabase (proyecto de la organización bingo27). Sin cuenta, la app funciona solo en el propio móvil.
