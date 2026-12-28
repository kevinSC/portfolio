# Portfolio

A bilingual developer portfolio focused on full-stack engineering, React and user experience.

## Primer hito local

Portada en React y TypeScript con selector ES/EN. Nexo, SeatFlow, Physics Lab y Forma son propuestas para revisión, no aplicaciones publicadas. Los textos e ilustraciones están en `src/main.tsx`; la paleta y el diseño responsive, en `src/style.css`.

### Ejecutar

Con Node.js 22.13+ de la serie 22, npm y las dependencias en caché (entorno verificado: Linux x64):

```sh
npm ci --offline --ignore-scripts --no-audit --no-fund
npm run build
npm run preview
```

Abrí http://127.0.0.1:5178/. Vite sirve `dist/`, que contiene todo el sitio estático. Detené la vista previa con Ctrl+C antes de ejecutar pruebas o usar `npm run dev` en el mismo puerto. Si no hay caché, la instalación offline requiere preparar las dependencias primero.

### Verificar

`npm test` comprueba tipos, genera `dist/` y prueba esa compilación con Chromium local. Si el ejecutable no se llama `chromium`, usá `CHROME_BIN=/ruta/al/chrome-headless-shell npm test`.

- En 320, 768 y 1440 px, comprobar una, dos y cuatro columnas sin desborde horizontal.
- Con Tab y Enter, elegir EN y seguir «View concepts» hasta el encabezado de propuestas. Volver a ES y comprobar el título.
- Revisar los textos de las cuatro propuestas antes de aprobar cualquier publicación.
