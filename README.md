# jeff-mbita-cloud-console

My portfolio, built as five ways to explore one cloud career: a landing page, a classic CV, a scroll-through journey, an AWS-style console and a terminal.

## Stack

- Next.js (App Router), React and TypeScript (strict)
- CSS Modules with shared design tokens, light and dark themes
- Deployed on Vercel, checked by GitHub Actions on every push

## Run it locally

Requires Node.js 20.9 or later.

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

| Command | What it does |
| --- | --- |
| `npm run dev` | Development server with hot reload |
| `npm run typecheck` | TypeScript, no output files |
| `npm run lint` | ESLint |
| `npm run build` | Production build |

## Deploy on Vercel

1. Import the repository at [vercel.com/new](https://vercel.com/new). The defaults for Next.js are correct; no settings to change.
2. Optional, for the visit counter: in the project, open Storage, add **Upstash for Redis** and connect it. Vercel adds `KV_REST_API_URL` and `KV_REST_API_TOKEN` for you. Redeploy.
3. Optional, once you attach a custom domain: set `NEXT_PUBLIC_SITE_URL` (for example `https://jeffmbita.com`) so the sitemap and share previews use it.

| Variable | Needed for | Without it |
| --- | --- | --- |
| `KV_REST_API_URL`, `KV_REST_API_TOKEN` | Visit counter | The count is hidden |
| `NEXT_PUBLIC_SITE_URL` | Canonical address | Vercel's production URL is used |

The counter stores a single number. It records nothing about visitors: no IP addresses, no cookies.

## Project structure

```
src/
  app/          routes: one folder per experience (/, /cv, /journey, /console, /terminal), plus the visits API, sitemap and share image
  components/   reusable UI pieces, grouped by experience
  data/         all content as typed data: certifications, projects, experience, journey, articles
  lib/          site-wide config and logic: theme, search, builder rules, terminal commands, achievements
  styles/       design tokens, themes, the glass material and shared controls
public/         images: badges, photos
.github/        CI: typecheck, lint and build on every push and pull request
```

Content lives in `src/data`, not in components, so updating a certification or a project never means touching UI code.

## Security and privacy

- Strict security headers on every response (HSTS, no framing, no MIME sniffing, a locked-down permissions policy)
- No tracking scripts or third-party analytics
- The contact form opens the visitor's own email app; nothing is sent from or stored on the site
- Achievements and theme choice live only in the visitor's browser
