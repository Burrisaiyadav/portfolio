import { useEffect, useRef } from 'react';

/**
 * CustomCursor — Precision ring + center dot cursor (Apex Roadster style).
 * Active on desktop fine pointers; hidden on touch devices & reduced-motion.
 */
export default function CustomCursor() {
  const ringRef = useRef(null);
  const dotRef = useRef(null);

  useEffect(() => {
    const isFine = window.matchMedia('(pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!isFine || reduced) return;

    const ring = ringRef.current;
    const dot = dotRef.current;
    if (!ring || !dot) return;

    document.documentElement.classList.add('has-custom-cursor');

    let mx = -100;
    let my = -100;
    let rx = -100;
    let ry = -100;
    let visible = false;
    let raf = 0;

    function isInteractive(el) {
      if (!el || !el.closest) return false;
      return !!el.closest(
        'a, button, [role="button"], input, textarea, select, .project-card, .orb-skill-row, .stack-rail-btn'
      );
    }

    function onMove(e) {
      mx = e.clientX;
      my = e.clientY;
      if (!visible) {
        visible = true;
        rx = mx;
        ry = my;
        ring.style.opacity = '1';
        dot.style.opacity = '1';
      }
      dot.style.transform = `translate3d(${mx}px, ${my}px, 0)`;
      if (isInteractive(e.target)) {
        ring.classList.add('is-hover');
      } else {
        ring.classList.remove('is-hover');
      }
    }

    function onLeave() {
      visible = false;
      ring.style.opacity = '0';
      dot.style.opacity = '0';
    }

    function onDown() {
      ring.classList.add('is-down');
    }

    function onUp() {
      ring.classList.remove('is-down');
    }

    function tick() {
      rx += (mx - rx) * 0.16;
      ry += (my - ry) * 0.16;
      ring.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
      raf = window.requestAnimationFrame(tick);
    }

    window.addEventListener('pointermove', onMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', onLeave, { passive: true });
    window.addEventListener('pointerdown', onDown, { passive: true });
    window.addEventListener('pointerup', onUp, { passive: true });
    raf = window.requestAnimationFrame(tick);

    return () => {
      document.documentElement.classList.remove('has-custom-cursor');
      window.cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onMove);
      document.documentElement.removeEventListener('pointerleave', onLeave);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
    };
  }, []);

  return (
    <>
      <div ref={ringRef} className="custom-cursor-ring" aria-hidden="true" />
      <div ref={dotRef} className="custom-cursor-dot" aria-hidden="true" />
    </>
  );
}

