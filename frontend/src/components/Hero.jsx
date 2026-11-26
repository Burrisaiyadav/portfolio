import React, { useEffect, useRef } from 'react';
import { personalInfo } from '../data/portfolioData';
import { downloadResumePDF } from '../utils/downloadResume';
import { BrandLogo } from './Icons';

/**
 * Hero — Tharsis Mars Porthole layout
 * Full-viewport dark cabin with panoramic window showing Mars.
 * Layout, motion and media match the Tharsis Hero template exactly;
 * copy is replaced with portfolio information.
 *
 * Assets live in /public/tharsis/ (served at /tharsis/ by Vite).
 */
export default function Hero({ onOpenContact, onOpenResume }) {
  const heroRef    = useRef(null);
  const videoRef   = useRef(null);
  const mediaRef   = useRef(null);
  const stageRef   = useRef(null);
  const introRef   = useRef(null);
  const footerRef  = useRef(null);
  const titleRef   = useRef(null);
  const altRef     = useRef(null);
  const velRef     = useRef(null);

  useEffect(() => {
    const hero    = heroRef.current;
    const video   = videoRef.current;
    const media   = mediaRef.current;
    const stage   = stageRef.current;
    const intro   = introRef.current;
    const footer  = footerRef.current;
    const title   = titleRef.current;
    if (!hero || !video || !media || !stage || !intro || !footer || !title) return;

    const reduce   = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const portrait = matchMedia('(max-aspect-ratio: 1/1)');

    // ── Entrance ─────────────────────────────────────────────────────
    requestAnimationFrame(() => hero.classList.add('th-ready'));

    // ── Video source (orientation-aware) ────────────────────────────
    let current = '';
    const pick = () => {
      const src = portrait.matches
        ? '/tharsis/mars-orbit-portrait.mp4'
        : '/tharsis/mars-orbit.mp4';
      if (src === current) return;
      current = src;
      video.classList.remove('th-playing');
      video.src = src;
      if (!reduce) video.play().catch(() => {});
    };
    video.addEventListener('playing', () => {
      video.classList.add('th-playing');
      hero.classList.add('th-live');
    });
    video.playbackRate = 1;
    portrait.addEventListener('change', pick);
    pick();
    if (reduce) hero.classList.add('th-live');

    // ── Pause when off-screen ────────────────────────────────────────
    const io = new IntersectionObserver(([e]) => {
      if (reduce) return;
      e.isIntersecting ? video.play().catch(() => {}) : video.pause();
    });
    io.observe(hero);

    // ── Pointer parallax ────────────────────────────────────────────
    let onMove, onLeave;
    if (!reduce && matchMedia('(pointer: fine)').matches) {
      onMove = (e) => {
        const x = e.clientX / innerWidth  - 0.5;
        const y = e.clientY / innerHeight - 0.5;
        media.style.setProperty('--px', (-x * 22).toFixed(2) + 'px');
        media.style.setProperty('--py', (-y * 12).toFixed(2) + 'px');
      };
      onLeave = () => {
        media.style.setProperty('--px', '0px');
        media.style.setProperty('--py', '0px');
      };
      hero.addEventListener('pointermove', onMove);
      hero.addEventListener('pointerleave', onLeave);
    }

    // ── Telemetry drift ─────────────────────────────────────────────
    let timer;
    const altEl = altRef.current;
    const velEl = velRef.current;
    if (altEl && !reduce) {
      let t = 0;
      timer = setInterval(() => {
        t += 1;
        altEl.textContent = (412 + Math.sin(t / 9) * 0.6 + Math.sin(t / 3.1) * 0.08).toFixed(1);
        velEl.textContent = (3.412 - Math.sin(t / 9) * 0.0021).toFixed(3);
      }, 1000);
    }

    // ── Layout guard ─────────────────────────────────────────────────
    const ART = {
      landscape: { ratio: 1672 / 941, ceiling: 0.36, window: 0.79, minTitle: 40 },
      portrait:  { ratio: 941 / 1672, ceiling: 0.14, window: 0.79, minTitle: 28 },
    };
    const GAP_TOP = 12, GAP_BOTTOM = 10;

    const reset = () => {
      stage.classList.remove('th-fit');
      stage.style.width = stage.style.top = stage.style.bottom = stage.style.transform = '';
    };
    const place = (art, apply) => {
      reset();
      const st  = stage.getBoundingClientRect();
      const top = intro.getBoundingClientRect().bottom + GAP_TOP;
      const bot = footer.getBoundingClientRect().top   - GAP_BOTTOM;
      if (st.top + st.height * art.ceiling >= top && st.top + st.height * art.window <= bot) return Infinity;
      const h = Math.min(st.height, (bot - top) / (art.window - art.ceiling));
      if (apply) {
        stage.style.width     = (h * art.ratio).toFixed(1) + 'px';
        stage.style.bottom    = 'auto';
        stage.style.top       = (top - h * art.ceiling).toFixed(1) + 'px';
        stage.style.transform = 'translateX(-50%)';
        stage.classList.toggle('th-fit', h < st.height - 1);
      }
      return h / st.height;
    };
    const fit = () => {
      title.style.fontSize = '';
      reset();
      const art = portrait.matches ? ART.portrait : ART.landscape;
      const css = parseFloat(getComputedStyle(title).fontSize);
      for (const size of [css, Math.max(art.minTitle, css * 0.82), art.minTitle]) {
        title.style.fontSize = size === css ? '' : size + 'px';
        const keep = place(art, false);
        if (keep === Infinity) return;
        if (keep >= 0.82 || size === art.minTitle) { place(art, true); return; }
      }
    };
    fit();
    window.addEventListener('resize', fit);
    portrait.addEventListener('change', fit);
    if (document.fonts) document.fonts.ready.then(fit);

    return () => {
      io.disconnect();
      clearInterval(timer);
      window.removeEventListener('resize', fit);
      portrait.removeEventListener('change', fit);
      portrait.removeEventListener('change', pick);
      if (onMove)  hero.removeEventListener('pointermove', onMove);
      if (onLeave) hero.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  return (
    <section id="overview" className="th-hero" ref={heroRef}>

      {/* ── Mars stage: cabin art + window + spill ── */}
      <div className="th-stage" ref={stageRef} aria-hidden="true">
        <div className="th-view">
          <div className="th-view-media" ref={mediaRef} id="th-viewMedia">
            <picture>
              <source media="(max-aspect-ratio: 1/1)" srcSet="/tharsis/mars-poster-mobile.jpg" />
              <img src="/tharsis/mars-poster.jpg" alt="" decoding="async" />
            </picture>
            <video
              ref={videoRef}
              muted
              playsInline
              loop
              preload="auto"
              disablePictureInPicture
              aria-hidden="true"
            />
          </div>
          <div className="th-view-glass" />
        </div>
        <div className="th-spill" />
        <picture>
          <source media="(max-aspect-ratio: 1/1)" srcSet="/tharsis/cabin-mobile.webp" />
          <img
            className="th-cabin"
            src="/tharsis/cabin-desktop.webp"
            alt=""
            decoding="async"
            fetchPriority="high"
          />
        </picture>
      </div>

      {/* ── Gradient scrims ── */}
      <div className="th-scrim" />

      {/* ── UI chrome ── */}
      <div className="th-chrome">

        {/* Nav */}
        <header className="th-nav th-rise" style={{ '--i': 0 }}>
          <a className="th-brand" href="#overview" aria-label="Portfolio home">
            <BrandLogo size={22} />
            <span className="th-brand-name">VISHNU SAI</span>
          </a>

          <nav className="th-links" aria-label="Primary">
            <a href="#overview">Overview</a>
            <a href="#intelligence">Intelligence</a>
            <a href="#projects">Projects</a>
            <a href="#skills">Skills</a>
          </nav>

          <button className="th-btn th-btn--outline th-nav-cta" onClick={onOpenContact}>
            Get in touch
          </button>
        </header>

        {/* Headline */}
        <section className="th-intro" ref={introRef} aria-labelledby="th-title">
          <p className="th-eyebrow th-rise" style={{ '--i': 1 }}>
            <span className="th-dot" aria-hidden="true" />
            Software Engineer · AI &amp; Data Science · Available Now
          </p>
          <h1 id="th-title" className="th-rise" ref={titleRef} style={{ '--i': 2 }}>
            Bring intelligent systems <em>into clear focus.</em>
          </h1>
        </section>

        {/* Bottom bar */}
        <footer className="th-bottom th-rise" ref={footerRef} style={{ '--i': 3 }}>
          <div className="th-corner th-corner--left">
            <strong>Built to perform.</strong>
            <p className="th-lede">
              {personalInfo.name} — co-founder at Artikin, full-stack AI engineer. NLP, computer vision &amp; high-throughput microservices.
            </p>
          </div>

          <div className="th-actions">
            <button className="th-btn th-btn--solid" onClick={onOpenContact}>
              Let's work together <span className="th-arrow" aria-hidden="true">→</span>
            </button>
            <button className="th-btn th-btn--outline" onClick={onOpenResume}>
              View Resume
            </button>
          </div>

          <div className="th-corner th-corner--right">
            <strong>Vishnu Sai</strong>
            <span>{personalInfo.email}</span>
          </div>

          <div className="th-legal">
            <span>Hyderabad · India</span>
            <div className="th-telemetry" aria-label="Live telemetry">
              <span>Alt <b ref={altRef}>412.0</b> km</span>
              <span>Vel <b ref={velRef}>3.412</b> km/s</span>
              <span>Over <b>Valles Marineris</b></span>
            </div>
            <span>© {new Date().getFullYear()} {personalInfo.name}. All rights reserved.</span>
          </div>
        </footer>

      </div>
    </section>
  );
}
