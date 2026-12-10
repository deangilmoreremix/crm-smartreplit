import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * GSAP ScrollTrigger reveal shared by the public marketing pages (feature pages, demos, upgrade).
 * Each target fades and lifts into view as it is scrolled to.
 *
 * Safety rules:
 * - Targets already in (or near) the first viewport are never hidden, so nothing flashes at load.
 * - Skipped entirely for reduced motion; if the GSAP chunk fails to load nothing is hidden.
 * - Transform and opacity only (no layout shift); inline styles are cleared once revealed.
 * - Uses the element that actually scrolls: the CRM shell scrolls <body>, while landing-style
 *   pages switch to window scrolling (html.landing-window-scroll). A wrong scroller would leave
 *   content hidden forever, so this is detected at setup time.
 * - Everything is reverted on unmount / route change.
 */
export function useScrollReveal(pick: () => HTMLElement[], active: boolean, key: string) {
  useEffect(() => {
    if (!active) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let disposed = false;
    let ctx: { revert: () => void } | undefined;

    Promise.all([import('gsap'), import('gsap/ScrollTrigger')])
      .then(([{ gsap }, { ScrollTrigger }]) => {
        if (disposed) return;
        gsap.registerPlugin(ScrollTrigger);

        const body = document.body;
        const bodyScrolls =
          !document.documentElement.classList.contains('landing-window-scroll') &&
          /(auto|scroll)/.test(getComputedStyle(body).overflowY) &&
          body.scrollHeight > body.clientHeight + 1;
        const scroller = bodyScrolls ? body : window;

        ctx = gsap.context(() => {
          pick()
            .filter((el) => el.getBoundingClientRect().top > window.innerHeight * 0.88)
            .forEach((el) => {
              gsap.from(el, {
                opacity: 0,
                y: 28,
                duration: 0.6,
                ease: 'power2.out',
                clearProps: 'opacity,transform',
                scrollTrigger: { trigger: el, scroller, start: 'top 88%', once: true },
              });
            });
          ScrollTrigger.refresh();
        });
      })
      .catch(() => undefined);

    return () => {
      disposed = true;
      ctx?.revert();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active, key]);
}

/** Feature pages (/features*): reveals each top-level content section; the hero is never hidden. */
export function useSectionReveal() {
  const { pathname } = useLocation();
  useScrollReveal(
    () =>
      Array.from(
        document.querySelectorAll<HTMLElement>('main section, .bg-white > section')
      ).filter((el, i, all) => i > 0 && !all.some((o) => o !== el && o.contains(el))),
    pathname.startsWith('/features'),
    pathname
  );
}
