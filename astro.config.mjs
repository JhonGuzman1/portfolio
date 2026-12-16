// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

/**
 * GitHub Pages addressing.
 *
 * In GitHub Actions, GITHUB_REPOSITORY ("owner/repo") is always set, so `site`
 * and `base` are derived automatically:
 *   - repo "<owner>.github.io"  -> https://<owner>.github.io/        base "/"
 *   - any other repo name       -> https://<owner>.github.io/<repo>/ base "/<repo>"
 *
 * SITE_URL / BASE_PATH override this (e.g. when a custom domain is added later).
 */
const [owner = 'username', repo = ''] = (process.env.GITHUB_REPOSITORY ?? '').split('/');
const isUserSite = repo.toLowerCase() === `${owner.toLowerCase()}.github.io`;

const site = process.env.SITE_URL ?? `https://${owner.toLowerCase()}.github.io`;
const base = process.env.BASE_PATH ?? (repo && !isUserSite ? `/${repo}` : '/');

export default defineConfig({
  site,
  base,
  output: 'static',
  trailingSlash: 'ignore',
  i18n: {
    locales: ['es', 'en'],
    defaultLocale: 'es',
    routing: { prefixDefaultLocale: false },
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
