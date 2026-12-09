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
| Hero: "Watch the 70-second trailer" button | opens the existing video dialog; Escape closes it (Chromium) |
| Hero parallax | verified moving (translateY 90 px at scrollY 300, speed 0.3), 0 console errors |
| axe-core 4.x, WCAG 2.0/2.1/2.2 A+AA tags, `/`, `/features`, `/features/contacts` | before: `/` 5 rule failures (button-name ×9, link-name ×5, select-name, scrollable-region-focusable, meta-viewport), `/features` 3 (color-contrast ×5, link-name ×5, meta-viewport), `/features/contacts` 2 (link-name ×5, meta-viewport) → **after: 0 violations on all three**. Automated only; it does not cover keyboard-flow or screen-reader review, and axe skips rules it can't evaluate ("incomplete" not reviewed). |
| Visual regression diffing (pixel compare) | **not performed** — screenshots are for manual review |
| Manual keyboard / screen-reader pass, Lighthouse | **not run** |
| Light/dark theme switching | not tested |
| Authenticated flows (login, contacts, pipeline, settings…) | **not tested** — no credentials |

Observed but unchanged: welcome-video modal covers the desktop hero on first visit; the floating "0 Active" widget overlaps content on small screens.

## Sub-page pass
- 32 public routes x desktop + mobile, scripted Chromium: 0 console errors, no horizontal overflow. Captures in `docs/screenshots/sub-after/` (post-fix only; no original-`main` before-set for these routes).
- axe-core (desktop): clean on 31 of 32 routes; `/demo-dashboard` has 2 remaining contrast nodes. This is an automated scan, not a manual keyboard/screen-reader review.
- `/features` 3D hero: `docs/screenshots/after/features-3d-desktop.jpg`. Text stays readable over the network visual; the 3D layer is `aria-hidden` and non-interactive.
