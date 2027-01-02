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


## Gap-closing pass: viewports, keyboard, reduced motion, interaction latency
All runs use the local dev login, empty-state data, the built app, Chromium only. Automated checks; they do not replace manual testing.

**Required viewports (320, 375, 390, 768, 1024, 1280, 1440, 1920 px)**
- **axe WCAG 2.x A/AA, 58 authenticated routes, toggle off:** 58/58 clean at 320, 375, 390, 768, 1024, 1280, 1440 and 1920 px. With the dark toggle on: 58/58 clean at 1440 and 390 px (not run at the other widths).
- **axe, 18 public routes:** 18/18 clean at 320, 390, 1024, 1280, 1440 and 1920 px (768 and 375 were clean in the earlier pass, before this commit's layout edits).
- **Horizontal overflow (an element wider than the viewport, not inside a scroll container):**
  - Authenticated, 58 routes x 6 widths (320, 375, 768, 1024, 1280, 1920): three real issues at 320/375, now fixed: `/ai-integration` (stat badges), `/bulk-import` (step connectors), and a `/feature-management` row that overflowed once and did not reproduce.
  - Public, 18 routes x 6 widths: `/demo/contacts` and `/demo/pipeline` overflowed at 320/375 (action buttons, filter row, contact card details, the "Watch the 20-second demo" card); fixed. Five routes (`/`, `/features/tasks`, `/pricing`, `/forgot-password`, `/reset-password`) report a decorative glow element extending 9 to 10 px past the edge, but the page itself never scrolls sideways (document width equals viewport width), so that is not counted as overflow.
  - Final sweep after the fixes: 0 unclipped overflows on the authenticated routes at all six widths; 0 real overflows on the demo routes at 320, 375, 768 and 1024 px.
- **Desktop unchanged:** the edited demo pages and feature pages are pixel-identical (0.0%) at 1440 px before and after.

**Keyboard**
- Tabbed 165+ stops on 10 routes (dashboard, tasks, communication, invoicing, api-keys, appointments, white-label, bulk-import, ai-tools, analytics) and checked each focused element for a visible outline or ring and an accessible name: every stop had both, except (a) the Appointments calendar buttons and (b) the AI Tools search box (an input with `outline-none` and a ring colour but no ring width). Both fixed: focus outline for the calendar buttons, and 6 inputs in 3 files that had the same outline-none-without-ring-width pattern now show a 2 px ring. Focus that lands inside the two embedded iframes (white-label suite, product research) shows no indicator from the host page; that is the embedded app's own behaviour and was not changed.
- A "Skip to main content" link already exists in `App.tsx` and targets `#main-content`.
- Not tested: a screen reader, focus trapping and restoration in dialogs, Escape handling everywhere, and the public pages by keyboard.

**Reduced motion**: with `prefers-reduced-motion: reduce`, 0 of 58 authenticated routes had any running CSS animation (with no preference set, 56 routes have infinite `pulse`/`spin` animations, so the preference is honoured). JavaScript-driven animation (GSAP, Lenis) was covered earlier on the public pages only.

**Interaction latency (lab approximation of INP, Event Timing API, Chromium, not a field measurement)**
| Interaction | Native CPU | 4x CPU throttle |
|---|---|---|
| Landing: Features menu open/close, anchor links (26 interactions) | not run | worst 88 ms |
| App: nav dropdown open/close (15 interactions) | worst 120 ms | worst 176 ms |
| App: **dark/light toggle** (12 interactions) | **worst 256 ms** | **worst 1248 ms** |
| App: Tasks tab switching | not captured | not captured |
The theme toggle is the one interaction over the 200 ms target. A bare class toggle on `<html>` costs about 55 to 80 ms of style and layout on this 3,000-element page, so the rest is the app-wide React re-render from `ThemeContext`. Not fixed: reducing it means restructuring how the theme reaches the tree, which is a larger change than this pass; the toggle is used rarely.


## Modal accessibility and dark-mode completion (second gap-closing pass)
Method as before: local dev login, empty-state data, built app, Chromium only, automated checks plus my own screenshot review. axe rule set for every scan in this section: `wcag2a, wcag2aa, wcag21a, wcag21aa, wcag22aa`.

**Correction to earlier results.** The route scans in the sections above used `wcag2a, wcag2aa, wcag21aa, wcag22aa` and left out `wcag21a`, so the WCAG 2.1 level-A rules were never run. That is how the notification button (accessible name "Notifications", visible text is the unread count; fails 2.5.3 Label in Name) stayed hidden behind "58/58 clean". Fixed, and the scans were re-run with the full set: **58/58 authenticated routes clean in light at 1440 px, and with the dark toggle on at 320, 390, 768 and 1440 px.** Not re-run with the full rule set: the 18 public routes, light mode at the other widths, and dark at 375, 1024, 1280 and 1920 px. The earlier clean results for those used the narrower set and should be read that way.

**Modals and dialogs (new).**
- Found: the AI tool modal's Escape handler sat on a non-focusable backdrop `<div>`, so it never fired; the tool modals and 10 other overlays had no `role="dialog"`, no accessible name and no focus handling.
- Added `hooks/useModalA11y.ts` (Escape closes the top-most dialog only, Tab and Shift+Tab loop inside, focus moves in on open and returns to the opener on close) and `components/ui/DialogPanel.tsx` (wrapper for inline modals). Applied to: the AI tool modal, the AI Tools demo modal, Clear Demo Data, Professional Contact, Pipeline, Email Composer, GTM create-A/B-test, Assistant detail, Tasks search, Tasks templates and Appointment detail. The Contacts modal already closed on Escape, so it only gained `role="dialog"` and a name.
- Tested in the browser: the AI tool modal (all 38 tools open, Escape path checked on the first), the GTM create-A/B-test dialog, and the Tasks search and templates modals (opened with `?action=search|templates`): role and name present, focus moves inside, 40 Tab presses never leave the dialog, Escape closes it, and focus returns to the opener (where there is one).
- **Not opened in a browser** (no reachable trigger with empty data): the AI Tools demo modal, Assistant detail, Appointment detail, Clear Demo Data, Pipeline, Email Composer and Professional Contact. They use the same hook and are covered only by the unit tests below.
- Unit tests (`hooks/__tests__/useModalA11y.test.tsx`, 5 tests): role and focus on open, Escape plus focus return, Tab loop in both directions, only the top-most of two dialogs closes, typing does not steal focus back. A visibility check I first wrote with `offsetParent` would have dropped `position: fixed` controls from the Tab loop; it now uses `getClientRects`.

**Scanning with modals open (new, never done before).** All 38 AI tool modals plus the Tasks search and templates modals, in light and dark (80 scans). First run: 6 to 16 tools per rule failed `select-name`, `button-name`, `label` and `color-contrast`. Fixed: 13 unlabelled `<select>` fields, 12 icon-only buttons (chat send, copy, remove, settings), file-drop inputs, colour pickers, the notification label, two close buttons, chat timestamps and helper text contrast, a form button that looked inactive but stayed clickable (`aria-disabled`). **Final: 80/80 scans clean.** These scans cover the empty/initial state of each tool only, not generated results, error states or the other modals listed above.

**Dark mode beyond what axe can see.** Screenshots of the tool modals showed a white header and footer with a near-invisible title (axe cannot measure gradient backgrounds, so it had reported nothing). Fixed the modal shell, and added dark variants for 49 light gradients, 27 tinted backgrounds, 31 borders, 103 `text-*-600/700` and 93 `text-*-800/900` classes, 19 hover backgrounds and 17 disabled-input backgrounds (scripted on static class strings in `components/` and `pages/`, excluding the landing, demo and auth pages). **I introduced a regression partway through**: giving headings a light dark-mode colour while their tinted boxes still had no dark background put light text on a light box. The modal scan caught it before commit and the box backgrounds were fixed in the same pass. Reviewed by eye: 8 dark tool modals and 4 pages now look consistently dark.
- **Light mode unchanged:** 17 routes compared pixel by pixel before and after this pass: 0.0% difference (dark-only classes; the chat timestamp and helper-text colour tweaks are inside tool modals, which this comparison does not open).
- Keyboard pass on the public pages (first 170 tab stops each): `/`, `/features`, three feature pages, `/demo/contacts`, `/upgrade`, `/signin`, `/signup`. 0 stops without a focus indicator and 0 unnamed buttons or links. (`/pricing` and `/forgot-password` redirect to `/`, so they repeat the landing page.)
- Tests: the 22 test files covering touched components pass (67 tests, including the 5 new ones). `tsc`: the same 4 baseline errors.

**Still open.** The dark/light toggle takes 256 ms in the lab (200 ms target); screen readers, other browsers and real data were not tested; the remaining modals listed above were not opened in a browser; strings built from template literals with `${}` expressions were not touched by the scripted dark passes.
