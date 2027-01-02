# SmartCRM Route Audit

Extracted mechanically from `client/src/App.tsx` (113 `<Route>` entries). "Visual status" is only filled in for routes actually rendered in headless Chromium without credentials.

Rendered and screenshotted (desktop/tablet/mobile, before and after): `/`, `/features`, `/features/contacts`, `/features/pipeline`, `/signin`, `/signup`, `/upgrade`, `/demo-dashboard`, `/demo/contacts`, `/demo/pipeline`, `/demo/analytics`. All: 0 console errors, no horizontal overflow, before and after.

All other routes: **not rendered** (authentication required or not in the sample). Every route path is unchanged by this work.

Known issues: duplicate paths `/voice-profiles` (×3), `/text-messages` (×2), `/phone-system` (×2).

| Route | Access | Feature gate | Notes |
|---|---|---|---|
| `/` | Public | — |  |
| `/dashboard-embed` | Public | — |  |
| `/f/:formId` | Public | — |  |
| `/auth/login` | Public | — |  |
| `/auth/forgot-password` | Public | — |  |
| `/auth/reset-password` | Public | — |  |
| `/auth/recovery` | Public | — |  |
| `/auth/confirm` | Public | — |  |
| `/auth/callback` | Public | — |  |
| `/dev-bypass` | Public | — |  |
| `/signin` | Public | — |  |
| `/signup` | Public | — |  |
| `/voice-profiles` | Public | — |  |
| `/automations/:id` | Authenticated (ProtectedRoute) | lead_automation |  |
| `/upgrade` | Public | — |  |
| `/buy-credits` | Authenticated (ProtectedRoute) | buy_credits |  |
| `/demo-dashboard` | Public | — |  |
| `/demo-recorder` | Authenticated (ProtectedRoute) | — |  |
| `/demo/contacts` | Public | — |  |
| `/demo/pipeline` | Public | — |  |
| `/demo/communication` | Public | — |  |
| `/demo/calendar` | Public | — |  |
| `/demo/ai-goals` | Public | — |  |
| `/demo/ai-tools` | Public | — |  |
| `/demo/phone-system` | Public | — |  |
| `/demo/video-email` | Public | — |  |
| `/demo/invoicing` | Public | — |  |
| `/demo/content-library` | Public | — |  |
| `/demo/forms-surveys` | Public | — |  |
| `/demo/appointments` | Public | — |  |
| `/demo/analytics` | Public | — |  |
| `/system-overview` | Authenticated (ProtectedRoute) | FeatureKey.SYSTEM_MONITORING |  |
| `/dashboard` | Authenticated (ProtectedRoute) | FeatureKey.DASHBOARD |  |
| `/analytics` | Authenticated (ProtectedRoute) | FeatureKey.ANALYTICS |  |
| `/analytics/deals` | Authenticated (ProtectedRoute) | FeatureKey.DEAL_INTELLIGENCE_DASHBOARD |  |
| `/analytics/contacts` | Authenticated (ProtectedRoute) | FeatureKey.CONTACT_ANALYTICS_DASHBOARD |  |
| `/ai-integration` | Authenticated (ProtectedRoute) | — |  |
| `/white-label` | Authenticated (ProtectedRoute) | FeatureKey.WHITE_LABEL_CUSTOMIZATION |  |
| `/white-label-management` | Authenticated (ProtectedRoute) | FeatureKey.WHITE_LABEL_MANAGEMENT |  |
| `/package-builder` | Authenticated (ProtectedRoute) | FeatureKey.PACKAGE_BUILDER |  |
| `/revenue-sharing` | Authenticated (ProtectedRoute) | FeatureKey.REVENUE_SHARING |  |
| `/partner-dashboard` | Authenticated (ProtectedRoute) | FeatureKey.PARTNER_DASHBOARD |  |
| `/partner-onboarding` | Authenticated (ProtectedRoute) | FeatureKey.PARTNER_ONBOARDING |  |
| `/ai-goals` | Authenticated (ProtectedRoute) | FeatureKey.AI_GOALS |  |
| `/ai-tools` | Authenticated (ProtectedRoute) | FeatureKey.AI_TOOLS |  |
| `/gtm-prompt-hub` | Authenticated (ProtectedRoute) | FeatureKey.AI_TOOLS |  |
| `/assistants` | Authenticated (ProtectedRoute) | FeatureKey.AI_TOOLS |  |
| `/tasks` | Authenticated (ProtectedRoute) | FeatureKey.TASK_MANAGEMENT |  |
| `/calendar` | Public | — | redirect |
| `/appointments` | Authenticated (ProtectedRoute) | FeatureKey.APPOINTMENTS |  |
| `/appointments-dashboard` | Public | — | redirect |
| `/video-email` | Authenticated (ProtectedRoute) | FeatureKey.VIDEO_EMAIL |  |
| `/text-messages` | Authenticated (ProtectedRoute) | FeatureKey.TEXT_MESSAGES |  |
| `/phone-system` | Authenticated (ProtectedRoute) | FeatureKey.PHONE_SYSTEM |  |
| `/invoicing` | Authenticated (ProtectedRoute) | FeatureKey.INVOICING |  |
| `/lead-automation` | Authenticated (ProtectedRoute) | FeatureKey.LEAD_AUTOMATION |  |
| `/circle-prospecting` | Authenticated (ProtectedRoute) | FeatureKey.CIRCLE_PROSPECTING |  |
| `/forms` | Authenticated (ProtectedRoute) | FeatureKey.FORMS_SURVEYS |  |
| `/business-analysis` | Authenticated (ProtectedRoute) | FeatureKey.BUSINESS_ANALYZER |  |
| `/content-library` | Authenticated (ProtectedRoute) | FeatureKey.CONTENT_LIBRARY |  |
| `/voice-profiles` | Authenticated (ProtectedRoute) | FeatureKey.VOICE_PROFILES |  |
| `/communication` | Authenticated (ProtectedRoute) | FeatureKey.COMMUNICATION_HUB |  |
| `/analytics-remote` | Authenticated (ProtectedRoute) | — |  |
| `/appointments-basic` | Authenticated (ProtectedRoute) | FeatureKey.APPOINTMENTS |  |
| `/video-email-basic` | Authenticated (ProtectedRoute) | FeatureKey.VIDEO_EMAIL |  |
| `/text-messages` | Authenticated (ProtectedRoute) | FeatureKey.TEXT_MESSAGES |  |
| `/phone-system` | Authenticated (ProtectedRoute) | FeatureKey.PHONE_SYSTEM |  |
| `/voice-profiles` | Authenticated (ProtectedRoute) | FeatureKey.VOICE_PROFILES |  |
| `/communication-hub` | Authenticated (ProtectedRoute) | FeatureKey.COMMUNICATION_HUB |  |
| `/business-intel` | Authenticated (ProtectedRoute) | FeatureKey.BUSINESS_INTELLIGENCE |  |
| `/intel` | Authenticated (ProtectedRoute) | — |  |
| `/wl` | Authenticated (ProtectedRoute) | — |  |
| `/admin` | Authenticated (ProtectedRoute) | FeatureKey.ADMIN_PANEL |  |
| `(index)` | Public | — |  |
| `users` | Public | — |  |
| `analytics` | Public | — |  |
| `settings` | Public | — |  |
| `feature-management` | Public | — |  |
| `bulk-import` | Public | — |  |
| `/bulk-import` | Authenticated (ProtectedRoute) | FeatureKey.ADMIN_PANEL | redirect |
| `/feature-management` | Authenticated (ProtectedRoute) | FeatureKey.FEATURE_MANAGEMENT | redirect |
| `/settings/api-keys` | Authenticated (ProtectedRoute) | — |  |
| `/pipeline-intelligence` | Authenticated (ProtectedRoute) | FeatureKey.PIPELINE_INTELLIGENCE |  |
| `/deal-risk-monitor` | Authenticated (ProtectedRoute) | FeatureKey.DEAL_RISK_MONITOR |  |
| `/smart-conversion-insights` | Authenticated (ProtectedRoute) | FeatureKey.SMART_CONVERSION_INSIGHTS |  |
| `/pipeline-health-dashboard` | Authenticated (ProtectedRoute) | FeatureKey.PIPELINE_HEALTH_DASHBOARD |  |
| `/sales-cycle-analytics` | Authenticated (ProtectedRoute) | FeatureKey.SALES_CYCLE_ANALYTICS |  |
| `/win-rate-intelligence` | Authenticated (ProtectedRoute) | FeatureKey.WIN_RATE_INTELLIGENCE |  |
| `/ai-sales-forecast` | Authenticated (ProtectedRoute) | FeatureKey.AI_SALES_FORECAST |  |
| `/live-deal-analysis` | Authenticated (ProtectedRoute) | FeatureKey.LIVE_DEAL_ANALYSIS |  |
| `/competitor-insights` | Authenticated (ProtectedRoute) | FeatureKey.COMPETITOR_INSIGHTS |  |
| `/revenue-intelligence` | Authenticated (ProtectedRoute) | FeatureKey.REVENUE_INTELLIGENCE |  |
| `/contacts` | Authenticated (ProtectedRoute) | FeatureKey.CONTACTS |  |
| `/contacts/duplicates` | Authenticated (ProtectedRoute) | FeatureKey.CONTACTS |  |
| `/contacts/relationships` | Authenticated (ProtectedRoute) | FeatureKey.CONTACTS |  |
| `/pipeline` | Authenticated (ProtectedRoute) | FeatureKey.PIPELINE |  |
| `/features` | Public | — |  |
| `/features/ai-tools` | Public | — |  |
| `/features/contacts` | Public | — |  |
| `/features/communication` | Public | — |  |
| `/features/analytics` | Public | — |  |
| `/features/white-label` | Public | — |  |
| `/features/pipeline` | Public | — |  |
| `/features/ai-assistant` | Public | — |  |
| `/features/vision-analyzer` | Public | — |  |
| `/features/image-generator` | Public | — |  |
| `/features/function-assistant` | Public | — |  |
| `/features/speech-to-text` | Public | — |  |
| `/funnelcraft-ai` | Authenticated (ProtectedRoute) | FeatureKey.FUNNELCRAFT_AI |  |
| `/smartcrm-closer` | Authenticated (ProtectedRoute) | FeatureKey.SMARTCRM_CLOSER |  |
| `/content-ai` | Authenticated (ProtectedRoute) | FeatureKey.CONTENT_AI |  |
| `/openclaw` | Authenticated (ProtectedRoute) | FeatureKey.OPENCLAW |  |
| `*` | Public | — | redirect |

