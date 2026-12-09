import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { useLocation } from 'react-router-dom';
import { pageVariants } from '../lib/motion';

/**
 * Short, opacity-only fade on route change.
 *
 * Keyed by the first path segment so that nested layouts (e.g. /admin/*) are not
 * remounted when moving between their child routes. There is deliberately no exit
 * animation: it would delay navigation. Reduced motion is handled globally by
 * <MotionConfig reducedMotion="user"> in App.
 */
export default function PageTransition({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();
  const section = pathname.split('/')[1] || 'home';
  return (
    <motion.div key={section} variants={pageVariants} initial="initial" animate="animate">
      {children}
    </motion.div>
  );
}
