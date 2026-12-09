# Performance Report

## Bundle (production `vite build`, same machine)
| Asset | Before | After |
|---|---|---|
| `index-*.js` (main) | 2,750.45 kB / 704.67 kB gz | 2,752.17 kB / 704.91 kB gz (+1.72 kB / +0.24 kB gz) |
| `index-*.css` | 235.91 kB / 29.58 kB gz | 237.87 kB / 29.92 kB gz (+1.96 kB / +0.34 kB gz) |
| New lazy chunks (landing only) | — | ScrollTrigger+gsap 43.65 kB (18.14 kB gz); lenis 22.36 kB (6.32 kB gz) + css 0.46 kB; JourneyStory 5.94 kB (2.64 kB gz) |
| Build time | 13.6 s | 13.1 s |

The ~27 kB gz of new animation code is downloaded only on `/` and, for GSAP/Lenis, is fetched after the page is interactive (dynamic imports). Authenticated routes do not load it.

## Not measured
LCP, INP, CLS and Lighthouse scores were **not** measured; headless Chromium in this sandbox has no realistic network/CPU profile, and no "before" trace exists. No Core Web Vitals claim is made. The existing 2.75 MB main chunk is the dominant risk for LCP on the landing page and is unaddressed (see Design Audit #9).

## Runtime notes
- ScrollTrigger callbacks only toggle one data attribute per card; the rail uses transform scale.
- Lenis is driven by the GSAP ticker (single rAF loop) and destroyed on route exit.
- Hero parallax still re-renders on scroll (pre-existing).
