# SmartCRM Animation System

## Division of labour
| Layer | Library | Where |
|---|---|---|
| App component/route motion | **framer-motion 11.18 (already installed)** — retained instead of adding the `motion` package | `PageTransition`, `MotionConfig` in `App.tsx` |
| Public-page storytelling | **GSAP 3.15 + ScrollTrigger + `@gsap/react`** | `JourneyStory` (lazy chunk) |
| Smooth scroll | **Lenis 1.3** | landing page only, via `useLandingSmoothScroll` |

## Timing tokens (`lib/motion.ts` / `--motion-*`)
press 120 ms · hover 180 ms · dropdown 180 ms · modal 220 ms · drawer 260 ms · page 200 ms · card 300 ms · story 700 ms. Easing: `cubic-bezier(0.16,1,0.3,1)` out, `(0.65,0,0.35,1)` in-out. Only transform/opacity are animated. Only press/hover/page/card/story are consumed by code today; modal/dropdown/drawer tokens are defined for upcoming use and are not yet applied to the existing Radix components.

## Rules implemented
- **Reduced motion:** `<MotionConfig reducedMotion="user">` wraps the app; the pre-existing global CSS rule neutralises CSS animation; `JourneyStory` uses `gsap.matchMedia('(prefers-reduced-motion: no-preference)')` so nothing runs otherwise; Lenis is never started; `ScrollAnimationWrapper` shows content immediately; hero parallax is skipped. Verified in Chromium with `reducedMotion: 'reduce'`: no Lenis class, no GSAP-set state, all content visible.
- **Content never gated by animation:** journey cards are rendered visible; GSAP only toggles a highlight attribute and scales a progress rail.
- **Route transition:** opacity-only, 200 ms, no exit animation, keyed on the first path segment so nested layouts (`/admin/*`) don't remount between child routes.
- **Cleanup:** `useGSAP` reverts ScrollTriggers/matchMedia on unmount; the Lenis hook removes the ticker callback, restores `lagSmoothing`, calls `lenis.destroy()` and removes the root class.
- **Native scrolling preserved in the CRM:** Lenis is imported only from `LandingPage`.

## Verified vs. not verified
Verified (Chromium, scripted): window scrolling on landing, Lenis active, ScrollTrigger sets 2 active cards mid-section, rail scales with scroll, header solidifies on scroll, zero console errors, mobile (390 px) layout. **Not verified:** Safari/Firefox, real touch devices, INP/LCP/CLS (not measured), route-transition behaviour on authenticated pages, `/admin/*` nested navigation.
