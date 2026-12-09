# Package Implementation Matrix

| Package | Installed | Status | License | Used by | Routes | Purpose | Bundle impact | Browser | Fallback | Testing |
|---|---|---|---|---|---|---|---|---|---|---|
| gsap (+ScrollTrigger) | 3.15.1 | **New** | GSAP Standard "no charge" license (free incl. ScrollTrigger; verify terms for your use at gsap.com/standard-license) | `JourneyStory`, `useLandingSmoothScroll` | `/` | Scroll-scrubbed progress + step highlight | Lazy: ScrollTrigger chunk 43.7 kB (18.1 kB gz) + JourneyStory 5.9 kB (2.6 kB gz). Not in main chunk. | Evergreen | Static list (all content visible) | Chromium scripted: pass |
| @gsap/react | 2.1.2 | **New** | GSAP Standard license | `JourneyStory` | `/` | `useGSAP` lifecycle/cleanup | in JourneyStory chunk | Evergreen | same | pass |
| lenis | 1.3.30 | **New** | MIT | `useLandingSmoothScroll` | `/` | Smooth scroll, ScrollTrigger sync | Lazy: 22.4 kB (6.3 kB gz) + 0.5 kB CSS | Evergreen | Native scroll | Chromium: pass |
| framer-motion | 11.18.2 | Existing — **retained** | MIT | `PageTransition`, `MotionConfig`, 9 aiTools files | all routes (fade) | App motion | Main chunk grew only +1.7 kB raw (+0.24 kB gz) overall, consistent with framer-motion already being in it (not separately verified) | Evergreen | Instant render under reduced motion | Chromium: no errors |
| embla-carousel-react | 8.6.0 | Existing, unchanged | MIT | `FeatureVideos` | feature pages | Carousel | none | | | not retested |
| motion | — | **Not added** | | | | Duplicate of framer-motion (same library, renamed) | | | | |
| three, @react-three/fiber, drei | — | **Not added** | | | | No 3D scene was built in this pass; adding unused deps would only add risk/weight | | | | |
| @lottiefiles/dotlottie-react | — | **Not added** | | | | Needs vetted `.lottie` assets tied to real app states; none exist in repo and I did not fabricate any | | | | |
| swiper | — | **Not added** | | | | Overlaps with existing Embla | | | | |

No paid APIs, no new infrastructure. `package-lock.json` is stale vs `package.json` (pre-existing; the repo installs with pnpm); only `pnpm-lock.yaml` was updated.
