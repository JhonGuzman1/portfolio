# Technical Showcase

Static one-page technical showcase built with Astro, TypeScript and Tailwind CSS, deployed to GitHub Pages with GitHub Actions.

## Develop

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # type-check + static build to dist/
npm run preview
```

Requires Node >= 22.23.4.

## Editing content

The site is bilingual: Spanish at `/` (default) and English at `/en/`.
All content lives in `src/data/`, and every text is written as `{ es: '…', en: '…' }`. Components only render it.

| File | Content |
| --- | --- |
| `site.ts` | Name, role, hero summary and professional links (`null` hides a link and the Contact section) |
| `about.ts` | Experience section: intro and the four numbered areas |
| `projects.ts` | Projects: implemented features, stack, links, cover, architecture, screenshots |
| `expertise.ts` | Stack section: technical areas and technologies |
| `src/i18n/index.ts` | Interface strings (navigation, section titles, labels) |

### Adding screenshots

1. Put images in `src/assets/projects/` (PNG/JPG, at least 1600px wide).
2. Import them in `projects.ts`. Use `cover` for the lead image of the card, and `screenshots` for a gallery:

```ts
import dashboard from '../assets/projects/inventory-dashboard.png';
// ...
cover: { src: dashboard, alt: { es: 'Panel de inventario', en: 'Inventory dashboard' } },
```

Astro optimizes them at build time. A project without `cover` shows its architecture diagram instead.

## Deployment

1. Push this project to a GitHub repository, branch `main`.
2. In the repository, open **Settings → Pages** and set **Source** to **GitHub Actions**.
3. Every push to `main` runs `.github/workflows/deploy.yml` and publishes `dist/`.

`site` and `base` are derived automatically from the repository name in `astro.config.mjs`:

- Repository `<user>.github.io`: the site is served at `https://<user>.github.io/`.
- Any other name, for example `portfolio`: the site is served at `https://<user>.github.io/portfolio/`.

HTTPS is provided by GitHub Pages. For a custom domain later, set the `SITE_URL` and `BASE_PATH=/` environment variables in the build step and add `public/CNAME`.
