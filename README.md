# João Galveias — Portfolio

A personal site built on the **"Product OS"** concept: your career framed as a shipped
product — a real ⌘K command palette, a git-style changelog of career milestones, and a
live "system status" dashboard of core skills. Built with Angular (standalone
components) + Tailwind CSS + GSAP.

## Run it locally

```bash
npm install --legacy-peer-deps   # Node 23 triggers npm's arborist bug on plain install
npm start                         # http://localhost:4200
```

> Node 23 is not officially supported by this Angular version (engine warnings on
> install are expected and harmless). If you hit install issues, `nvm use 22` or `24`
> first, or keep using `--legacy-peer-deps`.

## Where everything lives

All real content — name, bio, skills, changelog entries, case studies, and contact
links — is in **one file**:

```
src/app/data/portfolio-data.ts
```

Edit that file and the whole site updates. No other file needs touching for content
changes.

## Before you publish — fill these in

Search the codebase for `[ADD` to find every placeholder:

- **Dates** for each changelog entry (`CHANGELOG` array) — currently ordered
  CAVida → BPI → SIBS → PM pivot; re-order if that's not chronological.
- **Metrics/outcomes** for each case study (`CASE_STUDIES` array) — real numbers
  (users, uptime, revenue, time saved) make the "outcome" column land far harder
  than an unsupported claim.
- **Problem details** for each case study — one or two sentences of real context.
- **Links**: LinkedIn, GitHub, résumé URL in the `LINKS` array (email is
  pre-filled from your account).
- **Location** in `PROFILE`, if you want it shown.

## Structure

```
src/app/
  data/portfolio-data.ts        ← all content
  services/command-palette.ts   ← ⌘K open/close state
  shared/reveal.directive.ts    ← scroll-reveal-on-view utility
  components/
    nav/                        ← sticky header, status dot, ⌘K trigger
    hero/                       ← name, tagline, terminal mock card
    status-dashboard/           ← animated skill bars ("core-systems.status")
    changelog/                  ← git-log-style career timeline
    case-studies/                ← expandable problem/approach/outcome cards
    contact/                    ← copy-email + links + footer
    command-palette/            ← ⌘K overlay, fuzzy filter, arrow-key nav
```

## Deploying

Any static host works — it's a plain Angular build:

```bash
npm run build
# outputs to dist/joao-galveias-portfolio/browser
```

Drag that folder onto [Vercel](https://vercel.com/new), [Netlify](https://app.netlify.com/drop),
or GitHub Pages, or point their CLI at it. No server/API needed.
