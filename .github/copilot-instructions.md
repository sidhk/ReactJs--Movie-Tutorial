## Purpose

Provide concise, repository-specific guidance to help AI coding agents be immediately productive in this React + Vite app.

## Big picture

- This is a small single-page React application built with Vite. Source lives in `src/`. Static assets are in `public/`. The production build outputs to `dist/`.
- No backend or external APIs are present in the repo — data flow is entirely client-side in React components.

## Key files and where to look

- `package.json` — primary scripts and deps (dev: `vite`, build: `vite build`, preview: `vite preview`, lint: `eslint .`).
- `vite.config.js` — Vite configuration (simple React project settings).
- `index.html` — app HTML shell.
- `src/main.jsx` — application entry, React root mounting point.
- `src/App.jsx` — top-level app component (imports `./components/MovieCard`). Use it as the canonical example of component composition.
- `src/components/MovieCard.jsx` — example presentational component. Follow its export/import style.
- `eslint.config.js` — linting rules in use.

## Typical developer workflows (concrete commands)

- Start dev server with HMR:

  npm run dev

- Build for production:

  npm run build

- Preview production build locally (serves `dist/`):

  npm run preview

- Run linter across the repo:

  npm run lint

These commands are defined in `package.json` and are the recommended flows.

## Project-specific conventions and patterns

- File extensions: JSX source files use `.jsx` (e.g., `App.jsx`, `MovieCard.jsx`). If you add components, use `.jsx` unless converting to TypeScript.
- Component exports: components in `src/components/` use default exports and are imported without file extensions (e.g., `import MovieCard from './components/MovieCard'`). Keep imports relative to `src/` when editing files inside `src/`.
- Small, self-contained presentational components: follow the `MovieCard` pattern — simple props, default export, minimal internal state.
- Keep routing, state management, or external integrations out of top-level `App.jsx` unless you add a clear directory (e.g., `src/state/` or `src/routes/`). Currently there is no global store.

## Integration points and external dependencies

- Only runtime dependencies: `react`, `react-dom`. Dev tooling includes `vite` and ESLint plugins (see `devDependencies` in `package.json`).
- Build and serve flows rely on Vite. If making changes that affect bundling (assets, imports, new plugins), update `vite.config.js` and test with `npm run dev` and `npm run build`.

## Examples and concrete guidance (copy/paste-ready)

- To add a new component:

  1. Create `src/components/MyComponent.jsx` with a default export:

     export default function MyComponent(props) { return <div>{props.children}</div> }

  2. Import from `src/App.jsx` or another component using:

     import MyComponent from './components/MyComponent'

- If a component doesn't render: check that it is exported as `default` (or imported with named import if using named exports), and verify the import path (relative to the importing file).

## What NOT to change without extra care

- Do not change `index.html` or Vite dev server config unless you test both `npm run dev` and `npm run build` — small changes can break HMR or the production bundling.
- Avoid introducing new top-level tooling (webpack, rollup) without discussing migration; this project expects Vite.

## Where to look for more context

- `README.md` at repo root for general template notes.
- `eslint.config.js` for lint rules and code style to follow.

## If you need further edits

- Ask the repo owner whether they want TypeScript, routing, or state management before adding related packages or folders. When proposing changes, include exact commands to run locally for verification (dev/build/lint).

---
If any section is unclear or you want more examples (tests, CI, or PR checklist), tell me which area to expand.
