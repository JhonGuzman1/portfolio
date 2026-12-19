# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

A one-page personal portfolio (Jhon Guzman, Full Stack Developer), built with Astro 7 + TypeScript + Tailwind CSS 4 as a fully static site (SSG, no backend) and deployed to GitHub Pages. Spanish is the default locale at `/`, English at `/en/`. No UI framework (React etc.) — only Astro components plus small inline `<script>`s.

## Commands

```bash
npm run dev       # dev server, http://localhost:4321
npm run build     # astro check (type-check, must report 0 errors) + static build to dist/
npm run preview   # serve dist/
```

Requires Node >= 22.23.4 (Astro 7). There are no tests or linter; `npm run build` is the verification step.

To build with the same `base` path GitHub Pages will use, set the repo name: `GITHUB_REPOSITORY=<owner>/<repo> npm run build` (see Deployment).

## Architecture

**Content is data, components only render it.** All text lives in `src/data/*.ts` and `src/i18n/index.ts`; components should not contain user-facing copy.

- Every text is a `Localized` value `{ es, en }`, resolved with `t(value, lang)` from `src/i18n/index.ts`. Technology names are plain strings (same in both languages).
- `src/i18n/index.ts` holds interface strings (`ui`: nav, section kicker/titles, labels) and `homePath(lang)`, which builds locale URLs respecting `BASE_URL`.
- `src/pages/index.astro` and `src/pages/en/index.astro` are one-liners rendering `components/Home.astro` with a `lang` prop; `lang` is threaded through every section component.
- Data files: `site.ts` (name, role, hero summary, professional links), `projects.ts` (projects, in display order), `expertise.ts` (Stack section).
- `site.links` entries set to `null` are hidden everywhere; the Contact section renders only if at least one link is set.

**Projects** (`projects.ts` → `ProjectCard.astro`): `features` lists only implemented functionality (an empty list hides the block); `planned` (optional) renders under its own label. `cover` is shown full width above the text with `screenshots` as thumbnails below it; `demo` (optional) adds a "Visit site" link on the project's image; a project without `cover` falls back to its `architecture` diagram. Images live in `src/assets/projects/` and are imported in `projects.ts` so `astro:assets` optimizes them.

**Styling**: design tokens are CSS variables in `src/styles/global.css`, exposed to Tailwind via `@theme inline` (`bg-bg`, `text-fg`, `text-muted`, `border-line`, `text-accent`, …). Dark is the default; light mode is a `.light` class on `<html>` (custom variant `light:`), set before paint by an inline script in `BaseLayout.astro` and toggled by `ThemeToggle.astro` (persisted in `localStorage`). The only shared class is `.chip` (tags), in `@layer components`. Grid children containing wide content need `min-w-0` to avoid mobile overflow.

**Layout**: two columns on `lg`. `Sidebar.astro` (name, role, summary, section nav with scroll-spy, social icons, language and theme toggles) is sticky on the left; `main` scrolls on the right with Projects, Technologies and Contact. There is no Experience section on purpose: the CV covers it. Below `lg` everything stacks in one column and the section nav is hidden. Sections are plain lists without cards or decorative effects.

## Deployment

`.github/workflows/deploy.yml` builds on push to `main` and publishes `dist/` to GitHub Pages (repo setting: Pages → Source → GitHub Actions). `astro.config.mjs` derives `site` and `base` from `GITHUB_REPOSITORY`: repo `<owner>.github.io` → base `/`, any other repo → base `/<repo>`. `SITE_URL` / `BASE_PATH` env vars override this (e.g. for a custom domain). Never hardcode root-relative URLs; use `import.meta.env.BASE_URL`, `homePath()` or `astro:assets`.

## Content rules (from the site owner)

- Never invent experience, features, technologies or results. Project features and stacks must be verifiable (from the owner, screenshots or the live site).
- No company names, job titles or dates; no commercial/hiring language, prices or testimonials.
- Write plainly and briefly. The owner rejects generic, "AI-sounding" copy: avoid slogans, long comma-separated enumerations and filler phrases. When the owner supplies exact wording, use it verbatim and only translate it for the other locale.
- Every content change must be made in both `es` and `en`.
