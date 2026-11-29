# Web de Yenifer Dreams

## Abrir en VS Code
1. Descomprime el ZIP.
2. VS Code > Archivo > Abrir carpeta > `yenifer-dreams`.
3. Instala la extensión **Live Server**, clic derecho en `index.html` > **Open with Live Server**.
   (Con doble clic también abre, pero los videos se van a YouTube en vez de verse en la página.)

## Estructura
- `index.html` — textos, secciones y enlaces
- `css/style.css` — colores (arriba, en `:root`) y diseño
- `js/main.js` — menú, galería, videos, reproductor, asistente y formulario
- `assets/img` — fotos (`-sm` es la versión liviana que se ve en la página)
- `assets/logo` — logo blanco, negro y favicon

## Cambios comunes
- **Foto:** reemplaza el archivo conservando el nombre (la grande y la `-sm`).
- **Video:** en `index.html` cambia el ID en `data-yt-id`, en `href` y en la miniatura.
  También puedes cambiar "Video 01" por el título real.
- **WhatsApp:** busca `573004574429` en `index.html` y `main.js`.

## Publicar
Sube la carpeta completa a Netlify, Vercel, GitHub Pages o tu hosting.
Después cambia `og:image` por la URL completa de `assets/img/compartir.jpg`.
