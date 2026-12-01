import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';

// Mouse-reactive polish (fine pointers only): trailing cursor ring, spotlight glow and 3D tilt on cards,
// and magnetic buttons. Everything is skipped on touch devices and for reduced motion.
export default function PointerEffects() {
  const reduce = useReducedMotion();
  const ring = useRef(null);
  const dot = useRef(null);

  useEffect(() => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (reduce || !fine) return undefined;
    const root = document.documentElement;
    root.classList.add('fx-pointer');

    let x = -100, y = -100, rx = -100, ry = -100, raf = 0, active = null;
    const INTERACTIVE = 'a, button, input, textarea, select, label, [role="button"], .card-link';

    const loop = () => {
      rx += (x - rx) * 0.18;
      ry += (y - ry) * 0.18;
      if (ring.current) ring.current.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
      if (dot.current) dot.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    const reset = (el) => {
      if (!el) return;
      el.style.removeProperty('--rx');
      el.style.removeProperty('--ry');
      el.style.removeProperty('--tx');
      el.style.removeProperty('--ty');
    };

    const onMove = (e) => {
      x = e.clientX;
      y = e.clientY;
      const t = e.target instanceof Element ? e.target : null;
      if (ring.current) ring.current.classList.toggle('is-hover', !!(t && t.closest(INTERACTIVE)));

      const card = t && t.closest('.card, .card-link');
      const btn = t && t.closest('.btn-primary, .btn-ghost');
      const target = btn || card;
      if (active && active !== target) reset(active);
      active = target;
      if (!target) return;
      const r = target.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      target.style.setProperty('--mx', `${px * 100}%`);
      target.style.setProperty('--my', `${py * 100}%`);
      if (btn) {
        target.style.setProperty('--tx', `${(px - 0.5) * 10}px`);
        target.style.setProperty('--ty', `${(py - 0.5) * 8}px`);
      } else if (target.classList.contains('card-link')) {
        target.style.setProperty('--ry', `${(px - 0.5) * 6}deg`);
        target.style.setProperty('--rx', `${(0.5 - py) * 6}deg`);
      }
    };
    const onLeave = () => {
      reset(active);
      active = null;
      x = y = rx = ry = -100;
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerleave', onLeave);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', onLeave);
      root.classList.remove('fx-pointer');
      reset(active);
    };
  }, [reduce]);

  if (reduce) return null;
  return (
    <>
      <div ref={ring} className="cursor-ring" aria-hidden="true" />
      <div ref={dot} className="cursor-dot" aria-hidden="true" />
    </>
  );
}