## Authenticated routes (audited via local dev login)

**Method and limits.** 58 logged-in routes were loaded at 1440 px and 390 px using the app's own localhost-only dev login (`smartcrm-dev-mode`, role `super_admin`) on a local build with inert Supabase values. To get past the entitlement check, Supabase and `/api` calls were answered with empty responses by the test harness only, so every page shows its **empty state**: no real or invented data, no backend behaviour, nothing here proves data-driven states work. Embedded remote apps (contacts, pipeline, analytics, agency, bolt/netlify apps) were not reachable from the sandbox, so only their frames were audited. Screenshots: `docs/screenshots/app-before/` (`d-` desktop, `m-` mobile). Desktop-only axe-core scan; no manual keyboard or screen-reader review. This is the before-state; no redesign has been applied yet.

| Check | Desktop | Mobile |
|---|---|---|
| Routes loaded | 58 | 58 |
| Redirects | `/calendar` and `/appointments-dashboard` -> `/appointments`; `/admin`, `/bulk-import` -> `/dashboard` (not investigated: may be entitlement gating); `/feature-management` -> `/admin/feature-management` | similar |
| Horizontal overflow | none | **15 routes**: `/tasks /communication /text-messages /phone-system /video-email /forms /content-library /ai-integration /lead-automation /circle-prospecting /business-analysis /partner-dashboard /bulk-import /feature-management /system-overview` |
| Pages with no `<h1>` | 0 | 0 |
| axe violations | 26 of 58 routes clean | not run |

