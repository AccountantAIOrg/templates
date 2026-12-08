# Krutai Portfolio Template

This is a Next.js portfolio template for Krutai projects. Use this README together with `AI_RULES.md` as the project guide for setup, conventions, and existing app wiring.

## Current status

- A single-page portfolio built from section components in `src/components` (hero, about, expertise, projects, journal, footer).
- Portfolio content lives in `src/lib/portfolio.ts`.
- There is no sign-in, database, or API layer yet. `AI_RULES.md` describes how to add them if a feature needs them.

## Getting started

Install dependencies:

```bash
bun install
```

Run the development server:

```bash
bun run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Scripts

```bash
bun run dev
bun run build
bun run start
```

## AI rules

`AI_RULES.md` holds the conventions for building features and handling third-party API keys. There is no required list of packages; use standard libraries and SDKs, and read API keys from server-side environment variables that the project owner sets on the Secrets page.

## Project structure

```text
src/app                 App Router pages and layouts
src/components          Portfolio sections
src/components/ui       Reusable UI primitives
src/hooks               Client hooks
src/lib                 Content and shared helpers
```

## Learn more

- [Next.js Documentation](https://nextjs.org/docs)
- [AI_RULES.md](./AI_RULES.md)
