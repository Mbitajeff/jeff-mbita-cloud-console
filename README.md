# jeff-mbita-cloud-console

My portfolio, built as five ways to explore one cloud career: a landing page, a classic CV, a scroll-through journey, an AWS-style console and a terminal. Pick the one that fits how you like to read.

**Live site:** [jeff-mbita-cloud-console.vercel.app](https://jeff-mbita-cloud-console.vercel.app)

![Landing page in light theme](docs/screenshots/home-light.png)

[![CI](https://github.com/Mbitajeff/jeff-mbita-cloud-console/actions/workflows/ci.yml/badge.svg)](https://github.com/Mbitajeff/jeff-mbita-cloud-console/actions/workflows/ci.yml)
![Next.js](https://img.shields.io/badge/Next.js-16-black)
![React](https://img.shields.io/badge/React-19-61dafb)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178c6)
![Deployed on Vercel](https://img.shields.io/badge/deployed%20on-Vercel-black)

## Contents

- [The five experiences](#the-five-experiences)
- [Features in detail](#features-in-detail)
- [Stack](#stack)
- [How it is built](#how-it-is-built)
- [Run it locally](#run-it-locally)
- [Deploy on Vercel](#deploy-on-vercel)
- [Project structure](#project-structure)
- [Updating the content](#updating-the-content)
- [Security and privacy](#security-and-privacy)
- [Continuous integration](#continuous-integration)

## The five experiences

| Route | Experience | Best for |
| --- | --- | --- |
| [`/`](https://jeff-mbita-cloud-console.vercel.app) | **Landing page** | A quick introduction and a choice of how to explore |
| [`/cv`](https://jeff-mbita-cloud-console.vercel.app/cv) | **Classic CV** | Recruiters who want experience, certifications, skills and projects on one page |
| [`/journey`](https://jeff-mbita-cloud-console.vercel.app/journey) | **My Journey** | The story, from control engineering at Kenya Power to cloud architecture |
| [`/console`](https://jeff-mbita-cloud-console.vercel.app/console) | **AWS Console** | Exploring certificates, architectures and projects in an interactive cloud console |
| [`/terminal`](https://jeff-mbita-cloud-console.vercel.app/terminal) | **Terminal** | People who prefer the command line, including a live AI agent incident drill |

Every experience shares the same content and the same light and dark themes.

<table>
  <tr>
    <td><img src="docs/screenshots/home-light.png" alt="Landing page, light theme"></td>
    <td><img src="docs/screenshots/home-dark.png" alt="Landing page, dark theme"></td>
  </tr>
  <tr>
    <td align="center">Landing page, light theme</td>
    <td align="center">Landing page, dark theme</td>
  </tr>
</table>

## Features in detail

### Classic CV

A single page with a sticky section nav (Profile, Experience, Certifications, Skills, Projects, Contact) and a resume download.

![Classic CV](docs/screenshots/cv.png)

### My Journey

A scroll-through story told in chapters from 2019 to today, with a timeline that tracks where you are, headline stats, a one-minute film and an optional animated intro (the Grid Guardian, with sound you can switch on).

![My Journey](docs/screenshots/journey.png)

### AWS Console

The main experience, modelled on the AWS Management Console.

- **Dashboard** with headline stat cards, a scrolling status ticker, a "Deploy me" pipeline that ends at the contact form, a "Find your fit" picker and a **live GitHub card** (repos, followers, languages and recent pushes, refreshed every hour)
- **Sidebar views** for Projects, Architecture, Experience, Certificates, Skills, Milestones, Writing and Contact
- **Command palette** (`Ctrl` + `K` or `Cmd` + `K`) that searches pages, certifications, projects, skills and articles at once
- **System status panel** behind the "System online" pill, including the live visit counter and the visitor's achievements

![Console dashboard](docs/screenshots/console-dashboard.png)

<table>
  <tr>
    <td><img src="docs/screenshots/console-command-palette.png" alt="Command palette searching for arch"></td>
    <td><img src="docs/screenshots/console-status-panel.png" alt="System status panel with visit counter and achievements"></td>
  </tr>
  <tr>
    <td align="center">Command palette</td>
    <td align="center">System status, visit counter and achievements</td>
  </tr>
</table>

#### Architecture

Each featured project (AfroCinemax serverless, the Governance Kit for AI agents, the DevSecOps pipeline and Agentic AI to Production) is drawn as a flow of AWS services. **Send a request** walks through it one service at a time.

![Architecture viewer](docs/screenshots/console-architecture.png)

Below it, **Build your own architecture** lets visitors add services, connect them and drag them around. Every link is checked against real rules (for example, what may talk to DynamoDB directly) and the design is scored against six Well-Architected checks: entry point, compute, data, security, operations and reliability. Starter templates cover a serverless API, a static website, containers and an AI agent.

![Architecture builder scoring 6 out of 6](docs/screenshots/console-architecture-builder.png)

#### Certificates

35 credentials grouped by category, each with its badge, issue and expiry dates and a link to verify it.

![Certificates](docs/screenshots/console-certificates.png)

### Terminal

A working shell in the browser with Tab completion, command history (`↑` and `↓`) and `Ctrl` + `L` to clear. Type `help` to see every command.

![Terminal running whoami and status](docs/screenshots/terminal.png)

| Command | What it does |
| --- | --- |
| `whoami`, `status` | About me and a (simulated) system status |
| `certs`, `skills`, `experience`, `milestones`, `writing` | The same content as the CV, as text |
| `projects`, `inspect <number>` | List projects, then open one |
| `architecture` | Project architecture flows |
| `incident` | Handle a simulated AI agent incident |
| `deploy` | Run the deploy-jeff pipeline |
| `scan <text>` | Run my agent-config scanner on some text |
| `journey`, `cv`, `console`, `home` | Jump to another experience |
| `banner`, `date`, `echo`, `coffee`, `clear` | The usual extras |

#### The incident drill

`incident` opens a SEV-2: a support agent on Amazon Bedrock tried to read `~/.aws/credentials` after a prompt injection in a customer ticket. Visitors work it like a real on-call engineer: read the audit log, contain the agent with a PreToolUse hook, revoke its sessions and patch the gap so CI catches the injection next time. The drill is based on my open-source [claude-code-governance-kit](https://github.com/Mbitajeff/claude-code-governance-kit).

![Incident drill resolved, with the Incident Commander achievement](docs/screenshots/terminal-incident.png)

`scan` runs a small version of the same kit's rules in the browser. It flags prompt-injection phrases, remote code piped into a shell, bypassed permission checks, blanket allow rules, AWS access keys and plain `http` to non-local hosts.

### Achievements

Eight small, hidden achievements reward exploring: Explorer, Power User, Collector, Architect, Storyteller, Incident Commander, Ship It and Least Privilege (find the hidden `sudo`). They are stored only in the visitor's browser.

## Stack

| Layer | Choice |
| --- | --- |
| Framework | Next.js 16 (App Router) with React 19 |
| Language | TypeScript, strict mode |
| Styling | CSS Modules, shared design tokens, light and dark themes, a glass material |
| Fonts | Inter, Newsreader and JetBrains Mono, self-hosted with Fontsource |
| Data | Typed TypeScript modules in `src/data` (no CMS, no database for content) |
| Visit counter | Upstash Redis through Vercel's Redis integration, over its REST API |
| Live data | GitHub REST API, unauthenticated, cached for one hour |
| Hosting | Vercel |
| CI | GitHub Actions |

There are no UI or state libraries. The only runtime dependencies are Next.js, React and the three fonts.

## How it is built

```mermaid
flowchart LR
  V[Visitor] --> E[Vercel Edge]
  E --> N[Next.js App Router]
  N --> P["Pages: / /cv /journey /console /terminal"]
  P --> D[(src/data<br/>typed content)]
  N --> A["/api/visits"]
  A --> R[(Upstash Redis<br/>one number)]
  N --> G[GitHub API<br/>cached 1 hour]
```

- **Content is data.** Every certification, project, job, chapter and article is a typed object in `src/data`. The CV, Journey, Console and Terminal all read from the same source, so one edit updates all five experiences.
- **Logic is separate from UI.** The builder rules (`src/lib/builder.ts`), terminal commands (`src/lib/terminal.ts`), scanner (`src/lib/scanner.ts`) and achievements (`src/lib/achievements.ts`) are plain TypeScript, easy to read and test.
- **The visit counter fails safe.** Each browser counts once per session. The API only accepts a count from the site's own pages, and if Redis is not configured the counter switches itself off and the UI hides it.
- **Live GitHub numbers fail honestly.** If GitHub cannot be reached, the card says so rather than showing stale or invented figures.
- **Share previews and SEO** come from `opengraph-image.tsx`, `sitemap.ts` and `robots.ts`.

## Run it locally

Requires Node.js 20.9 or later.

```bash
git clone https://github.com/Mbitajeff/jeff-mbita-cloud-console.git
cd jeff-mbita-cloud-console
npm install
npm run dev
```

Then open http://localhost:3000. The visit counter stays hidden locally unless you add the Redis variables below to `.env.local` (or run `vercel env pull .env.local`).

| Command | What it does |
| --- | --- |
| `npm run dev` | Development server with hot reload |
| `npm run typecheck` | TypeScript, no output files |
| `npm run lint` | ESLint |
| `npm run build` | Production build |
| `npm start` | Serve the production build |

## Deploy on Vercel

1. Import the repository at [vercel.com/new](https://vercel.com/new). The defaults for Next.js are correct; no settings to change.
2. Optional, for the visit counter: in the project, open **Storage**, add **Upstash for Redis** (or connect an existing one) and connect it to the project. Vercel adds `KV_REST_API_URL` and `KV_REST_API_TOKEN` for you. Redeploy.
3. Optional, once you attach a custom domain: set `NEXT_PUBLIC_SITE_URL` (for example `https://jeffmbita.com`) so the sitemap and share previews use it.

| Variable | Needed for | Without it |
| --- | --- | --- |
| `KV_REST_API_URL`, `KV_REST_API_TOKEN` | Visit counter | The count is hidden |
| `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN` | Visit counter (alternative names, used if the `KV_` ones are absent) | The count is hidden |
| `NEXT_PUBLIC_SITE_URL` | Canonical address | Vercel's production URL is used |

The counter stores a single number. It records nothing about visitors: no IP addresses, no cookies.

## Project structure

```
src/
  app/          routes: one folder per experience (/, /cv, /journey, /console, /terminal),
                plus the visits API, sitemap, robots and share image
    console/    dashboard plus architecture, certificates, contact, experience,
                milestones, projects, skills and writing views
  components/   reusable UI, grouped by experience (console, cv, journey, landing, terminal)
  data/         all content as typed data: certifications, projects, experience,
                journey, milestones, skills, articles, architectures, builder rules
  lib/          site-wide config and logic: theme, search, builder rules, terminal
                commands, scanner, achievements, GitHub and visit counter
  styles/       design tokens, themes, the glass material and shared controls
public/         images: certification badges, journey media, profile photo
docs/           README screenshots
.github/        CI: typecheck, lint and build on every push and pull request
```

## Updating the content

Content lives in `src/data`, not in components, so updating a certification or a project never means touching UI code.

| To change | Edit |
| --- | --- |
| Name, title, links, email | `src/lib/site.ts` |
| Certifications and badges | `src/data/certifications.ts` and `public/badges/` |
| Projects | `src/data/projects.ts` |
| Work experience | `src/data/experience.ts` |
| Journey chapters | `src/data/journey.ts` |
| Architecture flows | `src/data/architectures.ts` |
| Console status ticker | `src/data/consoleTicker.ts` |

## Security and privacy

- Strict security headers on every response, set in `next.config.ts`: HSTS (two years, subdomains included), `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, a strict referrer policy and a permissions policy that turns off camera, microphone, geolocation and payment
- The `X-Powered-By` header is removed
- No tracking scripts or third-party analytics
- The visits API rejects counts from other origins
- The contact form opens the visitor's own email app; nothing is sent from or stored on the site
- Achievements and theme choice live only in the visitor's browser

## Continuous integration

GitHub Actions runs on every push to `main` and on every pull request: `npm ci`, then typecheck, lint and a production build on Node 22. The workflow has read-only permissions and cancels superseded runs. Vercel builds and deploys `main` automatically.

---

Built by [Jeff Mbita](https://www.linkedin.com/in/jeff-mbita-a91672241) in Nairobi. Find more on [GitHub](https://github.com/Mbitajeff) and [Medium](https://medium.com/@jeffmbita69).
