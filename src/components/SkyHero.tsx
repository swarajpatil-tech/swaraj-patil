import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';

/**
 * Scroll-driven Day → Dusk → Night crimson mountain sky stage
 * Reverse-engineered from porfoliorx.vercel.app (#top / .sky)
 */
export const SkyHero: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [p, setP] = useState(0); // 0 = day, 0.5 = dusk, 1 = night

  useEffect(() => {
    const onScroll = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const scrollable = el.offsetHeight - window.innerHeight;
      if (scrollable <= 0) return;
      const progress = Math.min(1, Math.max(0, -rect.top / scrollable));
      setP(progress);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  // Deterministic twinkling starfield
  const stars = useMemo(
    () =>
      Array.from({ length: 48 }, (_, i) => ({
        left: `${(i * 37.3) % 100}%`,
        top: `${(i * 23.7) % 62}%`,
        size: i % 5 === 0 ? 2.8 : i % 3 === 0 ? 2 : 1.4,
        dur: `${2.2 + (i % 4) * 0.7}s`,
        delay: `${(i % 7) * 0.4}s`,
      })),
    []
  );

  const dayOpacity = Math.max(0, 1 - p * 2.1);
  const duskOpacity = p < 0.5 ? Math.min(1, p * 2.2) : Math.max(0, 1 - (p - 0.5) * 2.2);
  const nightOpacity = Math.min(1, Math.max(0, (p - 0.42) * 1.9));
  const showNightCopy = p > 0.56;

  // Sun sets down, moon rises up
  const sunY = 18 + p * 68;
  const moonY = 92 - Math.max(0, p - 0.35) * 112;

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative w-full h-[250vh]"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden flex flex-col justify-center">
        {/* SKY LAYER 1: Day Crimson */}
        <div
          className="absolute inset-0 transition-opacity duration-150"
          style={{
            opacity: dayOpacity,
            background:
              'radial-gradient(circle at 72% 28%, #ff6b57 0%, #ef3a41 36%, #e3141e 72%, #b70f18 100%)',
          }}
        />

        {/* SKY LAYER 2: Dusk Sunset */}
        <div
          className="absolute inset-0 transition-opacity duration-150"
          style={{
            opacity: duskOpacity,
            background:
              'linear-gradient(180deg, #2c0f3f 0%, #8e1838 38%, #e2453a 70%, #f6873f 100%)',
          }}
        />

        {/* SKY LAYER 3: Deep Starry Night */}
        <div
          className="absolute inset-0 transition-opacity duration-150"
          style={{
            opacity: nightOpacity,
            background:
              'linear-gradient(180deg, #07070d 0%, #0d0c22 48%, #1c1a44 100%)',
          }}
        />

        {/* Twinkling Stars */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{ opacity: nightOpacity }}
        >
          {stars.map((s, i) => (
            <span
              key={i}
              className="absolute rounded-full bg-white star-twinkle"
              style={
                {
                  left: s.left,
                  top: s.top,
                  width: s.size,
                  height: s.size,
                  '--dur': s.dur,
                  '--delay': s.delay,
                } as React.CSSProperties
              }
            />
          ))}
        </div>

        {/* Glowing Sun Disc */}
        <div
          className="pointer-events-none absolute right-[14%] w-28 h-28 sm:w-40 sm:h-40 rounded-full"
          style={{
            top: `${sunY}%`,
            opacity: Math.max(0, 1 - nightOpacity * 1.4),
            background:
              'radial-gradient(circle, #fff8dc 0%, #ffd27a 42%, rgba(255,140,82,0.35) 75%, transparent 100%)',
            boxShadow: '0 0 90px 26px rgba(255, 200, 120, 0.35)',
          }}
        />

        {/* Cratered Full Moon */}
        <div
          className="pointer-events-none absolute right-[16%] w-24 h-24 sm:w-32 sm:h-32 rounded-full"
          style={{
            top: `${moonY}%`,
            opacity: nightOpacity,
            background:
              'radial-gradient(circle at 35% 32%, #ffffff 0%, #f3efe2 55%, #cfc9b6 100%)',
            boxShadow: '0 0 80px 20px rgba(243, 239, 226, 0.25)',
          }}
        >
          <span className="absolute top-[26%] left-[22%] w-4 h-4 rounded-full bg-black/10" />
          <span className="absolute top-[52%] left-[55%] w-6 h-6 rounded-full bg-black/10" />
          <span className="absolute top-[64%] left-[28%] w-3 h-3 rounded-full bg-black/10" />
        </div>

        {/* Soft Clouds (Day/Dusk) */}
        <svg
          className="pointer-events-none absolute top-[18%] left-0 w-full h-36 opacity-25"
          style={{ opacity: dayOpacity * 0.35, transform: `translateX(${p * -45}px)` }}
          viewBox="0 0 1200 120"
          fill="white"
        >
          <ellipse cx="180" cy="60" rx="110" ry="22" />
          <ellipse cx="240" cy="48" rx="68" ry="20" />
          <ellipse cx="760" cy="44" rx="95" ry="18" />
          <ellipse cx="820" cy="36" rx="55" ry="16" />
        </svg>

        {/* Hero Copy (Cross-fades Day -> Night!) */}
        <div className="relative z-20 max-w-[1180px] mx-auto px-6 sm:px-10 w-full -mt-24 sm:-mt-28">
          <div
            className={`transition-all duration-500 ${
              showNightCopy ? 'opacity-0 -translate-y-6 pointer-events-none absolute' : 'opacity-100 translate-y-0'
            }`}
          >
            <p className="text-sm sm:text-base font-semibold tracking-wide text-white/90 mb-3">
              Hi, I’m Swaraj
            </p>
            <h1 className="font-black text-white tracking-[-0.045em] leading-[0.94] text-[clamp(2.9rem,7.8vw,6.4rem)] max-w-4xl">
              Web Developer
              <br />
              &amp; UI/UX Designer
            </h1>
            <p className="mt-5 text-base sm:text-lg text-white/88 max-w-xl leading-relaxed font-medium">
              16-year-old self-taught developer &amp; AI builder from Nashik crafting fast,
              high-converting websites, dashboards, and automated digital systems.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#work"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white text-[#e3141e] font-bold text-sm shadow-xl hover:scale-[1.03] transition-transform"
              >
                View my work
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white/15 hover:bg-white/25 backdrop-blur-md border border-white/35 text-white font-semibold text-sm transition-colors"
              >
                Contact me
              </a>
            </div>
          </div>

          <div
            className={`transition-all duration-500 ${
              showNightCopy ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6 pointer-events-none absolute'
            }`}
          >
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#ffd27a] mb-3">
              ● After Hours · Nashik, India
            </p>
            <h2 className="font-black text-white tracking-[-0.045em] leading-[0.95] text-[clamp(2.6rem,7vw,5.6rem)] max-w-3xl">
              Still building
              <br />
              after dark.
            </h2>
            <p className="mt-4 text-base sm:text-lg text-white/80 max-w-lg leading-relaxed">
              Designing AI-powered websites, 3D experiments, and business automations — one
              focused build at a time.
            </p>
            <a
              href="#about"
              className="mt-7 inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#e3141e] hover:bg-[#ef3a41] text-white font-bold text-sm shadow-xl transition-all hover:scale-[1.03]"
            >
              See what I do <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Layered Mountain Ridge Silhouettes + Lone Hiker + Wavy Paper Horizon */}
        <svg
          className="pointer-events-none absolute bottom-0 inset-x-0 w-full h-[38vh] min-h-[210px]"
          viewBox="0 0 1440 320"
          preserveAspectRatio="none"
        >
          {/* Back Mountain Ridge */}
          <path
            d="M0,175 Q210,115 410,168 T880,140 T1240,170 L1440,145 L1440,320 L0,320 Z"
            fill={nightOpacity > 0.5 ? '#161433' : '#c00f18'}
            style={{
              transform: `translateY(${p * 12}px)`,
              transition: 'fill 0.3s ease',
            }}
          />
          {/* Mid Ridge */}
          <path
            d="M0,215 Q260,158 540,210 T1060,182 T1440,215 L1440,320 L0,320 Z"
            fill={nightOpacity > 0.5 ? '#0e0d22' : '#960a12'}
            style={{
              transform: `translateY(${p * 6}px)`,
              transition: 'fill 0.3s ease',
            }}
          />
          {/* Lone Hiker Silhouette on Ridge + Night Headlamp Beam */}
          <g transform="translate(1045, 165)">
            {nightOpacity > 0.35 && (
              <polygon
                points="10,7 145,-28 145,26"
                fill="rgba(255, 226, 138, 0.25)"
                style={{ opacity: nightOpacity }}
              />
            )}
            <circle cx="8" cy="6" r="4" fill={nightOpacity > 0.5 ? '#05050b' : '#5f060b'} />
            <path
              d="M4,11 L12,11 L14,25 L10,25 L9,19 L7,19 L6,25 L2,25 Z"
              fill={nightOpacity > 0.5 ? '#05050b' : '#5f060b'}
            />
            <line
              x1="12"
              y1="14"
              x2="18"
              y2="25"
              stroke={nightOpacity > 0.5 ? '#05050b' : '#5f060b'}
              strokeWidth="2"
            />
          </g>
          {/* Foreground Wavy Cream / Dark Paper Transition */}
          <path
            d="M0,262 C260,222 520,295 820,252 C1080,216 1280,275 1440,248 L1440,320 L0,320 Z"
            fill="var(--paper)"
          />
        </svg>

        {/* Scroll Cue Line */}
        <div
          className="absolute bottom-6 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center gap-2 transition-opacity duration-300"
          style={{ opacity: p > 0.78 ? 0 : 1 }}
        >
          <span className="font-mono text-[10px] tracking-[0.26em] uppercase text-[var(--ink-soft)]">
            Scroll
          </span>
          <span className="w-[2px] h-7 rounded-full bg-[#e3141e]/75 animate-bounce" />
        </div>
      </div>
    </section>
  );
};
