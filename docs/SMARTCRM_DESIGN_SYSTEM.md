# SmartCRM Design System — status

The existing tokens (HSL CSS variables in `client/src/index.css`, mapped in `tailwind.config.ts`; documented in `/DESIGN.md` and `client/src/design-system.md`) are **preserved unchanged**: brand blue `--primary 221 83% 53%`, light/dark themes, 0.5 rem radius.

## Added in this change
- **Motion tokens** — CSS `--motion-*` variables (`index.css`) and the matching TypeScript module `client/src/lib/motion.ts` (durations, easings, `pageVariants`, `staggerContainer`, `cardEnter`). See `SMARTCRM_ANIMATION_SYSTEM.md`.
- **`PageTransition`** (`components/PageTransition.tsx`) — shared route-level fade.
- **`JourneyStory`** (`components/landing/JourneyStory.tsx`) — landing storytelling section (step cards, progress rail).
- Landing scroll mode: `html.landing-window-scroll` utility (route-scoped).

## Not done
The brief asks for a unified component set (page/section headers, metric cards, data tables, drawers, empty states, skeletons, breadcrumbs, …) and applying it to every module. That was **not** done: no new type-scale/spacing/shadow tokens were introduced and no module outside the landing page was restyled. `GlassCard`, `PageLayout`, `ModernButton` and the `components/ui/*` set remain the shared building blocks. Next step recommended: audit the ~20 pages `UI_DESIGN_CONSISTENCY_AUDIT_REPORT.md` lists as non-compliant, then extend `components/ui` rather than adding a parallel library.