**axe (desktop), by rule:** `color-contrast` 28 routes / 115 nodes; `button-name` 5 routes / 12 nodes (`/tasks`, `/calendar`, `/appointments`, ...); `aria-progressbar-name` 4 routes; `scrollable-region-focusable` 3 routes; `select-name` 3 routes.

**Real defects found (not environment noise):**
1. Nav showed a stray `0` after "Admin Panel" (`badge: 0` rendered through `tab.badge && ...`). **Fixed** in `Navbar.tsx` (two sites) and verified.
2. Nav badges on Dashboard/Contacts/Pipeline/Analytics/AI Goals/Calendar are literal constants (1, 10, 5, 30, 58, 15), not counts of real data. They look like metrics, which conflicts with the no-fabricated-data rule. **Not changed**: needs a product decision (remove, or drive from real counts).
3. `/invoicing`: `TypeError ... reading 'toLocaleString'` when the stats object lacks `totalRevenue`. **Hardened** with `?? 0` (matching the two guarded uses in the same file). Caveat: in this audit the trigger was my test harness returning `[]` instead of the real stats shape, so this is defensive hardening, not a confirmed production crash.
4. ~~`/settings/api-keys` crash~~ **Retracted.** The page does `setKeys(data.keys || [])`; the harness returned `[]`, so `data.keys` was `Array.prototype.keys` and React called it as an updater. With the real response shape (`{ keys: [...] }`) the page renders normally (verified). No code change.
5. First-run "AI API Key Setup" modal rendered as a narrow strip. **Fixed** in two parts, verified at 1440 px and 390 px (672 px and 358 px wide, centred, no overflow):
   - Its `w-[50%]` was 50% of the shared Dialog's 512 px wrapper (~256 px). It now uses `w-[min(42rem,calc(100vw-2rem))]`, centred, scrollable, and explicitly light (`bg-white text-gray-900`) because its content uses hard-coded light-palette colours.
   - **Root cause found:** `index.css` loads Tailwind v4 with only `@import 'tailwindcss'`, and v4 ignores `tailwind.config.ts`, so shadcn colour utilities (`bg-background`, `bg-popover`, `bg-primary`, `text-muted-foreground`, `border-input`, ...) generate no CSS. This made every shared Dialog card transparent. The shared `DialogContent` now uses `bg-[hsl(var(--background))]` (theme-aware). **Not fixed globally:** about 15 other component files use the missing utilities; linking the config (`@config`) would restyle the whole app and needs its own review. Sibling components (popover, select, card, button variants) may be affected the same way.
