# Visual QA

Method: Playwright (bundled Chromium) against `vite preview` of the production build, unauthenticated. Script output: `docs/screenshots/{before,after}/report.json`.

Viewports run: 1440×900, 768×1024, 390×844. **Not run:** 320, 375, 1024, 1280, 1920.

Routes captured (33 screenshots each for before/after): `/`, `/features`, `/features/contacts`, `/features/pipeline`, `/signin`, `/signup`, `/upgrade`, `/demo-dashboard`, `/demo/contacts`, `/demo/pipeline`, `/demo/analytics`. Extra after-only shots of the new section: `after/journey-desktop.jpg`, `after/journey-mobile.jpg`, `after/journey-reduced.jpg`.

| Check | Result |
|---|---|
| Console/page errors, 33 route×viewport loads | 0 before, 0 after |
| Horizontal overflow | none before, none after |
| Landing: header solid after scroll | **fixed** (was transparent); `rgb(255,255,255)` |
| Landing: debug overlay | removed |
| Journey section: desktop, mobile | renders; active states and rail respond to scroll |
| Journey section with `prefers-reduced-motion: reduce` | all 7 steps visible, no Lenis, no GSAP state |
| Visual regression diffing (pixel compare) | **not performed** — screenshots are for manual review |
| Keyboard navigation, screen reader, contrast tooling (axe/Lighthouse) | **not run**. Manually chosen colours (blue-700 on white/slate-50, gray-700 body) are intended to pass AA but were not measured. |
| Light/dark theme switching | not tested |
| Authenticated flows (login, contacts, pipeline, settings…) | **not tested** — no credentials |

Observed but unchanged: welcome-video modal covers the desktop hero on first visit; the floating "0 Active" widget overlaps content on small screens.
