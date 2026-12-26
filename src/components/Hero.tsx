import React from 'react';
import { ArrowUpRight, Sparkles, MessageCircle, MapPin } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

interface HeroProps {
  onOpenCopilot: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenCopilot }) => {
  return (
    <section
      id="top"
      className="relative min-h-screen pt-28 pb-16 md:pt-32 md:pb-24 flex flex-col justify-center overflow-hidden"
    >
      {/* Kinetic Ribbon Ambient Background (inspired by Ref 2 tunnel + Ref 1 glow blobs) */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="absolute -top-36 -left-32 w-[560px] h-[560px] rounded-full blur-[120px] opacity-35"
          style={{ background: 'radial-gradient(circle, #F26430 0%, rgba(242,100,48,0) 70%)' }}
        />
        <div
          className="absolute top-1/4 -right-40 w-[620px] h-[620px] rounded-full blur-[130px] opacity-30"
          style={{ background: 'radial-gradient(circle, #29B6D8 0%, rgba(41,182,216,0) 70%)' }}
        />
        <div
          className="absolute bottom-0 left-1/3 w-[480px] h-[360px] rounded-full blur-[120px] opacity-20"
          style={{ background: 'radial-gradient(circle, #E5B567 0%, rgba(229,181,103,0) 72%)' }}
        />

        {/* Subtle kinetic concentric wave rings (Ref 2 homage) */}
        <svg
          className="absolute -right-24 top-1/2 -translate-y-1/2 w-[680px] h-[680px] opacity-20 animate-spin-slow hidden lg:block"
          viewBox="0 0 600 600"
          fill="none"
        >
          {[260, 225, 190, 155, 120, 85].map((r, i) => (
            <ellipse
              key={r}
              cx="300"
              cy="300"
              rx={r}
              ry={r * 0.78}
              transform={`rotate(${i * 18} 300 300)`}
              stroke={i % 2 === 0 ? '#F26430' : '#29B6D8'}
              strokeWidth="2.2"
              strokeDasharray={i % 3 === 0 ? '14 10' : undefined}
            />
          ))}
        </svg>

        {/* Giant Outlined Background Watermark Typography (Ref 1 signature) */}
        <div className="absolute inset-x-0 top-16 md:top-10 flex flex-col items-center select-none overflow-hidden leading-[0.82]">
          <span className="font-display text-[22vw] md:text-[18vw] uppercase tracking-tighter text-stroke-subtle whitespace-nowrap">
            PORTFOLIO
          </span>
          <span className="font-display text-[20vw] md:text-[15vw] uppercase tracking-tighter text-stroke-subtle whitespace-nowrap translate-x-12">
            SWARAJ
          </span>
        </div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-5 md:px-10 w-full">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Headline Column */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex flex-wrap items-center gap-2.5 px-3.5 py-1.5 rounded-full glass-panel">
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#F26430]">
                // LIVE PORTFOLIO Â· 2026
              </span>
              <span className="w-1 h-1 rounded-full bg-white/30" />
              <span className="inline-flex items-center gap-1 text-xs text-[#F5EFEA]/75">
                <MapPin className="w-3 h-3 text-[#29B6D8]" />
                Nashik, India
              </span>
            </div>

            <h1 className="font-display uppercase text-[clamp(3.1rem,7.2vw,6.2rem)] leading-[0.94] tracking-tight text-[#F5EFEA]">
              I Build{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F26430] via-[#E5B567] to-[#29B6D8]">
                Digital Presence
              </span>{' '}
              That Converts.
            </h1>

            <p className="text-base md:text-lg text-[#F5EFEA]/72 max-w-xl leading-relaxed">
              Iâ€™m <strong className="text-white font-semibold">Swaraj Patil</strong> â€” a{' '}
              {PROFILE.age}-year-old self-taught web developer, UI/UX designer &amp; AI systems
              builder turning local businesses, schools, and bold ideas into fast, unforgettable
              websites, dashboards, and automated workflows.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#F5EFEA] text-[#09090B] font-semibold text-sm hover:bg-white transition-all hover:scale-[1.02] shadow-xl shadow-white/10"
              >
                Explore 10 Projects
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>

              <a
                href={PROFILE.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#F26430] hover:bg-[#ff7340] text-white font-semibold text-sm transition-all shadow-lg shadow-[#F26430]/25"
              >
                <MessageCircle className="w-4 h-4" />
                Start Your Website
              </a>

              <button
                onClick={onOpenCopilot}
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full glass-panel text-[#F5EFEA] hover:border-[#29B6D8]/60 hover:text-[#29B6D8] font-medium text-sm transition-all"
              >
                <Sparkles className="w-4 h-4 text-[#29B6D8]" />
                Ask Swaraj Copilot
              </button>
            </div>

            {/* Expressive Key Metrics Bar (Ref 1 + Ref 2 blend) */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-6 max-w-2xl">
              {[
                { value: '10+', label: 'Shipped Builds' },
                { value: '16 Y/O', label: 'Self-Taught Dev' },
                { value: '4', label: 'Awards & Honors' },
                { value: 'AI-First', label: 'Modern Workflow' },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="px-4 py-3 rounded-2xl bg-white/[0.03] border border-white/[0.07]"
                >
                  <div className="font-display text-2xl md:text-3xl tracking-tight text-white">
                    {stat.value}
                  </div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#F5EFEA]/55 mt-0.5">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Tilted 3D Perspective Showcase Window (Ref 1 centerpiece) */}
          <div className="lg:col-span-5 stage-perspective">
            <div className="relative stage-tilt">
              {/* Outer dynamic glow aura */}
              <div
                className="absolute -inset-6 rounded-[2rem] blur-2xl opacity-55 -z-10"
                style={{
                  background:
                    'linear-gradient(135deg, rgba(242,100,48,0.55) 0%, rgba(41,182,216,0.45) 100%)',
                }}
              />

              {/* Browser Window Mockup */}
              <div className="rounded-3xl overflow-hidden border border-white/15 bg-[#101014] shadow-2xl">
                {/* Mockup Title Bar */}
                <div className="flex items-center justify-between px-4 py-3 bg-white/[0.04] border-b border-white/10">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#F26430]" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#E5B567]" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#29B6D8]" />
                  </div>
                  <span className="font-mono text-[10px] tracking-[0.12em] text-white/50">
                    swaraj.patil // featured
                  </span>
                  <span className="font-mono text-[10px] text-emerald-400">LIVE</span>
                </div>

                {/* Portrait + Overlay */}
                <div className="relative aspect-[4/5] max-h-[470px] w-full overflow-hidden">
                  <img
                    src="./images/swaraj-night.webp"
                    alt="Swaraj Deepak Patil portrait in Nashik"
                    className="w-full h-full object-cover object-top"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#09090B] via-[#09090B]/20 to-transparent" />

                  {/* Floating Badge Top Right */}
                  <div className="absolute top-4 right-4 px-3 py-1.5 rounded-full bg-black/65 backdrop-blur-md border border-white/15 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#F26430] animate-pulse" />
                    <span className="font-mono text-[10px] uppercase tracking-wider text-white">
                      Godavari Conclave â€™26
                    </span>
                  </div>

                  {/* Bottom Identity Overlay */}
                  <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4">
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#29B6D8] mb-1">
                        Grade 10 Â· Nashik, MH
                      </p>
                      <h2 className="font-syne font-extrabold text-xl md:text-2xl text-white leading-tight">
                        Swaraj Deepak Patil
                      </h2>
                      <p className="text-xs text-white/70 mt-1">
                        Trinity Guitarist Â· Web &amp; AI Builder
                      </p>
                    </div>

                    {/* Mini Audio Waveform Visual (Ref 2 signature) */}
                    <div className="flex items-end gap-[3px] h-8 shrink-0 px-2.5 py-1.5 rounded-xl bg-black/60 backdrop-blur border border-white/10">
                      {[0.45, 0.9, 0.6, 1, 0.5, 0.85, 0.4].map((h, i) => (
                        <span
                          key={i}
                          className="w-[3px] rounded-full wave-bar bg-gradient-to-t from-[#F26430] to-[#29B6D8]"
                          style={
                            {
                              height: `${Math.round(h * 100)}%`,
                              '--dur': `${1 + (i % 3) * 0.25}s`,
                              '--delay': `${i * 0.12}s`,
                            } as React.CSSProperties
                          }
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scrolling Marquee Strip */}
        <div className="mt-16 border-y border-white/10 py-3.5 overflow-hidden select-none">
          <div className="flex whitespace-nowrap animate-marquee gap-10">
            {[...Array(2)].map((_, loopIdx) => (
              <div key={loopIdx} className="flex items-center gap-10 shrink-0">
                {[
                  'HIGH-CONVERTING WEBSITES',
                  'AI AUTOMATED WORKFLOWS',
                  'BUSINESS DASHBOARDS',
                  'THREE.JS 3D EXPERIENCES',
                  'WHATSAPP ORDER SYSTEMS',
                  'WEB AUDIO INTERACTIVITY',
                  'AVAILABLE FOR FREELANCE',
                ].map((text) => (
                  <span
                    key={`${loopIdx}-${text}`}
                    className="font-mono text-xs tracking-[0.2em] uppercase text-[#F5EFEA]/60 flex items-center gap-10"
                  >
                    <span>{text}</span>
                    <span className="text-[#F26430]">âœ¦</span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
