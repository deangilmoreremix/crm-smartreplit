import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * Feature pages only (/features*): fades and lifts each content section into view with GSAP
 * ScrollTrigger as it is scrolled to. The first section (hero) is never hidden. Transform and
 * opacity only, so layout does not shift. Skipped entirely for reduced motion; if the GSAP chunk
 * fails to load nothing is ever hidden. Everything is reverted on unmount / route change.
 */
export function useSectionReveal() {
  const { pathname } = useLocation();

  useEffect(() => {
    if (!pathname.startsWith('/features')) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let disposed = false;
    let ctx: { revert: () => void } | undefined;

    Promise.all([import('gsap'), import('gsap/ScrollTrigger')])
      .then(([{ gsap }, { ScrollTrigger }]) => {
        if (disposed) return;
        gsap.registerPlugin(ScrollTrigger);
        ctx = gsap.context(() => {
          const sections = Array.from(document.querySelectorAll<HTMLElement>('main section, .bg-white > section'))
            .filter((el, i, all) => i > 0 && !all.some((o) => o !== el && o.contains(el)));
          sections.forEach((el) => {
            gsap.from(el, {
              opacity: 0,
              y: 28,
              duration: 0.6,
              ease: 'power2.out',
              clearProps: 'opacity,transform',
              scrollTrigger: { trigger: el, start: 'top 88%', once: true },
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
  }, [pathname]);
}
