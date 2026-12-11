# Portafolio de Carol Agurcia

Sitio en React + Vite + Tailwind CSS v4. Gabriel y Carol trabajan juntos en este repositorio.

## Trabajo en equipo

- **Antes de cambiar algo**, trae los últimos cambios: `git pull --rebase`.
- **`main` se publica solo** en https://carolagurcia.com/ (GitHub Pages, unos pocos minutos).
  Haz commit y push únicamente cuando la persona lo pida.
- Si quieren revisar algo antes de publicarlo, usa una rama y abre un pull request.
- Antes de un push: `npm run typecheck` y `npm run build`.
- Si hay un conflicto, explica qué cambió cada quien y pregunta antes de descartar algo.

## Comandos

```bash
npm install
npm run dev        # http://localhost:5173
npm run typecheck
npm run build
```

## Dónde está cada cosa

| Archivo | Contenido |
|---|---|
| `src/content/carol.ts` | Nombre, textos de la página principal, lista de proyectos, colores, email y redes |
| `src/content/case-studies.ts` | Texto de cada caso de estudio |
| `public/images/projects/<slug>/` | `cover.webp` y las pantallas `1.webp`, `2.webp`, `3.webp` |
| `src/components/ui/molten-ink-template.tsx` | Página principal: diseño y animaciones |
| `src/components/case-study.tsx` y `.css` | Página de caso de estudio |

## Cosas a tener en cuenta

- El `<slug>` sale del título del proyecto ("PAID Network" → `paid-network`). Si cambias un título,
  renombra su carpeta de imágenes y su entrada en `case-studies.ts`, y agrega el slug anterior a
  `renamed` en `src/App.tsx` para que los enlaces viejos sigan funcionando.
- Colores de proyectos (paleta "Atardecer rosa"): `tile` es el fondo y debe ser claro para que el
  nombre en negro se lea; `ink` son las letras grandes detrás del dispositivo.
- El rosa de la marca es `#ff4e9e` y el fondo `#0d0d0d`.
- El diseño de la plantilla se mantiene tal como está, salvo que pidan cambiarlo.
- Usa `asset("images/...")` para las rutas de imágenes.

## Pendiente

- Los roles, tiempos, equipos, cifras, citas y años de los proyectos son texto de relleno
  (excepto la descripción de Artistory): Carol tiene que confirmarlos.
- El enlace de Dribbble todavía apunta a la página principal de Dribbble.
- `hello@carolagurcia.com` necesita reenvío de correo (Cloudflare Email Routing).
