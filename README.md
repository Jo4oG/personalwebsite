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

Content is sourced from João's CV (`CV - João Galveias.pdf`) plus his own framing of
that work as a software engineer. Search the codebase for `[ADD` to find what's still
a placeholder:

- **Dates** for each changelog entry (`CHANGELOG` array) — order is BPI → SIBS →
  CAVida (most-recent-first, per the CV's listing order under Neyond); confirm
  that's actually chronological and add real dates.
- **Metrics/outcomes** for each case study (`CASE_STUDIES` array) — the CV has no
  numbers, so these are still open. Real numbers (users, volumes, team size,
  timeline) make the "outcome" column land far harder than an unsupported claim.
- **GitHub URL** in the `LINKS` array.

Already filled in from the CV: bio, education (FCUL, Computer Engineering,
2019–2022), LinkedIn, email, and the headshot/résumé assets below. The phone number
from the CV was deliberately left off the public site for privacy.

## Assets pulled from the CV

- `public/joao-galveias.jpg` — headshot, cropped from the CV photo, shown in the hero
- `public/joao-galveias-resume.pdf` — a copy of the CV itself, linked from the
  Résumé button/command — swap this file if you update your CV later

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
