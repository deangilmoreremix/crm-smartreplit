# Package Implementation Matrix

| Package | Installed | Status | License | Used by | Routes | Purpose | Bundle impact | Browser | Fallback | Testing |
|---|---|---|---|---|---|---|---|---|---|---|
| gsap (+ScrollTrigger) | 3.15.1 | **New** | GSAP Standard "no charge" license (free incl. ScrollTrigger; verify terms for your use at gsap.com/standard-license) | `JourneyStory`, `useLandingSmoothScroll`, `useSectionReveal` | `/` (journey), `/features*` (section reveals) | Scroll-scrubbed progress + step highlight | Lazy: ScrollTrigger chunk 43.7 kB (18.1 kB gz) + JourneyStory 5.9 kB (2.6 kB gz). Not in main chunk. | Evergreen | Static list (all content visible) | Chromium scripted: pass |
| @gsap/react | 2.1.2 | **New** | GSAP Standard license | `JourneyStory` | `/` | `useGSAP` lifecycle/cleanup | in JourneyStory chunk | Evergreen | same | pass |
| lenis | 1.3.30 | **New** | MIT | `useLandingSmoothScroll` | `/` | Smooth scroll, ScrollTrigger sync | Lazy: 22.4 kB (6.3 kB gz) + 0.5 kB CSS | Evergreen | Native scroll | Chromium: pass |
| framer-motion | 11.18.2 | Existing — **retained** | MIT | `PageTransition`, `MotionConfig`, 9 aiTools files | all routes (fade) | App motion | Main chunk grew only +1.7 kB raw (+0.24 kB gz) overall, consistent with framer-motion already being in it (not separately verified) | Evergreen | Instant render under reduced motion | Chromium: no errors |
| embla-carousel-react | 8.6.0 | Existing — **first real use added in this pass** (it was installed but imported nowhere; an earlier version of this table wrongly listed `FeatureVideos` as a user) | MIT | `VideoCarousel` in `FeatureVideos.tsx` | `/features/{contacts,pipeline,ai-tools,ai-assistant,function-assistant}` | Swipeable, keyboard-operable demo-video carousel (prev/next buttons, Arrow keys, `role=region` + `aria-roledescription=carousel`) | Already in the main bundle graph via the lazy feature pages; no new dependency | Evergreen | Cards are real buttons; same videos are listed on `/features` | Chromium: next button advances where >3 videos; 0 errors |
| motion | — | **Not added** | | | | Duplicate of framer-motion (same library, renamed) | | | | |
| three | 0.187.0 | **New** | MIT | `ContactNetwork3D` | `/features` | 3D contact-network hero visual (42 nodes, nearest-neighbour links) | Lazy chunk 887 kB (235 kB gz), loaded only after the hero is visible on a capable desktop. Not in the main chunk. | WebGL browsers | Static SVG network (`ContactNetworkHero`) | Chromium (SwiftShader): canvas renders, 0 errors |
| @react-three/fiber | 8.18.0 | **New** | MIT | `ContactNetwork3D` | `/features` | React renderer for three. v8 chosen because v9 requires React 19 and the app is on React 18.3 | in the same lazy chunk | WebGL browsers | same | same |
| @react-three/drei | 9.122.0 | **New** | MIT | `ContactNetwork3D` (`Float`, `PerformanceMonitor`) | `/features` | Float motion; drops pixel ratio if frame rate falls | in the same lazy chunk | WebGL browsers | same | same |
| @lottiefiles/dotlottie-react | — | **Not added** | | | | Needs vetted `.lottie` assets tied to real app states; none exist in repo and I did not fabricate any | | | | |
| swiper | — | **Not added** | | | | Overlaps with existing Embla | | | | |

No paid APIs, no new infrastructure. `package-lock.json` is stale vs `package.json` (pre-existing; the repo installs with pnpm); only `pnpm-lock.yaml` was updated.

## 3D gating (verified in Chromium)
The 3D scene renders only when all of these hold: no `prefers-reduced-motion`, no `saveData`, `hardwareConcurrency >= 4`, `deviceMemory >= 4` (when reported), viewport >= 768 px, WebGL available, and the hero has scrolled into view. Otherwise the static SVG shows and the 3D chunk is never downloaded. Tested: desktop = 1 canvas + chunk loaded; reduced motion, 2-core device and mobile = SVG only, chunk not requested; 0 console errors in all four. Rendering is paused (`frameloop="never"`) when off-screen. Real-GPU performance on low-end hardware was not measured.

## Official resources reviewed
- GSAP https://gsap.com/ and ScrollTrigger https://gsap.com/docs/v3/Plugins/ScrollTrigger/ — **used** (landing journey)
- Motion https://motion.dev/ — **not added**: `framer-motion` 11.18.2 is the same library and already installed and used
- Lenis https://lenis.dev/ — **used** (landing + public pages)
- Three.js https://threejs.org/, React Three Fiber https://github.com/pmndrs/react-three-fiber, Drei https://github.com/pmndrs/drei — **used** (one lazy hero on `/features`)
- LottieFiles https://lottiefiles.com/ (dotLottie) — **not added**: the repo has no animation files and none were fabricated. Can be added once you supply `.lottie` files for real empty/success states.
- Swiper https://swiperjs.com/ — **not added**: overlaps Embla, which is already installed and used
- Embla https://www.embla-carousel.com/ — **existing**, used by `FeatureVideos`

## Page-by-page coverage (what is and is not used where)
| Page group | GSAP/ScrollTrigger | Lenis | Three/R3F/Drei | Embla | framer-motion |
|---|---|---|---|---|---|
| `/` landing | Journey story | Yes | — | — | route fade |
| `/features` index | Section reveals | Yes | 3D network hero (capable desktops) | — | route fade |
| `/features/contacts, pipeline, ai-tools, ai-assistant, function-assistant` | Section reveals | Yes | — | Demo-video carousel | route fade |
| `/features/image-generator, semantic-search, vision-analyzer, video` | Section reveals | Yes | — | — (no demo-video section on these pages) | route fade |
| `/demo/*` (13 pages), `/demo-dashboard`, `/upgrade` (pricing/paywall) | Block reveals via `RevealPage` (below-the-fold blocks only; most demo pages are under ~1,000 px tall so few blocks qualify) | — | — | — | route fade |
| `/` pricing section | Already reveals via the existing `ScrollAnimationWrapper`; GSAP deliberately not stacked on top | Yes | — | — | route fade |
| sign-in/up, other public pages | — | — | — | — | route fade |
| Authenticated CRM | — | — (native scroll preserved by design) | — | — | route fade |

Deliberately not applied everywhere: Lenis and 3D are excluded from the demo and authenticated pages (they are app-like, scroll internal regions, and the brief forbids overriding native scrolling there). The reveal on demo/upgrade pages uses `<body>` as its scroller (the CRM shell scrolls body, not window) and never hides content already in the first viewport. `motion` (duplicate of framer-motion), Swiper (overlaps Embla) and dotLottie (no animation files supplied) are not used on any page.
