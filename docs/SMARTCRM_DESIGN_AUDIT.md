# SmartCRM Design Audit

Scope of this audit: repository inspection + public/demo routes rendered in headless Chromium (desktop 1440×900, tablet 768×1024, mobile 390×844). **Authenticated routes were not rendered** — they need a real Supabase session, which this environment does not have (see "Not audited"). Findings for those routes come from code inspection only.

## Stack (verified from the repo)
- Monorepo, **pnpm** (`workspace:` deps; `pnpm-lock.yaml` is current, `package-lock.json` is stale and unusable with `npm ci`).
- Vite 7 + React 18.3, Tailwind CSS 4, TypeScript 5.9, **react-router-dom 7** in `client/src/App.tsx` (`wouter` is also a dependency).
- Radix UI + shadcn-style `components/ui`, `cmdk`, `vaul`, `@hello-pangea/dnd` (pipeline/Kanban) alongside `react-beautiful-dnd`.
- Deploy: Netlify (`netlify.toml`): `npm run build` → `server/public`, Express API as a Netlify function, SPA fallback.
- Existing motion: `framer-motion@11.18` (9 files, all `components/aiTools/*`), `embla-carousel-react@8.6` (1 file), CSS transitions, a hand-rolled `ScrollAnimationWrapper`.
- Existing design docs: `DESIGN.md`, `client/src/design-system.md`, `UI_DESIGN_CONSISTENCY_AUDIT_REPORT.md` (claims ~19 of 60+ pages follow the GlassCard/PageLayout pattern).

## Baseline (before any change)
| Check | Result |
|---|---|
| `vite build` | passes, 13.6 s; main chunk `index-*.js` 2,750 kB (704.7 kB gzip) |
| `tsc --noEmit` | 4 pre-existing errors, all config files (`vite.config.ts`, `vitest.config.ts`, `tailwind.config.ts`: CJS/ESM resolution). No source errors. |
| `vitest run` | does not finish: killed by a 300 s timeout in two runs; 7 test files fail (`contacts.test.tsx`, `DealIntelligenceDashboard`, `AISalesForecast`, `RecentActivity`, `EventBus`, `MetricsCards`, `KPICards`). Identical before and after my changes. |
| Console errors on 11 public routes × 3 viewports | 0 |
| Horizontal overflow on those routes | none |

## Findings
Severity: **H** user-visible defect, **M** consistency/perf, **L** polish.

| # | Sev | Finding | Status |
|---|---|---|---|
| 1 | H | `<body>` is the scroll container (`body{height:100vh;overflow-y:auto}`), so `window.scrollY` is always 0. Consequences on the landing page: `LandingHeader` never switches to its solid style (transparent nav over content, poor contrast), `ParallaxHero` never parallaxes, and `window`-based scroll libraries cannot work. | **Fixed for the landing route** (`html.landing-window-scroll`). Not changed for the CRM shell. |
| 2 | H | `ParallaxHero` ships a debug overlay in production ("ScrollY: 0 \| Items: 7"). | **Fixed** (removed). |
| 3 | H | `ScrollAnimationWrapper` hides content at `opacity:0` until an IntersectionObserver fires; no reduced-motion handling in JS. | **Fixed** (visible immediately for reduced-motion / no-IO). |
| 4 | M | `ParallaxHero` calls `setState` on every scroll event (re-render per scroll). | Partly: now skips under reduced motion; per-scroll state remains. |
| 5 | M | Landing page contains "Impact" stat counters, client logos (TechCorp, Innovate Inc, …) and `TestimonialCard`s. If these are placeholder content they conflict with the no-fabricated-data rule. | **Not changed** — removing content needs owner authorization. Needs confirmation. |
| 6 | M | Duplicate route paths in `App.tsx`: `/voice-profiles` ×3, `/text-messages` ×2, `/phone-system` ×2 (first match wins; later ones are dead). | Not changed; reported. |
| 7 | M | Welcome-video modal auto-opens 2 s after first visit to `/` and covers the hero on desktop. | By design (recent feature); not changed. |
| 8 | M | Floating "0 Active" remote-apps widget overlaps page content on mobile and tablet. | Not changed. |
| 9 | M | Main bundle is 2.75 MB (705 kB gzip) because many pages are eagerly imported (`Dashboard`, `SystemOverview`, `AutomationConfig`, `LandingPage` and every landing component). | Not changed; biggest perf opportunity. |
| 10 | M | Two DnD libraries and two router libs present. | Not changed. |
| 11 | L | `Navbar.tsx` is 1,530 lines; `Navbar.tsx.bak` is committed. | Not changed. |
| 12 | L | `GlassCard` is the only shared card; it lacks keyboard semantics when `onClick` is set (a `div`). | Not changed. |
| 13 | L | `.content-stable` sets `overflow-y:auto` on landing sections (nested scroll contexts; breaks `position:sticky` descendants). | Neutralised on the landing route (`overflow:clip`). |

Global good: reduced-motion CSS rule, a skip link and focus-visible outline already exist in `index.css`/`App.tsx`.

## Not audited (and why)
Authenticated modules — dashboard, contacts, companies, pipeline, deals, tasks, calendar, communications, marketing, AI tools, workflows, reports, settings, mobile nav, modals/drawers, tables/forms — were **not** visually audited or changed. The environment has no Supabase credentials, and the dev-bypass endpoint needs the API + database. Treat the redesign of those modules as **not started**.

Route inventory: see `SMARTCRM_ROUTE_AUDIT.md`. Screenshots: `docs/screenshots/before` and `docs/screenshots/after`.
