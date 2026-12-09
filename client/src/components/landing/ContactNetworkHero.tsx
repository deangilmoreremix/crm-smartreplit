import { Suspense, lazy, useEffect, useRef, useState } from 'react';

const ContactNetwork3D = lazy(() => import('./ContactNetwork3D'));

/** Static fallback: same idea as the 3D scene, no JS/WebGL needed. */
function StaticNetwork() {
  return (
    <svg viewBox="0 0 400 300" className="h-full w-full" role="presentation" focusable="false">
      <g stroke="#6366f1" strokeOpacity="0.3" strokeWidth="1.2" fill="none">
        <path d="M60 210 L130 120 L220 170 L300 90 L350 190 L260 240 L130 120 M220 170 L260 240 M60 210 L170 250 L260 240" />
      </g>
      {[[60, 210], [130, 120], [220, 170], [300, 90], [350, 190], [260, 240], [170, 250]].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={i % 3 === 0 ? 7 : 5} fill={i % 3 === 0 ? '#2563eb' : '#818cf8'} />
      ))}
    </svg>
  );
}

const canUse3D = (): boolean => {
  if (typeof window === 'undefined') return false;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
  const nav = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };
  if (nav.connection?.saveData) return false;
  if ((nav.hardwareConcurrency ?? 8) < 4 || (nav.deviceMemory ?? 8) < 4) return false;
  if (window.matchMedia('(max-width: 767px)').matches) return false; // keep phones light
  try {
    const c = document.createElement('canvas');
    return !!(c.getContext('webgl2') || c.getContext('webgl'));
  } catch {
    return false;
  }
};

/**
 * Decorative background. Lazy-loads three.js only when the device is capable,
 * motion is allowed, and the element is on screen; otherwise shows a static SVG.
 */
export default function ContactNetworkHero({ className = '' }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [enabled] = useState(canUse3D);
  const [visible, setVisible] = useState(false);
  const [everVisible, setEverVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || !enabled || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(([e]) => {
      setVisible(e.isIntersecting);
      if (e.isIntersecting) setEverVisible(true);
    });
    io.observe(el);
    return () => io.disconnect();
  }, [enabled]);

  return (
    <div ref={ref} aria-hidden="true" className={`pointer-events-none ${className}`}>
      {enabled && everVisible ? (
        <Suspense fallback={<StaticNetwork />}>
          <ContactNetwork3D active={visible} />
        </Suspense>
      ) : (
        <StaticNetwork />
      )}
    </div>
  );
}
