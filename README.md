# Beehive MVP v0.1

A local UX prototype for Kearney Expert Finder, built with Next.js 15, TypeScript, Tailwind CSS, and shadcn-style UI components. The interface is designed for a future Microsoft Teams tab.

## Run locally

Requires Node.js. From this directory run:

```sh
npm install
npm run dev
```

Open http://localhost:3000. Run `npm run build` for a production build, `npm run lint` for linting, and `npm test` for interaction and allocation checks.

## Structure

- `src/app`: App Router pages for Chat, Experience, About, and earlier prototype views.
- `src/components/layout`: the shared Expert Finder tab header.
- `src/components/experience`: interactive Kearney-reported and self-reported experience views.
- `src/lib/experience.ts`: sample experience data and allocation helpers.
- `src/components/ui`: reusable shadcn-style primitives.
- `src/data`: fictional sample data for earlier discovery views.
- `tests/experience.test.mjs`: allocation logic checks (requires a Node.js version with TypeScript type stripping).

## Prototype behavior

The Chat view contains three review concepts: project URL collection, an expert response card, and an expertise profile card. The expertise alternatives use fictional data and are not approved card specifications. About content is provisional. Chat responses, source evidence, and document extraction are simulated. The application has no backend, authentication, AI, Microsoft Teams integration, or project ingestion. Experience changes are saved only in the current browser's local storage. Allocation and rebalancing behavior is an illustrative prototype rule, not an approved business rule.

## GitHub Pages

The `Deploy to GitHub Pages` workflow builds a static export and publishes it at `https://hamedmoustafa.github.io/Beehive/` when changes are pushed to `main`. The repository's Pages source must be set to **GitHub Actions**. To test the same export locally, set `NEXT_PUBLIC_BASE_PATH=/Beehive` before running `npm run build`; the output is written to `out/`.
