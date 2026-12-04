# LOGICYN Digital Solutions

The website for **LOGICYN Digital Solutions**, a web development service that builds custom
websites and digital solutions for small and medium businesses.

*Digital Solutions. Moving Business Forward.*

## What it does

- In English and Spanish (`/es`), with a language switch on every page.
- Presents the services, each on its own page.
- Shows real work, with concept projects clearly labeled.
- Turns visitors into project inquiries through a checked, spam-protected form that
  emails the business inbox.

The full plan, decisions and milestones are in [`docs/technical-plan.md`](docs/technical-plan.md); what is left before launch is in [`docs/launch-checklist.md`](docs/launch-checklist.md).

## Built with

Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4, Zod, Lucide icons.
Tested with Vitest and Playwright (desktop and phone) on GitHub Actions. Hosted on Vercel.

## Run it locally

Needs Node.js 22.

```bash
npm install
npm run dev          # http://localhost:3000
```

| Command | What it does |
|---|---|
| `npm run lint` | Code style checks |
| `npm run typecheck` | TypeScript checks |
| `npm test` | Unit tests |
| `npm run build && npm run test:e2e` | Browser tests against a production build |

## Project layout

```
src/app/[lang]/  pages and layouts (one set, served in both languages)
src/components/  reusable pieces (layout, sections, forms)
src/content/     services, projects and company details (both languages)
src/i18n/        English and Spanish text, translated addresses
src/lib/         site settings, validation, email
e2e/             browser tests
docs/            technical plan
brand/           original logo files
```