6. Floating video-call preview widget overlaps dashboard content with colliding text; the "Active" connection pill overlaps it.
7. 15 routes overflow horizontally on mobile (list above).

**Environment/embedding notes (not app bugs as measured here):** `contacts.smartcrm.vip` refuses framing from this origin (`frame-ancestors 'none'`); `ai-analytics` needs a host token (`HOST_JWT_SECRET`) for its CRM connection; `/funnelcraft-ai` hits a sandboxed-iframe `localStorage` denial. Whether these happen on production hosts is unverified. They bear on the earlier "separate login" question: the contacts iframe is blocked by the remote's own CSP from this origin.

## Mobile overflow fixes (authenticated, via local dev login)

**Result:** all 15 routes that overflowed at 390 px (`/tasks /communication /text-messages /phone-system /video-email /forms /content-library /ai-integration /lead-automation /circle-prospecting /business-analysis /partner-dashboard /bulk-import /feature-management /system-overview`) now have no horizontal document overflow at **320, 375, 390 and 768 px** (plain viewport emulation, empty-state data). At 1440 px and 768 px a before/after pixel comparison is identical except for the intended layout changes noted below.

**Causes and fixes (class-only edits, no logic/auth/data changes):**

| Cause | Routes | Fix |
|---|---|---|
| Header action buttons in a non-wrapping row (`flex gap-3 ml-6`) in the shared `CommunicationDashboard` | text-messages, phone-system, video-email, forms, content-library, lead-automation, circle-prospecting, business-analysis | Stack title and buttons below 768 px, let buttons wrap; from 768 px up it is the original row layout |
| Same pattern, page-level headers | communication, ai-integration, system-overview (`AdvancedFeaturesDashboard`) | Same fix |
| `TabsList` wider than the screen (inline-flex, no scroll) | communication (page and email card), partner-dashboard, feature-management, tasks | `max-w-full justify-start overflow-x-auto` on those call sites; verified first tab visible at start and last tab reachable by scrolling. The shared `TabsList` is deliberately untouched (see below) |
| Email card search row (`w-64` input + Filter button) | communication | Stack below 768 px, full-width input |
| Import step indicator (4 labelled steps) | bulk-import | Compact connectors and only the current step's label shown on phones (others stay in the accessibility tree via `max-sm:sr-only`) |
| CSV example `<pre>` wider than the card | bulk-import | `min-w-0` plus `overflow-x-auto` on the block |
| Nested tab row with fixed `grid-cols-4` and no-wrap labels (text overlapped at 390 px) | ai-integration (`AIAutomationDashboard`) | Scrolls on phones, `grid-cols-4` from 768 px up |

**Verification:** `tsc` 4 errors (unchanged baseline); build passes; 7 test files that cover the touched components pass (20/20); desktop 1440 px comparison 0% difference on all 15 routes, 768 px identical for headers after tuning the breakpoint to `md`. Screenshots: `docs/screenshots/app-after/m-overflow-*.jpg` (390 px).

