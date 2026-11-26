import { useLayoutEffect, useRef } from 'react';

const CSS = `
.wva-export-host{width:100%;height:100%}
.wva-host{width:100%;height:100%}
.wva-frame{display:grid;place-items:center;width:100%;height:100%;overflow:hidden;background:var(--wva-bg)}
.wva-root{position:relative;width:100%;height:100%;overflow:hidden}
.wva-canvas{display:block;width:100%;height:100%}
`;

export default function WaveArcs() {
  const __root = useRef(null);

  useLayoutEffect(() => {
    if (!document.querySelector('style[data-wave-arcs]')) {
      const tag = document.createElement('style');
      tag.setAttribute('data-wave-arcs', '');
      tag.textContent = CSS;
      document.head.append(tag);
    }
    const __node = __root.current;
    const __q = (sel) => (__node.matches(sel) ? __node : __node.querySelector(sel));

    const TWO_PI = Math.PI * 2;
    const BASE_OFFSET = 40;
    const BASE_OFFSET_NARROW = 60;
    const NARROW_WIDTH = 768;
    const SPAN_MARGIN = 50;
    const FLAT_RADIUS = 499999.5;
    const BRIGHTNESS_SPAN = 55000;

    const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

    const map = (value, inMin, inMax, outMin, outMax) =>
      ((value - inMin) / (inMax - inMin)) * (outMax - outMin) + outMin;

    function parseRGB(input) {
      const value = String(input ?? '').trim();
      const functional = value.match(/^rgba?\(([^)]+)\)/i);
      if (functional) {
        const parts = functional[1].split(/[\s,/]+/).filter(Boolean).slice(0, 3).map((n) => parseInt(n, 10));
        if (parts.length === 3 && parts.every(Number.isFinite)) {
          return { r: clamp(parts[0], 0, 255), g: clamp(parts[1], 0, 255), b: clamp(parts[2], 0, 255) };
        }
        return { r: 255, g: 255, b: 255 };
      }
      let hex = value.replace(/^#/, '');
      if (hex.length === 3) hex = hex[0] + hex[0] + hex[1] + hex[1] + hex[2] + hex[2];
      if (/^[0-9a-f]{6,8}$/i.test(hex)) {
        return {
          r: parseInt(hex.slice(0, 2), 16),
          g: parseInt(hex.slice(2, 4), 16),
          b: parseInt(hex.slice(4, 6), 16)
        };
      }
      return { r: 255, g: 255, b: 255 };
    }

    function arcCount(lineCount, width) {
      const count = width < NARROW_WIDTH ? Math.round(lineCount * 0.6) : lineCount;
      return Math.max(1, count);
    }

    function sweepRate(width, speed) {
      const reference = clamp(width, 320, 1440);
      return map(reference, 320, 1440, 0.00200001, 0.0005) * (speed / 5);
    }

    function spanCut(radius, halfWidth) {
      return Math.acos(Math.min(1, (halfWidth + SPAN_MARGIN) / radius));
    }

    function arcsFor(config, width, height, phase) {
      const count = arcCount(config.lineCount, width);
      const halfWidth = width / 2;
      const lean = config.tilt;
      const fullBright = BRIGHTNESS_SPAN / Math.max(config.glow, 0.001000001);
      const arcs = [];

      for (let k = 0; k < count; k += 1) {
        let angle = (k / count) * Math.PI + phase;
        angle %= Math.PI;
        if (angle < 0) angle += Math.PI;

        const diameter = (Math.tan(angle) - lean) * height;
        const radius = Math.abs(diameter) / 2;
        const alpha = clamp(map(Math.abs(diameter), 0, fullBright, -20, 255), 0, 255) / 255;
        if (alpha <= 0) continue;

        if (radius > FLAT_RADIUS) {
          arcs.push({ alpha, flat: true, radius, centerY: -height / 2, spans: [], segmentBudget: 0 });
          continue;
        }

        const cut = spanCut(radius, halfWidth);
        arcs.push({
          alpha,
          flat: false,
          radius,
          centerY: -height / 2 + diameter / 2,
          segmentBudget: Math.max(Math.ceil(radius / 120), 200),
          spans: [
            [cut, Math.PI - cut],
            [Math.PI + cut, TWO_PI - cut]
          ]
        });
      }

      return arcs;
    }

    function baseOffset(width) {
      return width < NARROW_WIDTH ? BASE_OFFSET_NARROW : BASE_OFFSET;
    }

    function buildWaveArcs(root, initial) {
      const canvas = root.querySelector('canvas');
      const ctx = canvas?.getContext('2d');
      if (!ctx) return { setConfig() {}, destroy() {} };

      const doc = root.ownerDocument;
      const win = doc.defaultView;
      const reduced = win.matchMedia('(prefers-reduced-motion: reduce)');

      let config = { ...initial };
      let rgb = parseRGB(config.lineColor);
      let width = 0;
      let height = 0;
      let phase = 0;
      let raf = 0;
      let last = 0;
      let visible = true;
      let destroyed = false;
      let dirty = true;
      let pointer = 0;
      let pointerTarget = 0;
      let rect = null;

      const still = () => reduced.matches || config.speed === 0;

      function resize() {
        const box = root.getBoundingClientRect();
        const dpr = win.devicePixelRatio || 1;
        width = Math.max(box.width, 1);
        height = Math.max(box.height, 1);
        canvas.width = Math.round(width * dpr);
        canvas.height = Math.round(height * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        rect = box;
        dirty = true;
        if (!raf) schedule();
      }

      function draw() {
        if (config.backgroundColor === 'transparent') {
          ctx.clearRect(0, 0, width, height);
        } else {
          ctx.fillStyle = config.backgroundColor;
          ctx.fillRect(0, 0, width, height);
        }

        const halfWidth = width / 2;
        const lean = config.tilt + (config.interactive ? pointer : 0);
        const arcs = arcsFor({ ...config, tilt: lean }, width, height, phase);

        ctx.save();
        ctx.lineWidth = config.lineWidth;
        ctx.translate(halfWidth, height + baseOffset(width));

        for (const arc of arcs) {
          ctx.strokeStyle = `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${arc.alpha})`;

          if (arc.flat) {
            ctx.beginPath();
            ctx.moveTo(-halfWidth, arc.centerY);
            ctx.lineTo(halfWidth, arc.centerY);
            ctx.stroke();
            continue;
          }

          for (const [start, end] of arc.spans) {
            const span = end - start;
            const steps = Math.max(Math.ceil((span / TWO_PI) * arc.segmentBudget), 60);
            const step = span / steps;
            ctx.beginPath();
            for (let i = 0; i <= steps; i += 1) {
              const angle = start + step * i;
              const x = Math.cos(angle) * arc.radius;
              const y = arc.centerY + Math.sin(angle) * arc.radius;
              if (i === 0) ctx.moveTo(x, y);
              else ctx.lineTo(x, y);
            }
            ctx.stroke();
          }
        }

        ctx.restore();
      }

      function tick(time) {
        raf = 0;
        if (destroyed || !visible || doc.hidden) return;

        const delta = last ? clamp((time - last) / (1000 / 60), 0, 2) : 1;
        last = time;

        const easing = still() ? 1 : 0.1;
        const nextPointer = pointer + (pointerTarget - pointer) * easing;
        const settling = Math.abs(nextPointer - pointer) > 0.0001;
        pointer = settling ? nextPointer : pointerTarget;

        if (!still()) {
          phase += sweepRate(width, config.speed) * delta;
          if (phase >= Math.PI) phase -= Math.PI;
        }

        if (!still() || dirty || settling) {
          draw();
          dirty = false;
        }

        if (!still() || settling) raf = win.requestAnimationFrame(tick);
        else last = 0;
      }

      function schedule() {
        if (destroyed || raf || !visible || doc.hidden) return;
        last = 0;
        raf = win.requestAnimationFrame(tick);
      }

      function stop() {
        if (raf) win.cancelAnimationFrame(raf);
        raf = 0;
        last = 0;
      }

      const onPointerMove = (event) => {
        if (!config.interactive || !visible || !rect) return;
        const y = clamp(event.clientY - rect.top, 0, height);
        pointerTarget = map(y, 0, Math.max(height, 1), 1.2, -1.2);
        schedule();
      };

      let rectRaf = 0;
      const onScroll = () => {
        if (rectRaf) return;
        rectRaf = win.requestAnimationFrame(() => {
          rectRaf = 0;
          rect = root.getBoundingClientRect();
        });
      };
      const onVisibility = () => {
        if (doc.hidden) stop();
        else schedule();
      };
      const onMotionChange = () => {
        dirty = true;
        stop();
        schedule();
      };

      const observer = new win.ResizeObserver(resize);
      observer.observe(root);
      const intersection = new win.IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        if (visible) schedule();
        else stop();
      });
      intersection.observe(root);
      doc.addEventListener('pointermove', onPointerMove, { passive: true });
      win.addEventListener('scroll', onScroll, { passive: true });
      doc.addEventListener('visibilitychange', onVisibility);
      reduced.addEventListener('change', onMotionChange);

      resize();

      return {
        setConfig(next) {
          config = { ...config, ...next };
          rgb = parseRGB(config.lineColor);
          if (!config.interactive) pointerTarget = 0;
          dirty = true;
          stop();
          schedule();
        },
        destroy() {
          destroyed = true;
          stop();
          if (rectRaf) win.cancelAnimationFrame(rectRaf);
          observer.disconnect();
          intersection.disconnect();
          doc.removeEventListener('pointermove', onPointerMove);
          win.removeEventListener('scroll', onScroll);
          doc.removeEventListener('visibilitychange', onVisibility);
          reduced.removeEventListener('change', onMotionChange);
          ctx.clearRect(0, 0, width, height);
        }
      };
    }

    const root = __q('.wva-root');
    const field = buildWaveArcs(root, {
      backgroundColor: 'transparent',
      lineColor: '#eef0f2',
      lineWidth: 1.5,
      lineCount: 76,
      glow: 10,
      speed: 6,
      tilt: 0,
      interactive: true
    });

    return () => field.destroy();
  }, []);

  return (
    <div ref={__root} className="wva-export-host">
      <div className="wva-frame" style={{ '--wva-width': '1280px', '--wva-height': '720px', '--wva-bg': 'transparent' }}>
        <div className="wva-root" aria-hidden="true">
          <canvas className="wva-canvas"></canvas>
        </div>
      </div>
    </div>
  );
}

