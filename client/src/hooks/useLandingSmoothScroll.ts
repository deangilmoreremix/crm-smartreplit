import { useEffect } from 'react';

/**
 * Public marketing pages only (landing + /features/*), via the shared LandingHeader. Switches the page to native window scrolling (the CRM
 * shell scrolls <body>, which breaks window.scrollY consumers such as the header and
 * ScrollTrigger) and, unless the visitor prefers reduced motion, layers Lenis smooth
 * scrolling on top, synchronised with GSAP ScrollTrigger.
 *
 * Never used inside the authenticated app: native scrolling is preserved there.
 */
// Reference count so overlapping mounts (route change) never strip the class early.
let activeUsers = 0;

export function useLandingSmoothScroll() {
  useEffect(() => {
    const root = document.documentElement;
    activeUsers += 1;
    root.classList.add('landing-window-scroll');

    let disposed = false;
    let teardown: (() => void) | undefined;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!reduceMotion) {
      Promise.all([
        import('lenis'),
        import('gsap'),
        import('gsap/ScrollTrigger'),
        import('lenis/dist/lenis.css'),
      ])
        .then(([{ default: Lenis }, { gsap }, { ScrollTrigger }]) => {
          if (disposed) return;
          gsap.registerPlugin(ScrollTrigger);
          const lenis = new Lenis({ lerp: 0.12, smoothWheel: true });
          lenis.on('scroll', ScrollTrigger.update);
          const tick = (time: number) => lenis.raf(time * 1000);
          gsap.ticker.add(tick);
          gsap.ticker.lagSmoothing(0);
          teardown = () => {
            gsap.ticker.remove(tick);
            gsap.ticker.lagSmoothing(500, 33);
            lenis.destroy();
          };
        })
        .catch(() => {
          // Smooth scrolling is an enhancement; native scrolling keeps working.
        });
    }

    return () => {
      disposed = true;
      teardown?.();
      activeUsers -= 1;
      if (activeUsers <= 0) {
        activeUsers = 0;
        root.classList.remove('landing-window-scroll');
      }
    };
  }, []);
}