**Deliberately not changed:** the shared `ui/tabs.tsx` `TabsList`. `tailwind-merge` 2.6.1 does not recognise `justify-center-safe`, so a global fix would risk overriding call sites that pass their own `justify-*`/`grid`. Other pages using `TabsList` may still overflow on narrow screens; only the 15 audited routes were measured.

**Open findings from this pass (not fixed):**
- **7 px layout-viewport widening in the shell.** In Chromium *mobile emulation* (`isMobile`), `innerWidth` is 397 instead of 390 on 9 of 12 sampled routes (e.g. `/pipeline`, `/ai-tools`, `/analytics`, `/white-label`; not `/dashboard`, `/contacts`, `/settings`). No element exceeds 390 px, hiding fixed/absolute elements or any single top-level element does not change it, and plain viewport emulation shows no overflow. Not caused by these fixes (present on routes I did not touch). Unknown whether it reproduces on real devices.
- ~~`/dashboard` main column scrolls horizontally inside itself~~ **Fixed, see below.**
- **`/bulk-import` redirect race:** `/bulk-import` -> `/admin/bulk-import` renders, but about 1 load in 16 lands on `/dashboard` instead (admin gating timing for the dev user), and loading `/admin/bulk-import` directly did not render in 6 tries. Pre-existing; auth logic untouched.
- Layout squeeze at 390 px, not overflow: `/ai-integration` heading column beside its badges, `/tasks` board header text.

## Dashboard internal horizontal scroll (fixed)

`/dashboard` did not overflow the document, but its `<main>` (`overflow-y-auto`, so `overflow-x` computes to `auto`) was 600 px wide inside 390 px, so the whole column panned sideways. Measured by listing elements that extend past `main`'s right edge, ignoring ones clipped by their own scroll container.

| Cause | Fix |
|---|---|
| "AI Smart Features Hub" tab buttons (4 no-wrap tabs) in a plain flex row (`AISmartFeaturesHub`) | Row scrolls (`overflow-x-auto`), buttons `shrink-0 whitespace-nowrap` |
| Sales Analytics controls (chart-type tabs + Week/Month/Quarter) as one non-wrapping row (`ChartsSection`) | Controls wrap (`flex-wrap gap-x-4 gap-y-2`, same 16 px spacing as before), may shrink (`min-w-0 max-w-full`); chart-type tab group scrolls instead of clipping |
| Deal Analytics header with Week/Month/Quarter selector (`DealAnalytics`) | Header wraps (`flex-wrap gap-y-2`) |
| OpenClaw status banner and Customer & Lead Management header at 320 px | Rows wrap (`flex-wrap gap-y-3`) |

**Result:** `main` no longer scrolls horizontally at 320, 375, 390 or 768 px. Remaining horizontal scrollers on the page are intentional (the tab strips) plus the embedded white-label container (`RemoteWhiteLabelLoader`, 381 px content in 374 px, embedded app content, left alone).
**Desktop unchanged:** the four changed elements are pixel-identical before/after at 1440, 1024 and 768 px; they differ only at 390/320 px, as intended. `tsc` 4 baseline errors. Of 8 test files covering the touched components, 7 pass; `DealIntelligenceDashboard.test.tsx` (2 tests, "Found multiple elements with the text: N% win probability") fails identically on the untouched tree, so it is pre-existing. Screenshot: `docs/screenshots/app-after/m-dashboard-rows.jpg`.

## Accessibility pass (axe-core, WCAG 2.0/2.1/2.2 A and AA rules)

**Method:** axe-core 4.x with the `wcag2a, wcag2aa, wcag21aa, wcag22aa` rule sets, run against the same 58 authenticated routes (local dev login, empty-state data) plus 18 public routes, at 1440, 768, 390 and 375 px, OS light scheme. Automated checks only.

**Result:** 58/58 authenticated routes and 18/18 public routes report **zero axe violations** at 1440, 390 (both sets), 768 and 375 px (authenticated set). Starting point of this pass: 2/58 clean, 502 contrast nodes on 56 routes, plus `button-name`, `aria-progressbar-name`, `select-name`, `scrollable-region-focusable`.

**Why the start was worse than the earlier audit (115 nodes / 28 routes):** the scan was re-run on the current build, which includes the Tailwind config link. That link made the shadcn token classes real, which (a) newly styled inactive tab text with `--muted-foreground` at 4.34:1 on its muted background, and (b) exposed the hard-coded navigation badges' colours. About 350 of the 502 nodes were the seven navbar badge colours (white on `-500` backgrounds, 2.9 to 3.8:1) repeated on every route.

