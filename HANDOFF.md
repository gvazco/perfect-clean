# HANDOFF — Perfect Clean

Documento de traspaso generado desde la sesión del proyecto `omecihuatl-web` (13 dic 2026).
El objetivo es continuar en este proyecto con un trabajo **similar al realizado en Omecihuatl**.
Antes de implementar, confirmar con el usuario el alcance exacto (ver “Siguiente paso”).

## Datos del proyecto

- Ruta del repo Astro: `/home/gustavovazco/Documentos/DEV/PerfectClean/site`
- Este directorio es la raíz del repositorio Git (hay `.git` aquí). Abrir opencode en esta carpeta.
- Sitio: Perfect Clean — limpieza y mantenimiento industrial.
- URL de producción: `https://perfect-clean.gbvazco.net`
- Astro `^5.7.10`, npm, salida estática, TypeScript strict.
- Estilos actuales: **CSS plano propio** en `src/styles/global.css` (no Tailwind).
- Sin base de datos ni backend.

## Estado actual

Página única (`/`) compuesta por:

- `src/layouts/Layout.astro` — HTML, SEO, OG, JSON-LD LocalBusiness, AOS desde CDN.
- `src/components/`: `Header`, `Hero`, `Plans`, `Services`, `WhyUs`, `Process`, `Contact`, `Footer`.
- `src/pages/index.astro` — compone el landing.
- `src/pages/sitemap.xml.ts` — sitemap manual.
- `src/assets/images/` — imágenes optimizadas con `Picture` de `astro:assets`.
- `public/` — favicon, `p-icon.svg`, `og-image.svg`, `robots.txt`.

Paleta actual (azules, no copiar la de Omecihuatl tal cual):

```
--bg #f4f8fb · --surface #ffffff · --primary #0b5f87
--primary-dark #084666 · --accent #25b0c9
--text #1d2a33 · --muted #5d6f7c · --line #d7e5ee
```

### Cambios sin commit — NO sobrescribir

`git status` muestra modificaciones locales en:

- `src/components/Plans.astro`
- `src/assets/images/limpiador-de-suelos.png`

Revisar el diff con el usuario antes de tocar esos archivos. No hacer commit ni descartar cambios sin autorización.

## Referencia: lo construido en Omecihuatl

Proyecto: `/home/gustavovazco/Documentos/DEV/omecihuatl-web` (solo lectura como referencia).
Stack: Astro 5 + Tailwind 4 vía `@tailwindcss/vite`, estático, desplegado en Coolify con Railpack.

Funcionalidad y patrones reutilizables:

- **Tailwind 4**: `@tailwindcss/vite` en `astro.config.mjs`; tokens y animaciones en `src/styles/global.css` con `@theme`.
- **Content collections desde Markdown**: `src/content.config.ts` usando el loader `glob` + zod; posts en `src/content/trabajos/*.md`; listado en `src/pages/mi-trabajo/index.astro`, detalle en `[slug].astro` con `render(entry)`, tarjeta en `src/components/TrabajoCard.astro`.
- **Header fixed**: contenedor fixed, barra centrada con `max-w-6xl`, esquinas superiores rectas y 8 px abajo, logo 350×80, menú móvil accesible (`aria-expanded`, cierre al navegar). Ver `src/components/Header.astro`.
- **Hero glass**: fondo fijo (`bg-fixed`), overlay y panel `backdrop-blur-xl` con animación flotante lenta y respeto a `prefers-reduced-motion`. Ver `src/pages/index.astro` y keyframes en `global.css`.
- **Datos de contacto centralizados**: `src/data/site.ts` (WhatsApp, correo, Instagram).
- **Layout SEO**: `src/layouts/BaseLayout.astro` (canonical, OG, Twitter, skip-link, fuentes).
- **Deploy Coolify/Railpack**: `railpack.json` (provider node 22), `.dockerignore`, `.nvmrc`. En Coolify: Build pack Railpack + Output type Static site + Publish Directory `/dist`.

## Qué adaptar a Perfect Clean

Decisiones pendientes con el usuario (preguntar antes de codificar):

1. ¿Migrar de CSS plano a Tailwind 4 conservando el diseño actual, o solo replicar secciones/patrones concretos?
2. ¿Agregar una sección tipo “trabajos/proyectos/casos” cargada desde Markdown con su detalle, como `mi-trabajo`?
3. ¿Cambiar header/hero al patrón fixed + glass de Omecihuatl, o mantener la identidad industrial actual?
4. ¿Se mantiene el despliegue actual (Dockerfile + nginx) o se migra a Railpack estático?

No aplicar la paleta de Omecihuatl: Perfect Clean ya tiene identidad azul. Reutilizar estructura y calidad de implementación, no la marca.

## Notas técnicas y errores conocidos

- **Tailwind 4 + typography**: para sobrescribir colores del plugin con variables propias, definir `.prose-*` fuera de `@layer components`; si no, el plugin gana y los títulos quedan grises.
- **Tailwind 4 animations**: declarar `--animate-*` y `@keyframes` dentro de `@theme`.
- **`astro check`**: en este equipo falla por `@astrojs/astro2tsx` (WASM) con Node 22.22. Validar con `npm run build`; no agregar `@astrojs/check` salvo que se resuelva.
- **Header fixed**: el contenido necesita padding superior (`pt-28`/`pt-32`) para no quedar debajo.
- **Imágenes**: verificar `img.complete`/`naturalWidth` y que no haya overflow horizontal en 320/390/768 px.
- **Logo Omecihuatl**: PNG transparente 350×81 en `public/images/logo.png`; se muestra 350×80 con `object-contain`.
- **Dev server en este repo**: el `AGENTS.md` local indica usar `astro dev --background` (y `astro dev stop/status/logs`).

## Comandos

```bash
cd /home/gustavovazco/Documentos/DEV/PerfectClean/site
git status
npm install
astro dev --background
npm run build
npm run preview
```

## Siguiente paso

Abrir opencode en `/home/gustavovazco/Documentos/DEV/PerfectClean/site`, leer este archivo y preguntar al usuario qué parte de Omecihuatl quiere replicar (Tailwind, sección Markdown, header/hero, despliegue) antes de modificar código. Revisar primero los cambios sin commit.
