# Carol Agurcia · Portfolio

One-page portfolio for Carol Agurcia, Senior UI/UX Designer. Built on the
[Molten Ink template](https://kedhar-components.pages.dev/#molten-ink-template) (MIT, see `LICENSE`).
React + Vite + Tailwind CSS v4.

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in dist/
npm run typecheck
```

Live site: https://gabonetoruiz.github.io/carol-agurcia-portfolio/ (deploys automatically from `main`).

## Where things live

| File | What it is |
|---|---|
| `src/content/carol.ts` | **All page content**: name, tagline, manifesto, projects, links, images. Edit this. |
| `src/components/ui/molten-ink-template.tsx` | The template component (loader, hero ink, showreel, manifesto, work grid, footer). |
| `public/images/` | Carol's images. Reference them as `asset("images/<file>")` so they work on GitHub Pages. |
| `.github/workflows/deploy.yml` | Builds and deploys to GitHub Pages on every push to `main`. |
| `index.html` | Page title, description, social preview tags. |

## Still to replace (marked `TODO` in `src/content/carol.ts`)

- [ ] 12 real case studies: title, discipline, year, tile colour, `href` to the case study
- [ ] Project images: transparent square cut-outs, about 640×640 (device mockups, product renders)
- [ ] Hero cut-out (about 558×880, transparent) and showreel cover (about 1536×1024)
- [ ] Footer cut-out (about 433×848, transparent), or keep the glove
- [ ] Email, LinkedIn and Dribbble/Behance URLs
- [ ] Social preview image (`og:image` in `index.html`)

Placeholder images are still loaded from the template author's host.

## Template notes

- Short project titles read best: each one is also painted large on the coloured tile the blob uncovers.
- Keep manifesto lines short, at most about 32 characters, so each stays on one row. The first line is indented on wide screens.
- With `prefers-reduced-motion`, the loader is skipped and all motion stops.