| Fix | Where | Effect |
|---|---|---|
| Nav badge backgrounds darkened to AA (`green-700`, `purple-600`, `orange-700`, `pink-600`, `cyan-700`, `blue-600`, `red-600`), notification bell badge `red-600`, AI Tools badge, Tasks step circle | `Navbar.tsx`, `NotificationCenter.tsx`, `AITools.tsx`, `TasksAndFunnel.tsx` | white text 4.5 to 7.9:1 |
| Palette: `green/yellow/orange/teal/cyan/emerald/amber/red-600` redefined to their `-700` values via `@theme` | `index.css` | one change covers ~275 text uses and ~40 background uses of those shades app-wide (**side effect: those shades are slightly darker everywhere**, including the landing page) |
| `--muted-foreground` light value 46.9% to 42% lightness | `index.css` | inactive tab text 4.34 to 5.2:1 |
| Accent text `text-*-400` on white cards made theme-aware (`-700` in light) | `WinRateIntelligence`, `RevenueIntelligence`, `LiveDealAnalysis` | 1.8 to 2.8:1 to 4.9 to 7:1 |
| White-label fallback bar inline colours | `RemoteWhiteLabelLoader.tsx` | button 3.7 to 4.9:1, link 3.5 to 5.2:1 (theme-aware) |
| "No tasks" placeholder `gray-400` to `gray-600` | `TaskKanbanBoard.tsx` | 2.1 to 2.4:1 to AA |
| Accessible names: Kanban column add buttons, calendar previous/next day and type filter select, Content Library view toggles (with `aria-pressed`) and row actions, page theme toggle (phones hide its text), setup/tier progress bars (shared `Progress` also gets a default label), scrollable regions made keyboard-focusable (onboarding steps list, CSV example) | `TaskKanbanBoard`, `Appointments`, `ModernButton` (now forwards `aria-label`), `ContentLibraryDashboard`, `PageLayout`, `OnboardingWidget`, `PartnerDashboard`, `ui/progress.tsx`, `BulkImportPage` | zero `button-name`, `select-name`, `aria-progressbar-name`, `scrollable-region-focusable` |

**Regression found and reverted during this pass:** the Tailwind config link turned the sign-in, sign-up, forgot-password, confirm and `/auth/login` pages from the purple gradient into a white page with a stray purple strip across the top (their wrapper used `bg-background`, which generated no CSS before). They were not part of the earlier 16-route comparison. `bg-background` was removed from those five wrappers, which restores the original rendering (now 0.6% or less pixel difference from the original build, from token-styled buttons). `/white-label` and the package builder keep the new white background as approved.

**Not fixed / not verified:**
- **OS dark mode:** with the OS in dark mode, 42/58 routes (1440 px) are clean and 16 routes still show 43 contrast nodes (56 at 1440 px in the first run). Cause: OS-driven `dark:` styles applied to pages the app renders in its light theme (for example `dark:text-white` headings on a light background). The real fix is making `dark:` follow the app's theme toggle, the class-driven option deferred in `SMARTCRM_TAILWIND_CONFIG_REVIEW.md`; it needs a page-by-page review.
- **Gradient backgrounds:** axe cannot compute contrast over the purple gradient (auth pages and the page chrome); those results are "incomplete", not passed. The auth logo ("Smart" in dark text and bright green "CRM") over the gradient was not measured by hand.
- Automated axe catches only part of WCAG. **Not tested:** keyboard-only walkthroughs, screen-reader output, focus order and focus visibility, zoom/reflow at 200-400%, reduced-motion on authenticated pages, data-filled states, embedded remote apps.
- Tests: the touched components' test files pass except `AISalesForecast.test.tsx` (2 tests) and `DealIntelligenceDashboard.test.tsx` (2 tests), both failing identically on the untouched tree.


## Navigation badges (resolved)
The six top-nav badges for Dashboard (1), Contacts (10), Pipeline (5), Analytics (30), AI Goals (58) and Calendar (15) were hard-coded constants that matched no data, which conflicts with the no-fabricated-data rule. They are now `badge: 0`, so they are not drawn (`Navbar.tsx`, `allTabs`). Badges that remain are counts of real menu entries computed from the lists in the component: AI Tools (32), Communication (5), WL (6) and Apps (9). The notification bell count comes from the notification store at runtime. Checked in a built app at 1440 and 390 px: no numeric badges on the six tabs, the four list-length badges still show, layout unchanged. Whether the remaining list-length badges are wanted is a product call; they are accurate as counts of menu items.
