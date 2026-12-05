# Code On!

A nine-part coding roadmap, built as a small React app. Pick a part, build something
small, and keep going.

**Live app:** https://proxima101n.github.io/code-on/ _(placeholder - update after the first
Pages deploy)_

## Stack

Vite + React + TypeScript (strict), Tailwind CSS v4, shadcn/ui, Zustand, React Router
(`HashRouter`), motion, lucide-react, zod, Vitest, ESLint, Prettier.

## Getting started

```bash
npm install
npm run dev
```

The dev server runs under the configured base path (default `/code-on/`), for example
`http://localhost:5173/code-on/`.

## Scripts

| Script                 | What it does                               |
| ---------------------- | ------------------------------------------ |
| `npm run dev`          | Start the Vite dev server                  |
| `npm run build`        | Type-check (`tsc -b`) and build to `dist/` |
| `npm run preview`      | Preview the production build               |
| `npm run lint`         | Lint with ESLint                           |
| `npm run lint:fix`     | Lint and auto-fix                          |
| `npm run format`       | Format with Prettier                       |
| `npm run format:check` | Check formatting without writing           |
| `npm run test`         | Run the Vitest suite once                  |
| `npm run test:watch`   | Run Vitest in watch mode                   |

## Base path

The Vite `base` is configurable through the `VITE_BASE` environment variable and defaults
to `/code-on/` (the repository name):

```bash
VITE_BASE=/my-repo/ npm run build
```

Routing uses `HashRouter`, so direct links and refreshes work on GitHub Pages without a
404 fallback.

## Deployment

Pushing to `main` triggers `.github/workflows/deploy.yml`, which installs, lints, tests,
builds, and deploys `dist/` with `actions/deploy-pages`.

One-time setup: in the repository settings, set **Pages → Build and deployment → Source**
to **GitHub Actions**.

## Project structure

```text
src/
├── components/   # UI primitives, layout, part card
├── config/       # Site metadata
├── data/         # The nine roadmap parts
├── lib/          # Shared helpers
├── pages/        # Route components
├── store/        # Zustand progress store
├── App.tsx       # Router + layout
└── main.tsx      # Entry point
```

See [AGENTS.md](AGENTS.md) for the full folder map and code style.
