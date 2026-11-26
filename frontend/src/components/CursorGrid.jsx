import { useEffect, useRef } from 'react';

/**
 * Cursor Grid
 * A responsive lattice that lights beneath your pointer and ripples out on click.
 *
 * Settings:
 * - Cell size: 70px | Colour: #D9D9D9 | Line width: 1.2px | Cell radius: 0px | Resting grid: 0
 * - Pointer radius: 140px | Falloff: smooth | Peak opacity: 1 | Fill opacity: 0
 * - Hold time: 400ms | Fade duration: 800ms
 * - Click pulse: on | Pulse speed: 600 px/s
 */
export default function CursorGrid({ className = '', style = {} }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const CELL_SIZE = 70;
    const COLOR_RGB = '217, 217, 217'; // #D9D9D9
    const LINE_WIDTH = 1.2;
    const CELL_RADIUS = 0;
    const RESTING_GRID = 0;
    const POINTER_RADIUS = 140;
    const PEAK_OPACITY = 1;
    const FILL_OPACITY = 0;
    const HOLD_MS = 400;
    const FADE_MS = 800;
    const PULSE_SPEED = 600; // px/s

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    let width = 1040;
    let height = 600;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let cols = 0;
    let rows = 0;
    let offsetX = 0;
    let offsetY = 0;

    // Per-cell energy state: { lastLitTime, peakEnergy }
    let cellTimestamps = new Float64Array(0);
    let cellPeak = new Float32Array(0);
    const pulses = [];

    let pointerX = -9999;
    let pointerY = -9999;
    let pointerInside = false;
    let rafId = 0;

    function smoothstep(edge0, edge1, x) {
      const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
      return t * t * (3 - 2 * t);
    }

    function resize() {
      const parent = canvas.parentElement;
      const rect = (parent || canvas).getBoundingClientRect();
      width = Math.max(1, rect.width || 1040);
      height = Math.max(1, rect.height || 600);
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      cols = Math.ceil(width / CELL_SIZE) + 1;
      rows = Math.ceil(height / CELL_SIZE) + 1;
      offsetX = (width - cols * CELL_SIZE) / 2;
      offsetY = (height - rows * CELL_SIZE) / 2;

      const total = cols * rows;
      cellTimestamps = new Float64Array(total);
      cellPeak = new Float32Array(total);
      drawFrame(performance.now());
    }

    function drawCellPath(x, y, size, radius) {
      if (radius <= 0) {
        ctx.rect(x, y, size, size);
        return;
      }
      const r = Math.min(radius, size / 2);
      ctx.moveTo(x + r, y);
      ctx.arcTo(x + size, y, x + size, y + size, r);
      ctx.arcTo(x + size, y + size, x, y + size, r);
      ctx.arcTo(x, y + size, x, y, r);
      ctx.arcTo(x, y, x + size, y, r);
      ctx.closePath();
    }

    function drawFrame(now) {
      ctx.clearRect(0, 0, width, height);

      if (reducedMotion.matches) {
        if (RESTING_GRID > 0) {
          ctx.strokeStyle = `rgba(${COLOR_RGB}, ${RESTING_GRID})`;
          ctx.lineWidth = LINE_WIDTH;
          ctx.beginPath();
          for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
              drawCellPath(offsetX + c * CELL_SIZE, offsetY + r * CELL_SIZE, CELL_SIZE, CELL_RADIUS);
            }
          }
          ctx.stroke();
        }
        return;
      }

      const maxDist = Math.hypot(width, height) + POINTER_RADIUS;

      // Prune finished pulses
      for (let i = pulses.length - 1; i >= 0; i--) {
        const radius = ((now - pulses[i].start) / 1000) * PULSE_SPEED;
        if (radius > maxDist) pulses.splice(i, 1);
      }

      ctx.lineWidth = LINE_WIDTH;

      for (let r = 0; r < rows; r++) {
        const cy = offsetY + r * CELL_SIZE + CELL_SIZE * 0.5;
        const y = offsetY + r * CELL_SIZE;

        for (let c = 0; c < cols; c++) {
          const idx = r * cols + c;
          const cx = offsetX + c * CELL_SIZE + CELL_SIZE * 0.5;
          const x = offsetX + c * CELL_SIZE;

          let live = 0;

          if (pointerInside) {
            const dist = Math.hypot(cx - pointerX, cy - pointerY);
            if (dist < POINTER_RADIUS) {
              const falloff = 1 - smoothstep(0, POINTER_RADIUS, dist);
              if (falloff > live) live = falloff;
            }
          }

          for (let i = 0; i < pulses.length; i++) {
            const p = pulses[i];
            const ringR = ((now - p.start) / 1000) * PULSE_SPEED;
            const dist = Math.hypot(cx - p.x, cy - p.y);
            const band = Math.abs(dist - ringR);
            if (band < POINTER_RADIUS) {
              const falloff = (1 - smoothstep(0, POINTER_RADIUS, band)) * Math.max(0, 1 - ringR / maxDist);
              if (falloff > live) live = falloff;
            }
          }

          if (live > 0) {
            const existing = computeDecayed(idx, now);
            if (live >= existing) {
              cellTimestamps[idx] = now;
              cellPeak[idx] = live;
            }
          }

          const energy = Math.max(live, computeDecayed(idx, now));
          const strokeAlpha = Math.max(RESTING_GRID, energy * PEAK_OPACITY);

          if (strokeAlpha <= 0.002) continue;

          ctx.beginPath();
          drawCellPath(x, y, CELL_SIZE, CELL_RADIUS);

          if (FILL_OPACITY > 0 && energy > 0) {
            ctx.fillStyle = `rgba(${COLOR_RGB}, ${energy * FILL_OPACITY})`;
            ctx.fill();
          }

          ctx.strokeStyle = `rgba(${COLOR_RGB}, ${strokeAlpha})`;
          ctx.stroke();
        }
      }
    }

    function computeDecayed(idx, now) {
      const peak = cellPeak[idx];
      if (peak <= 0) return 0;
      const age = now - cellTimestamps[idx];
      if (age <= HOLD_MS) return peak;
      const fadeProgress = (age - HOLD_MS) / FADE_MS;
      if (fadeProgress >= 1) {
        cellPeak[idx] = 0;
        return 0;
      }
      return peak * (1 - fadeProgress);
    }

    function loop(now) {
      drawFrame(now);
      if (!reducedMotion.matches) {
        rafId = window.requestAnimationFrame(loop);
      }
    }

    function onPointerMove(e) {
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      pointerInside = x >= 0 && x <= rect.width && y >= 0 && y <= rect.height;
      if (pointerInside) {
        pointerX = x;
        pointerY = y;
      }
    }

    function onPointerLeave() {
      pointerInside = false;
    }

    function onPointerDown(e) {
      if (reducedMotion.matches) return;
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      if (x >= 0 && x <= rect.width && y >= 0 && y <= rect.height) {
        pulses.push({ x, y, start: performance.now() });
      }
    }

    const ro = new ResizeObserver(resize);
    ro.observe(canvas.parentElement || canvas);

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', onPointerLeave, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    const onMotionChange = () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
      if (reducedMotion.matches) {
        drawFrame(performance.now());
      } else {
        rafId = window.requestAnimationFrame(loop);
      }
    };
    reducedMotion.addEventListener('change', onMotionChange);

    resize();
    if (!reducedMotion.matches) {
      rafId = window.requestAnimationFrame(loop);
    }

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      ro.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
      document.documentElement.removeEventListener('pointerleave', onPointerLeave);
      window.removeEventListener('pointerdown', onPointerDown);
      reducedMotion.removeEventListener('change', onMotionChange);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className={className}
      style={{
        display: 'block',
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        ...style,
      }}
      aria-hidden="true"
    />
  );
}

