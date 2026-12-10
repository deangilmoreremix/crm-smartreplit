import React, { useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { useScrollReveal } from '../hooks/useSectionReveal';

/**
 * Wraps a public demo / upgrade page and reveals its top-level content blocks on scroll.
 * Renders a `display: contents` wrapper, so layout and styling of the wrapped page are unchanged.
 * Blocks = the children of the first element that has more than one child (single-child
 * wrappers such as a padding container are descended through).
 */
const RevealPage: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const ref = useRef<HTMLDivElement>(null);
  const { pathname } = useLocation();

  useScrollReveal(
    () => {
      let el = ref.current?.firstElementChild ?? null;
      while (el && el.children.length === 1) el = el.firstElementChild;
      return el ? (Array.from(el.children) as HTMLElement[]) : [];
    },
    true,
    pathname
  );

  return (
    <div ref={ref} className="contents">
      {children}
    </div>
  );
};

export default RevealPage;
