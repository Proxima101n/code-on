# AGENTS.md

Guidance for AI agents (and humans) working in this repository.

## Project

**Code On!** is a nine-part coding roadmap presented as a small React app. Each part has its
own page, and progress is stored locally in the browser.

## Stack

- **Build:** Vite 8 + React 19 + TypeScript (strict)
- **Styling:** Tailwind CSS v4 (via `@tailwindcss/vite`) + shadcn/ui components
- **Routing:** React Router with `HashRouter` (GitHub Pages never 404s on refresh)
- **State:** Zustand (with `persist`)
- **Animation:** motion
- **Icons:** lucide-react
- **Validation:** zod
- **Testing:** Vitest
- **Linting / formatting:** ESLint + Prettier

Do not add a dependency without asking the project owner first.

## Folder structure

```text
.
├── .github/workflows/deploy.yml   # GitHub Pages deployment
├── reference/                    # Lesson reference material (HTML)
├── public/                       # Static assets served as-is
├── src/
│   ├── components/
│   │   ├── layout/               # Header, footer
│   │   ├── ui/                   # shadcn/ui primitives
│   │   └── part-card.tsx         # Roadmap card
│   ├── config/site.ts            # Site name, links, copy
│   ├── data/parts.ts             # The nine roadmap parts
│   ├── lib/utils.ts              # cn() helper
│   ├── pages/                    # Route-level components
│   ├── store/useProgressStore.ts # Zustand store (+ tests)
│   ├── App.tsx                   # Router + layout
│   ├── main.tsx                  # Entry point
│   └── index.css                 # Tailwind + shadcn theme tokens
├── AGENTS.md
├── components.json               # shadcn/ui configuration
├── eslint.config.js
├── vite.config.ts                # Base path, aliases, Vitest config
└── tsconfig*.json
```

## Code style

- TypeScript strict mode; no `any` unless there is no reasonable alternative.
- Functional React components, named exports, one component per file.
- Files use kebab-case (`part-card.tsx`); components use PascalCase.
- Import via the `@/` alias, not long relative paths.
- Tailwind utility classes for styling; shared primitives live in `src/components/ui`.
- Keep copy in `src/config/site.ts` or `src/data` when it is shared.
- Prettier: no semicolons, single quotes, trailing commas, 100-column lines.
- Prefer small, pure helpers that are easy to test.

## Commands

```bash
npm run dev          # Start the dev server
npm run build        # Type-check and build for production
npm run lint         # ESLint
npm run test         # Vitest (single run)
npm run format       # Prettier
```

The Vite `base` path defaults to `/code-on/`. Override it with `VITE_BASE`:

```bash
VITE_BASE=/my-repo/ npm run build
```

## Quality gate

**Run lint, test and build before finishing any task.**

```bash
npm run lint && npm run test && npm run build
```

## Roadmap

- [ ] Part 1 - Getting Started
- [ ] Part 2 - Variables & Types
- [ ] Part 3 - Control Flow
- [ ] Part 4 - Functions
- [ ] Part 5 - Collections
- [ ] Part 6 - Files & Errors
- [ ] Part 7 - Modules & Packages
- [ ] Part 8 - Objects & Classes
- [ ] Part 9 - Ship It
