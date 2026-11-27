# jeff-mbita-cloud-console

My portfolio, built as five ways to explore one cloud career: a landing page, a classic CV, a scroll-through journey, an AWS-style console and a terminal.

## Stack

- Next.js (App Router) and TypeScript
- Deployed on Vercel

## Run it locally

Requires Node.js 20.9 or later.

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Project structure

```
src/
  app/          routes: one folder per experience (/, /cv, /journey, /console, /terminal)
  components/   reusable UI pieces, grouped by experience
  data/         all content as typed data: certifications, projects, experience, journey
  lib/          site-wide config and small helpers
  styles/       design tokens, themes and the glass material
public/         images: badges, photos, resume
```

Content lives in `src/data`, not in components, so updating a certification or a project never means touching UI code.
