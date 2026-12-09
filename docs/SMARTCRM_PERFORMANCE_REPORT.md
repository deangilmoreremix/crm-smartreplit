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
