import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { MagneticButton } from './MagneticButton';

/**
 * "Sahyadri Sessions" Scroll-Pinned Hero (300vh)
 * Sunset saffron-coral → Indigo night with teal/plum parallax hills,
 * clouds, birds, walking figure with guitar case, twinkling stars,
 * drifting fireflies, and a flickering campfire lighting up at night!
 */
export const SahyadriHero: React.FC = () => {
  const ref = useRef<HTMLElement>(null);
  const [p, setP] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const total = el.offsetHeight - window.innerHeight;
      if (total <= 0) return;
      setP(Math.min(1, Math.max(0, -rect.top / total)));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const stars = useMemo(
    () =>
      Array.from({ length: 52 }, (_, i) => ({
        left: `${(i * 31.7) % 100}%`,
        top: `${(i * 19.1) % 58}%`,
        size: i % 5 === 0 ? 3 : i % 3 === 0 ? 2 : 1.4,
        dur: `${2.2 + (i % 4) * 0.65}s`,
        delay: `${(i % 7) * 0.35}s`,
      })),
    []
  );

  const fireflies = useMemo(
    () =>
      Array.from({ length: 14 }, (_, i) => ({
        left: `${12 + ((i * 17.3) % 76)}%`,
        bottom: `${10 + ((i * 7.7) % 24)}%`,
        dur: `${4.2 + (i % 3) * 1.1}s`,
        delay: `${i * 0.3}s`,
      })),
    []
  );

  const nightFactor = Math.min(1, Math.max(0, (p - 0.18) / 0.68));
  const campfireOn = Math.min(1, Math.max(0, (p - 0.45) / 0.35));

  const sunTop = 20 + p * 62;
  const moonTop = 86 - nightFactor * 66;
  const walkerX = 12 + p * 48; // % across screen

  // 3-beat headline logic
  const beat = p < 0.34 ? 1 : p < 0.68 ? 2 : 3;

  return (
    <section id="top" ref={ref} className="relative w-full h-[290vh]">
      <div className="sticky top-0 h-screen w-full overflow-hidden flex flex-col justify-center">
        {/* Sunset Saffron-Coral Sky */}
        <div
          className="absolute inset-0"
          style={{
            opacity: 1 - nightFactor,
            background:
              'linear-gradient(180deg, #f59e0b 0%, #fb923c 28%, #fb7185 62%, #7e2249 100%)',
          }}
        />
        {/* Indigo Night Sky */}
        <div
          className="absolute inset-0"
          style={{
            opacity: nightFactor,
            background:
              'linear-gradient(180deg, #06081a 0%, #0e1436 48%, #16244b 82%, #0d3b44 100%)',
          }}
        />

        {/* Stars */}
        <div className="pointer-events-none absolute inset-0" style={{ opacity: nightFactor }}>
          {stars.map((s, i) => (
            <span
              key={i}
              className="absolute rounded-full bg-[#f8fafc] twinkle"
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

        {/* Sun */}
        <div
          className="pointer-events-none absolute right-[15%] w-28 h-28 sm:w-44 sm:h-44 rounded-full"
          style={{
            top: `${sunTop}%`,
            opacity: Math.max(0, 1 - nightFactor * 1.35),
            background:
              'radial-gradient(circle, #fffbeb 0%, #fde68a 40%, rgba(251,146,60,0.4) 72%, transparent 100%)',
            boxShadow: '0 0 110px 30px rgba(254, 215, 170, 0.45)',
          }}
        />

        {/* Moon */}
        <div
          className="pointer-events-none absolute right-[15%] w-24 h-24 sm:w-32 sm:h-32 rounded-full"
          style={{
            top: `${moonTop}%`,
            opacity: nightFactor,
            background: 'radial-gradient(circle at 35% 32%, #ffffff 0%, #f3efe2 56%, #cbd5e1 100%)',
            boxShadow: '0 0 85px 22px rgba(243, 239, 226, 0.25)',
          }}
        >
          <span className="absolute top-[25%] left-[24%] w-4 h-4 rounded-full bg-slate-900/10" />
          <span className="absolute top-[54%] left-[56%] w-5 h-5 rounded-full bg-slate-900/10" />
        </div>

        {/* Drifting Clouds */}
        <svg
          viewBox="0 0 1440 160"
          className="pointer-events-none absolute top-[14%] left-0 w-full h-36"
          style={{
            opacity: (1 - nightFactor * 0.72) * 0.38,
            transform: `translateX(${p * -70}px)`,
          }}
          fill="white"
        >
          <ellipse cx="220" cy="65" rx="110" ry="22" />
          <ellipse cx="290" cy="52" rx="70" ry="18" />
          <ellipse cx="780" cy="48" rx="100" ry="18" />
          <ellipse cx="1180" cy="82" rx="125" ry="24" />
        </svg>

        {/* Flying Birds (Sunset) */}
        <svg
          viewBox="0 0 220 70"
          className="pointer-events-none absolute top-[24%] left-[12%] w-44 h-16"
          style={{
            opacity: Math.max(0, 1 - nightFactor * 1.5),
            transform: `translate(${p * 180}px, ${p * -40}px)`,
          }}
          fill="none"
          stroke="#3b1638"
          strokeWidth="2.4"
          strokeLinecap="round"
        >
          <path d="M10,35 Q20,23 30,35 Q40,23 50,35" />
          <path d="M72,22 Q80,12 88,22 Q96,12 104,22" />
          <path d="M138,44 Q146,35 154,44 Q162,35 170,44" />
        </svg>

        {/* Fireflies glowing at Night */}
        <div className="pointer-events-none absolute inset-0" style={{ opacity: campfireOn }}>
          {fireflies.map((f, i) => (
            <span
              key={i}
              className="absolute w-1.5 h-1.5 rounded-full bg-amber-300 shadow-[0_0_12px_3px_rgba(251,191,36,0.75)] firefly"
              style={
                {
                  left: f.left,
                  bottom: f.bottom,
                  '--dur': f.dur,
                  '--delay': f.delay,
                } as React.CSSProperties
              }
            />
          ))}
        </div>

        {/* 3-Beat Hero Copy */}
        <div className="relative z-20 max-w-[1180px] mx-auto px-5 sm:px-8 w-full -mt-24 sm:-mt-28 min-h-[240px]">
          {/* Beat 1 */}
          <div
            className={`transition-all duration-500 ${
              beat === 1 ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-6 pointer-events-none absolute inset-x-5 sm:inset-x-8 top-0'
            }`}
          >
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/15 backdrop-blur border border-white/25 font-mono text-[11px] uppercase tracking-[0.18em] text-white mb-4">
              Sahyadri Sessions · Nashik
            </span>
            <h1 className="font-head font-extrabold text-white tracking-[-0.04em] leading-[0.95] text-[clamp(3rem,8.4vw,6.8rem)]">
              Hi, I’m <span className="text-[#fde68a]">Swaraj</span>
            </h1>
            <p className="mt-4 text-lg sm:text-2xl font-medium text-white/90 max-w-xl">
              Web developer and UI/UX designer.
            </p>
          </div>

          {/* Beat 2 */}
          <div
            className={`transition-all duration-500 ${
              beat === 2 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6 pointer-events-none absolute inset-x-5 sm:inset-x-8 top-0'
            }`}
          >
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-black/25 backdrop-blur border border-white/20 font-mono text-[11px] uppercase tracking-[0.18em] text-amber-200 mb-4">
              Code × Guitar × AI
            </span>
            <h2 className="font-head font-extrabold text-white tracking-[-0.04em] leading-[0.96] text-[clamp(2.5rem,7.2vw,5.8rem)] max-w-4xl">
              I build sites that get you <span className="text-[#fb923c]">noticed.</span>
            </h2>
          </div>

          {/* Beat 3 */}
          <div
            className={`transition-all duration-500 ${
              beat === 3 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6 pointer-events-none absolute inset-x-5 sm:inset-x-8 top-0'
            }`}
          >
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 backdrop-blur border border-white/20 font-mono text-[11px] uppercase tracking-[0.18em] text-teal-300 mb-4">
              ● Available for freelance
            </span>
            <h2 className="font-head font-extrabold text-white tracking-[-0.04em] leading-[0.95] text-[clamp(2.8rem,7.8vw,6.2rem)]">
              Let’s build <span className="text-[#2dd4bf]">yours.</span>
            </h2>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <MagneticButton
                href="#projects"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white text-[#1d1020] font-bold text-sm shadow-xl hover:scale-[1.03] active:scale-95 transition-all"
              >
                View work <ArrowRight className="w-4 h-4" />
              </MagneticButton>
              <MagneticButton
                href={PROFILE.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#ea580c] hover:bg-[#f97316] text-white font-bold text-sm shadow-xl shadow-orange-600/30 active:scale-95 transition-all"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp me
              </MagneticButton>
            </div>
          </div>
        </div>

        {/* Layered Parallax Sahyadri Hills + Walking Figure with Guitar Case + Campfire */}
        <svg
          viewBox="0 0 1440 340"
          preserveAspectRatio="none"
          className="pointer-events-none absolute bottom-0 inset-x-0 w-full h-[40vh] min-h-[230px]"
        >
          {/* Far Hill Layer */}
          <path
            d="M0,180 Q180,95 360,155 T760,125 T1140,160 T1440,130 L1440,340 L0,340 Z"
            fill={nightFactor > 0.5 ? '#0f3d47' : '#6d254f'}
            style={{
              transform: `translateY(${p * 18}px)`,
              transition: 'fill 0.4s ease',
            }}
          />
          {/* Mid Hill Layer */}
          <path
            d="M0,220 Q240,145 500,205 T980,175 T1440,210 L1440,340 L0,340 Z"
            fill={nightFactor > 0.5 ? '#092a32' : '#3b1638'}
            style={{
              transform: `translateY(${p * 8}px)`,
              transition: 'fill 0.4s ease',
            }}
          />

          {/* Warm Campfire Glow at Night */}
          <g transform="translate(1090, 212)" style={{ opacity: campfireOn }}>
            <circle cx="0" cy="0" r="95" fill="rgba(251, 146, 60, 0.24)" />
            <circle cx="0" cy="0" r="46" fill="rgba(251, 191, 36, 0.34)" />
            {/* Logs */}
            <rect x="-15" y="10" width="30" height="5" rx="2" fill="#451a03" transform="rotate(-14 0 12)" />
            <rect x="-15" y="10" width="30" height="5" rx="2" fill="#451a03" transform="rotate(14 0 12)" />
            {/* Flickering flame */}
            <path
              className="campfire-flame"
              d="M0,-24 C10,-8 14,2 8,12 C4,16 -4,16 -8,12 C-14,2 -10,-8 0,-24 Z"
              fill="#fb923c"
            />
            <path
              className="campfire-flame"
              d="M0,-12 C5,-3 7,3 4,9 C2,11 -2,11 -4,9 C-7,3 -5,-3 0,-12 Z"
              fill="#fde047"
            />
          </g>

          {/* Small Walking Figure with Guitar Case */}
          <g
            transform={`translate(${(walkerX / 100) * 1440}, 182)`}
            className="walk-bob"
          >
            {/* Guitar case slung on back */}
            <ellipse
              cx="-9"
              cy="22"
              rx="6.5"
              ry="13"
              transform="rotate(-18 -9 22)"
              fill="#7c2d12"
              stroke="#fde68a"
              strokeWidth="1"
            />
            <rect x="-13" y="4" width="3.5" height="12" transform="rotate(-18 -11 10)" fill="#431407" />
            {/* Head */}
            <circle cx="2" cy="8" r="5" fill="#130816" />
            {/* Body */}
            <path d="M-3,14 L7,14 L9,32 L4,32 L2,24 L0,32 L-5,32 Z" fill="#130816" />
          </g>

          {/* Foreground Ridge transitioning smoothly into var(--bg) */}
          <path
            d="M0,268 C260,224 540,298 840,256 C1100,218 1280,272 1440,248 L1440,340 L0,340 Z"
            fill="var(--bg)"
          />
        </svg>

        {/* Scroll Cue */}
        <div
          className="absolute bottom-5 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center gap-1.5 transition-opacity"
          style={{ opacity: p > 0.85 ? 0 : 1 }}
        >
          <span className="font-mono text-[10px] tracking-[0.26em] uppercase text-[var(--ink-soft)]">
            Scroll
          </span>
          <span className="w-[2px] h-6 rounded-full bg-[var(--accent)] animate-bounce" />
        </div>
      </div>
    </section>
  );
};
