# Reha Demircan — Software Engineer Portfolio

[![CI](https://github.com/rdmrcn/reha-demircan-portfolio/actions/workflows/ci.yml/badge.svg)](https://github.com/rdmrcn/reha-demircan-portfolio/actions/workflows/ci.yml)
[![Live](https://img.shields.io/badge/Live-Vercel-141413?logo=vercel)](https://reha-demircan-portfolio.vercel.app/)
[![License: MIT](https://img.shields.io/badge/License-MIT-B83B1A.svg)](./LICENSE)

Personal engineering portfolio for **Reha Demircan** — Software Engineer focused on frontend, full-stack web, and mobile applications.

![Portfolio Social Preview](./public/og-card.png)

- **Live site:** https://reha-demircan-portfolio.vercel.app/
- **Stack:** Vite 8 · React 19 · TypeScript · Tailwind CSS 4 · Vitest · Testing Library · Oxlint · Vercel Serverless Functions

## Architecture & Highlights

- **Light & Night editorial design system:** Warm stone (`#F6F4EF`) and warm obsidian (`#0E0E0D`) themes persisted in `localStorage` with a no-flash bootstrap script, hairline typography (`Newsreader`, `Plus Jakarta Sans`, `IBM Plex Mono`), and complete **EN / TR** bilingual localization.
- **Dedicated project pages (`/projects` & `/projects/:slug`):** Full-page showcase index and individual case-study pages for every project—with interactive screen galleries, Fathom's monorepo architecture diagram, problem/solution breakdowns, engineering trade-offs, verification notes, and previous/next project navigation.
- **Bilingual Engineering Blog (`/blog` & `/blog/:slug`):** Category-filtered technical articles with copyable code snippets covering ASP.NET MVC 5 & REST API architecture, REST API design rules, zero-trust e-commerce pricing, and least-privilege SQL Server reporting views.
- **Flagship live systems:**
  - **FORGE Supplements** ([live](https://forge-supplement-store.vercel.app) · [repo](https://github.com/rdmrcn/ForgeSuplements_WebPublic))
  - **Bosfor Hotels** ([live](https://bosfor-hotel-tr.vercel.app) · [repo](https://github.com/rdmrcn/HotelManagment-WebAPI))
- **Structured SEO & social metadata:** `ProfilePage` + `Person` JSON-LD schema, canonical URL, and a custom `1200×630` Open Graph card.
- **Direct contact delivery:** Built-in `/api/contact` serverless handler (Resend-ready) with honeypot protection, plus zero-friction `Compose in Gmail`, `mailto:`, and clipboard copy fallbacks.

## Local Development

```bash
npm ci
npm run dev
```

## Verification & CI

Every push and pull request runs linting, automated component + routing + asset integrity tests, strict TypeScript checking, and a production build via [`.github/workflows/ci.yml`](./.github/workflows/ci.yml):

```bash
npm run lint
npm test
npm run build
```

## Deployment & Optional Contact Form Delivery

Configured for [Vercel](https://vercel.com) via `vercel.json` (`npm run build` → `dist`, preserving `/api/*` routes and SPA deep links for `/projects/*` and `/blog/*`).

To enable direct email delivery through `api/contact.ts`, add the following environment variable in Vercel:

- `RESEND_API_KEY` — API key from [Resend](https://resend.com)
- `CONTACT_TO_EMAIL` *(optional)* — defaults to `rdemircan2006@gmail.com`
- `CONTACT_FROM_EMAIL` *(optional)* — verified sender address

Alternatively, set `VITE_CONTACT_ENDPOINT` (e.g. a Formspree endpoint) at build time. When neither is set, the contact form cleanly falls back to `mailto:`, Gmail compose, and clipboard copy.

## License

[MIT](./LICENSE)
