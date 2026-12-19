# Panel personal

Dashboard personal instalable como app (PWA): tareas, proyectos, búsqueda de empleo, hábitos, partidos del fin de semana, bitácora de ideas, planes sociales, pomodoro y diario.

## Estructura

```
index.html              La app completa (HTML, CSS y JS en un solo archivo)
manifest.webmanifest    Nombre, colores e iconos para instalarla
sw.js                   Service worker: la app abre sin internet
icons/                  Iconos de la app
.github/workflows/      Publicación automática en GitHub Pages
```

## Publicar en GitHub Pages

1. Sube el código a la rama `main`.
2. En GitHub: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. En la pestaña **Actions** espera a que termine "Publicar en GitHub Pages".
4. Tu app queda en `https://TU_USUARIO.github.io/NOMBRE_DEL_REPO/`.

Cada `git push` a `main` la vuelve a publicar.

## Instalarla como app

La app trae un botón **Instalar app** arriba a la derecha. Si tu navegador no permite instalar con un toque, el botón muestra los pasos. También puedes hacerlo a mano:

- **Android (Chrome):** menú ⋮ → *Instalar app* o *Agregar a la pantalla principal*.
- **iPhone (Safari):** botón Compartir → *Agregar a inicio*.
- **Computadora (Chrome o Edge):** icono de instalar en la barra de direcciones.

## Datos

Todo se guarda en el navegador de cada dispositivo (`localStorage`), así que el celular y la computadora no comparten información. Para sincronizarlos hace falta un backend (por ejemplo Supabase o Firebase).

## Actualizar

Edita `index.html`, haz commit y push. Si no ves los cambios en el celular, sube el número de versión en `sw.js` (`const V = 'panel-v2'`) para renovar la caché.

## Desarrollo local

Abre una terminal en la carpeta y corre `python3 -m http.server 8000`; luego entra a `http://localhost:8000`. (El service worker no funciona abriendo el archivo con doble clic.)

## Si no deja instalar

Toca **Instalar app** dentro de la app: muestra una revisión de archivos. Cada línea con ✗ es un archivo que falta en el repo (`manifest.webmanifest`, `icons/icon-192.png`, `icons/icon-512.png` o `sw.js`) y hay que subirlo a la raíz, con la misma estructura de carpetas.
