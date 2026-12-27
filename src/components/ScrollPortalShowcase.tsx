import React, { useEffect, useRef } from 'react';
import { ArrowLeft, ExternalLink } from 'lucide-react';
import './ScrollPortalShowcase.css';

export interface ScrollPortalSlide {
  id: string;
  tag: string;
  title: string;
  desc: string;
  stack: string[];
  url?: string;
  urlLabel?: string;
  image: string;
  bg: string;
  accent: string;
  glow: string;
  glowSoft: string;
  metric: string;
  metricSub: string;
}

interface ScrollPortalShowcaseProps {
  heading: string;
  slides: ScrollPortalSlide[];
  onClose: () => void;
}

const clamp = (v: number, min = 0, max = 1) => Math.min(max, Math.max(min, v));
const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

/**
 * 1:1 exact port of scroll.html pinned smooth-damped scroll engine.
 * Used identically across UI/UX Design, Web Development, and AI & Automation doors!
 */
export const ScrollPortalShowcase: React.FC<ScrollPortalShowcaseProps> = ({
  heading,
  slides,
  onClose,
}) => {
  const overlayRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const counterRef = useRef<HTMLSpanElement | null>(null);
  const dotRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const slideRefs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const overlay = overlayRef.current;
    const track = trackRef.current;
    const stage = stageRef.current;
    if (!overlay || !track || !stage || !slides.length) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    let targetProgress = 0;
    let smoothProgress = 0;
    let rafId = 0;

    const readScrollTarget = () => {
      const scrollable = Math.max(1, track.offsetHeight - overlay.clientHeight);
      targetProgress = clamp(overlay.scrollTop / scrollable);
    };

    const render = (progress: number) => {
      stage.style.setProperty('--progress', progress.toFixed(4));

      const count = slides.length;
      const slice = 1 / count;
      const activeIdx = Math.min(count - 1, Math.floor(progress * count));
      const active = slides[activeIdx];

      stage.style.setProperty('--portal-bg', active.bg);
      stage.style.setProperty('--portal-accent', active.accent);
      stage.style.setProperty('--portal-glow', active.glow);
      stage.style.setProperty('--portal-glow-soft', active.glowSoft);

      if (counterRef.current) {
        counterRef.current.textContent = `${String(activeIdx + 1).padStart(2, '0')} / ${String(
          count
        ).padStart(2, '0')}`;
      }

      dotRefs.current.forEach((dot, i) => {
        dot?.classList.toggle('is-active', i === activeIdx);
      });

      slideRefs.current.forEach((slide, i) => {
        if (!slide) return;
        const start = i * slice;
        const local = clamp((progress - start) / slice);
        const started = progress >= start || i === 0;
        const finished = progress > start + slice && i < count - 1;

        const enter = i === 0 ? 1 : easeOutCubic(clamp(local / 0.3));
        const exit = i === count - 1 ? 0 : easeOutCubic(clamp((local - 0.78) / 0.22));

        const scale = 0.92 + 0.08 * enter - 0.05 * exit;
        const opacity = finished ? 0 : started ? enter * (1 - 0.72 * exit) : 0;
        const insetTop = i === 0 ? 0 : (1 - enter) * 12;

        slide.style.zIndex = String(i + 1);
        slide.style.opacity = opacity.toFixed(3);
        slide.style.transform = `scale(${scale.toFixed(4)})`;
        slide.style.clipPath = `inset(${insetTop.toFixed(2)}% 0% 0% 0% round 22px)`;
        slide.classList.toggle('is-active', i === activeIdx);

        const drift = local - 0.5;
        const wm = slide.querySelector<HTMLElement>('.sps-watermark');
        const cp = slide.querySelector<HTMLElement>('.sps-copy');
        const bg = slide.querySelector<HTMLElement>('.sps-layer-bg');
        const fg = slide.querySelector<HTMLElement>('.sps-layer-fg');
        if (wm) wm.style.transform = `translateY(${(drift * 48).toFixed(1)}px)`;
        if (cp) cp.style.transform = `translateY(${(-drift * 22).toFixed(1)}px)`;
        if (bg) bg.style.transform = `translateY(${(-drift * 44).toFixed(1)}px)`;
        if (fg) fg.style.transform = `translateY(${(-drift * 92).toFixed(1)}px)`;
      });
    };

    const tick = () => {
      smoothProgress += (targetProgress - smoothProgress) * 0.11;
      if (Math.abs(targetProgress - smoothProgress) < 0.0002) {
        smoothProgress = targetProgress;
        render(smoothProgress);
        rafId = 0;
        return;
      }
      render(smoothProgress);
      rafId = requestAnimationFrame(tick);
    };

    const onScroll = () => {
      if (reduced) return;
      readScrollTarget();
      if (!rafId) rafId = requestAnimationFrame(tick);
    };

    if (!reduced) {
      readScrollTarget();
      smoothProgress = targetProgress;
      render(smoothProgress);
      overlay.addEventListener('scroll', onScroll, { passive: true });
      window.addEventListener('resize', onScroll);
    }

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);

    return () => {
      document.body.style.overflow = prevOverflow;
      if (rafId) cancelAnimationFrame(rafId);
      overlay.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      window.removeEventListener('keydown', onKey);
    };
  }, [slides, onClose]);

  const jumpToSlide = (idx: number) => {
    const overlay = overlayRef.current;
    const track = trackRef.current;
    if (!overlay || !track) return;
    const scrollable = Math.max(1, track.offsetHeight - overlay.clientHeight);
    const ratio = (idx + 0.45) / slides.length;
    overlay.scrollTo({ top: scrollable * ratio, behavior: 'smooth' });
  };

  return (
    <div ref={overlayRef} className="sps-overlay" role="dialog" aria-label={heading}>
      <section
        ref={trackRef}
        className="sps-track"
        style={{ height: `${Math.max(240, slides.length * 115)}vh` }}
      >
        <div ref={stageRef} className="sps-stage">
          <div className="sps-progress" />

          <div className="sps-hud">
            <button type="button" onClick={onClose} className="sps-hud-btn">
              <ArrowLeft className="w-3.5 h-3.5" /> Back to doors
            </button>
            <span className="hidden sm:inline font-mono text-[11px] uppercase tracking-[0.16em] text-white/75">
              {heading}
            </span>
            <span ref={counterRef} className="sps-counter">
              01 / {String(slides.length).padStart(2, '0')}
            </span>
          </div>

          <nav className="sps-dots" aria-label="Showcase chapters">
            {slides.map((s, i) => (
              <button
                key={s.id}
                ref={(el) => {
                  dotRefs.current[i] = el;
                }}
                type="button"
                aria-label={`Jump to ${s.title}`}
                className={`sps-dot${i === 0 ? ' is-active' : ''}`}
                onClick={() => jumpToSlide(i)}
              />
            ))}
          </nav>

          {slides.map((s, i) => (
            <article
              key={s.id}
              ref={(el) => {
                slideRefs.current[i] = el;
              }}
              className={`sps-slide${i === 0 ? ' is-active' : ''}`}
            >
              <div className="sps-watermark">{String(i + 1).padStart(2, '0')}</div>
              <div className="sps-copy">
                <span className="sps-tag">{s.tag}</span>
                <h2 className="sps-title">{s.title}</h2>
                <p className="sps-desc">{s.desc}</p>
                <div className="sps-stack">
                  {s.stack.slice(0, 4).map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
                {s.url && (
                  <a href={s.url} target="_blank" rel="noreferrer" className="sps-cta">
                    {s.urlLabel || 'Visit Live Site'} <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
              <div className="sps-visual">
                <div className="sps-layer-bg">
                  <div className="sps-browser-bar">
                    <div className="sps-browser-dots">
                      <span />
                      <span />
                      <span />
                    </div>
                    <span className="sps-browser-url">
                      {s.url ? s.url.replace(/^https?:\/\//, '') : s.title.toLowerCase()}
                    </span>
                  </div>
                  <div className="sps-preview">
                    <img src={s.image} alt={`${s.title} screenshot`} loading="eager" />
                  </div>
                </div>
                <div className="sps-layer-fg">
                  <strong>{s.metric}</strong>
                  <small>{s.metricSub}</small>
                </div>
              </div>
            </article>
          ))}

          <div className="sps-scroll-hint">Scroll to explore ↓</div>
        </div>
      </section>
    </div>
  );
};

export default ScrollPortalShowcase;
