<!-- .github/copilot-instructions.md: guidance for AI coding agents -->
# Copilot instructions — PersonalPortfolio

Purpose
- Short, actionable guidance for AI agents editing this Vite + React + TypeScript portfolio.

Big picture
- This is a single-page Vite + React + TypeScript app using Tailwind for styling.
- `src/App.tsx` composes the site by rendering section components from `src/components/`.
- There are paired component variants for light/dark themes: e.g. `Hero.tsx` (light) and `Hero2.tsx` (dark).

Developer workflows (key commands)
- Run locally: `npm run dev` (uses Vite). The server is configured with `host: true` in `vite.config.ts`.
- Build: `npm run build`.
- Preview production build: `npm run preview`.
- Lint: `npm run lint`.
- Typecheck: `npm run typecheck` (uses `tsconfig.app.json`).

Project-specific conventions and patterns
- Theme variants: for each section there are two files in `src/components/` — the primary (e.g. `About.tsx`) and a dark variant suffixed with `2` (e.g. `About2.tsx`). When adding a new section, create both variants and add them to `src/App.tsx` in the same order and grouping.
- Section navigation: the dark layout (`Hero2.tsx`) uses programmatic scrolling via element ids. Section ids used by the nav include `about`, `education`, `skills`, `projects`, `contact`. Keep ids stable if you modify sections.
- Styling: Tailwind is the single source of truth. Styles live inline in className strings and are configured via `tailwind.config.js` and `src/index.css` (which imports Tailwind base/components/utilities).
- Icons: `lucide-react` is used everywhere for SVG icons. Note `vite.config.ts` excludes `lucide-react` from `optimizeDeps` — be cautious when adding SSR or non-standard bundling.
- Images: components link to external image URLs (no local static assets). If adding assets, prefer putting them in `public/` or reference CDN URLs.

Integration points & external deps
- Supabase is present in `package.json` but not yet used in source files — check for intended authentication or storage usage before adding DB features.
- No server/API code in this repo; it's a purely client-side static app.

Examples / quick references
- Main composition: `src/App.tsx` imports and renders component pairs; follow its structure when adding or reordering sections.
- Nav + scrolling example: `src/components/Hero2.tsx` shows how the mobile menu toggles and calls `document.getElementById(...).scrollIntoView()`.
- Dev config: see `vite.config.ts` for `server.host` and `optimizeDeps.exclude` details.

What to avoid / watchouts
- Don't remove the `2` variants or rename ids without updating the nav array in `Hero2.tsx` — this breaks scrolling.
- Avoid introducing global CSS overrides; Tailwind utility-first classes are the established pattern.
- If adding new dependencies, update `optimizeDeps` only if you run into dev-time resolution issues.

If unclear
- Ask the maintainer which variant (light or dark) should be the canonical source when behavior divergence is possible.

End
-- Please ask for clarification if any section of the app is ambiguous.
