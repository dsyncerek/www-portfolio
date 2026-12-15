> **Created in 2017, rebuilt in 2025–2026.** The site started as a hand-written page, later moved to Twig, was migrated to
> Astro in 2025 and redesigned in 2026 with the help of an AI coding assistant.

[![CI](https://github.com/dsyncerek/www-portfolio/actions/workflows/ci.yml/badge.svg)](https://github.com/dsyncerek/www-portfolio/actions/workflows/ci.yml)

# www-portfolio

My personal website: a single page with a short bio, contact links and a featured project, drawn over an animated
starry sky.

**Live:** [dsyncerek.dev](https://dsyncerek.dev/)

![dsyncerek.dev](public/cover.png)

## Features

- Static, single-page site built with Astro – no client-side framework, only a small script for the background
- Animated night sky: "galaxies" and stars generated for the current viewport size, drifting slowly with CSS transitions
- Respects `prefers-reduced-motion` (the sky stays still and the fade-in is disabled)
- Featured project card ([FlashTrack](https://flashtrack.live/en/)) with an optimized AVIF screenshot (`astro:assets`)
- Self-hosted fonts (Oswald, Source Serif 4) via Fontsource
- Open Graph tags with a cover image
- Google Analytics loaded off the main thread with Partytown

## Tech stack

| Area      | Technologies                                                         |
| --------- | -------------------------------------------------------------------- |
| Framework | Astro 7 (static output), TypeScript                                  |
| Styling   | Tailwind CSS 4 (`@tailwindcss/vite`, `@theme` tokens), scoped styles |
| Other     | Fontsource, `@astrojs/partytown`                                     |
| Tooling   | Prettier 3 + `prettier-plugin-astro`, husky + lint-staged            |
| Platform  | Node.js 24 (see `.nvmrc`), npm, GitHub Actions, Cloudflare           |

## Getting started

Requirements: Node.js 22 or newer (24 in `.nvmrc`) and npm.

```bash
git clone https://github.com/dsyncerek/www-portfolio.git
cd www-portfolio
nvm use
npm install
npm run dev                          # http://localhost:4321
```

### Scripts

| Script                 | Description                                   |
| ---------------------- | --------------------------------------------- |
| `npm run dev`          | Start the Astro dev server                    |
| `npm run build`        | Build the static site to `dist/`              |
| `npm run preview`      | Serve the production build locally            |
| `npm run format`       | Format with Prettier                          |
| `npm run format:check` | Check formatting without writing (used in CI) |

A pre-commit hook (husky + lint-staged) formats staged files with Prettier.

## Project structure

```text
.
├── public/                         # favicon and Open Graph cover image
├── src/
│   ├── assets/                     # images processed by astro:assets
│   ├── components/
│   │   ├── SkyBackground/          # animated background
│   │   │   ├── SkyBackground.astro # styles + client script that builds the sky
│   │   │   └── sky/                # Sky, Galaxy, Star classes and helpers
│   │   └── SocialButton/           # icon links (email, GitHub, LinkedIn, …)
│   ├── layouts/Layout.astro        # <head>, meta tags, fonts, analytics
│   ├── pages/index.astro           # the page itself
│   └── styles/global.css           # Tailwind import, theme tokens, base styles
├── astro.config.mjs                # Tailwind (Vite plugin) + Partytown
├── wrangler.jsonc                  # Cloudflare Workers static assets config
└── .github/                        # CI workflow, Dependabot
```

## How the sky works

`SkyBackground.astro` runs a small TypeScript script in the browser. `Sky` creates a fixed, full-screen layer and fills
it with:

- **galaxies** – clusters of stars (10 on wide screens, 5 on narrow ones),
- **free stars** – some static, some moving; their number scales with the viewport area.

Each moving element gets a random target position and slides towards it with a long CSS `transition`, so the animation
costs almost nothing on the main thread. With `prefers-reduced-motion: reduce` nothing moves.

## Deployment

`npm run build` produces a fully static site in `dist/`, which can be hosted on any static host.

The live site runs on [Cloudflare Workers](https://developers.cloudflare.com/workers/static-assets/) as static assets,
deployed by Workers Builds on every push to `master`:

| Setting        | Value                                          |
| -------------- | ---------------------------------------------- |
| Build command  | `npm run build`                                |
| Deploy command | `npx wrangler deploy` (reads `wrangler.jsonc`) |
| Domain         | custom domain `dsyncerek.dev`                  |

`wrangler.jsonc` only uploads `dist/` as assets; no Worker code and no `@astrojs/cloudflare` adapter are needed.

## [License](LICENSE)
