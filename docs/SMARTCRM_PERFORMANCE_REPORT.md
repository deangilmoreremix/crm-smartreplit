# Performance Report

## Bundle (production `vite build`, same machine)
| Asset | Before | After |
|---|---|---|
| `index-*.js` (main) | 2,750.45 kB / 704.67 kB gz | **2,506.53 kB / 663.34 kB gz (−243.9 kB / −41.3 kB gz)** after lazy-loading `LandingPage` and 9 public `/features/*` pages |
| `LandingPage-*.js` (new lazy chunk) | — | 84.88 kB / 19.93 kB gz |
| `index-*.css` | 235.91 kB / 29.58 kB gz | 237.87 kB / 29.92 kB gz (+1.96 kB / +0.34 kB gz) |
| New lazy chunks (landing only) | — | ScrollTrigger+gsap 43.65 kB (18.14 kB gz); lenis 22.36 kB (6.32 kB gz) + css 0.46 kB; JourneyStory 5.94 kB (2.64 kB gz) |
| Build time | 13.6 s | 13.1 s |

The ~27 kB gz of new animation code is downloaded only on `/` and, for GSAP/Lenis, is fetched after the page is interactive (dynamic imports). Authenticated routes do not load it.

## Lab Web Vitals (landing `/`, headless Chromium, median of 5)
Conditions: Playwright Chromium, 4× CPU throttle, network 1.6 Mbps down / 150 ms RTT, cold cache, welcome-video popup suppressed via localStorage, 6 s observation window. "Before" = original `main` (d05814d) built in a separate worktree; "after" = this branch. Lab numbers on one machine; **not field data, not Lighthouse**.

| | LCP before → after | CLS before → after | Long-task time >50 ms, before → after |
|---|---|---|---|
| Desktop 1440×900 | 7.80 s → 7.42 s | 0.019 → 0 | 835 ms → 359 ms |
| Mobile 390×844 | 7.74 s → 7.48 s | 0.032 → 0 | 635 ms → 247 ms |

Reading: CLS is within the 0.1 target. **LCP is far above the 2.5 s target in both builds under this throttle**; the change is within run-to-run noise (~0.3–0.4 s). The remaining cost is the 2.5 MB main chunk (still dominated by eagerly imported authenticated pages and shared libraries) — fixing LCP requires splitting that, which is outside the landing page. INP was not measured (needs real interactions). The JS/CSS transfer-size column in the script was unreliable (no content-length headers) and is omitted.

## Runtime notes
- ScrollTrigger callbacks only toggle one data attribute per card; the rail uses transform scale.
- Lenis is driven by the GSAP ticker (single rAF loop) and destroyed on route exit.
- Hero parallax now writes one CSS variable per animation frame (no React re-render per scroll). Note: before this change the parallax never ran at all (see audit #1), so enabling it was a behaviour change; it is skipped under reduced motion.


## Splitting the logged-in pages out of the main bundle

**Change (2 files, no logic changes):**
- `client/src/App.tsx`: 21 eagerly imported pages and layouts are now `lazy(() => import(...))` (Dashboard, SystemOverview, AutomationConfig, the 8 pipeline-intelligence pages, UserManagement, DemoDashboard, AdminDashboard, AdminLayout, FeatureManagement, UpgradePage, FeaturesIndexPage, DashboardEmbed). The existing `<Suspense>` around the routes already provided the fallback.
- `client/src/components/AIToolsProvider.tsx`: 39 AI tool components (about 460 KB of source) were imported at the top of the provider, so every route paid for them. They are now lazy and wrapped in a `Suspense` with a small "Loading tool..." fallback inside the tool modal.

**Main entry chunk (production build, dev-login env vars, measured with a bundle visualizer):**
| Step | Raw | Gzip |
|---|---|---|
| Before | 2,589 KB | 676 KB |
| After the 21 pages | 1,449 KB | 409 KB |
| After the AI tools too | 1,053 KB | 313 KB |
Gzip size was measured with `gzip -9` on the emitted file. The chunk is 54% smaller gzipped. Recharts (572 KB raw), lodash and the AI-tool components left the entry chunk. Remaining large entries are Supabase (about 640 KB raw across its packages), framer-motion (296 KB), @hello-pangea/dnd (190 KB, used by the navbar reorder in `App.tsx`) and react-dom.

**Lab timings** (Chromium, 4x CPU throttle, 150 ms latency and 1.6 Mbps download, median of 5 runs, 6 s after load, empty-state data, served with gzip from a local static server; absolute values will differ from a real device or CDN):
| Page | LCP before | LCP after | JS+CSS transferred before | after | Long tasks over 50 ms before | after |
|---|---|---|---|---|---|---|
| Landing `/`, desktop | 5.9 s | 4.0 s | 790 kB | 463 kB | 457 ms | 416 ms |
| Landing `/`, mobile 390 px | 4.6 s | 3.6 s | 790 kB | 463 kB | 365 ms | 307 ms |
| `/dashboard` (dev login) | 5.3 s | 5.5 s | 719 kB | 583 kB | 1,104 ms | 921 ms |
CLS was 0 in every run. **LCP is still above the 2.5 s target on all three.** The `/dashboard` LCP did not improve (the difference is inside run-to-run noise); the dashboard now fetches its own page chunk after the entry loads, which offsets the smaller entry. The same comparison on an uncompressed server gave larger absolute numbers (landing desktop 16.6 s to 9.4 s), so treat the absolute figures as harness-dependent and only the before/after direction as meaningful. The earlier 7.5 s figure in this report came from a different local server and should not be compared with these numbers.

**Verification that nothing broke:**
- 73 routes (58 logged-in, 15 public) loaded in both the old and the new build: none blank, none stuck on the loading fallback, and the same final path and comparable content length on every route except one: `/feature-management` (see next item).
- `/feature-management` and `/bulk-import` sometimes landed on `/dashboard` in the old build (4 of 12 and 2 of 12 loads). In the new build they reached the admin pages 12 of 12 times. I did not find or fix the underlying race, so this may be a timing effect of the lazy loading and should not be counted as fixed. `/admin` goes to `/dashboard` in both builds.
- All 38 AI tool modals on `/ai-tools` open in the new build with none stuck on the fallback, no page errors, and body text within 25 characters of the old build for every tool.
- `tsc`: the same 4 baseline errors. Targeted unit tests for the touched areas pass (5 tests); repo-wide Vitest still does not finish in 300 s.

**Found while testing (not changed):** the AI tool modal does not close on Escape (0 of 38 tools), in either build. The brief requires Escape dismissal for modals, so this is an open accessibility gap.

**Not measured:** real-device or field Core Web Vitals, INP on these lazy routes, Safari and Firefox, and pages with real data. Module-federation remotes and the iframes were not part of the bundle work.
