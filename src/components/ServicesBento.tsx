import React, { useEffect, useRef, useState } from 'react';
import { Globe, Workflow, BarChart3, Sparkles, ArrowRight, Trophy } from 'lucide-react';
import { SERVICES, PROFILE } from '../data/portfolio';

const ICONS = {
  globe: Globe,
  workflow: Workflow,
  chart: BarChart3,
  sparkles: Sparkles,
};

export const ServicesBento: React.FC = () => {
  const eyeBoxRef = useRef<HTMLDivElement>(null);
  const [pupil, setPupil] = useState({ x: 0, y: 0 });

  // Cursor-tracking googly eyes (porfoliorx.vercel.app signature!)
  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      const box = eyeBoxRef.current?.getBoundingClientRect();
      if (!box) return;
      const cx = box.left + box.width / 2;
      const cy = box.top + box.height / 2;
      const angle = Math.atan2(e.clientY - cy, e.clientX - cx);
      const dist = Math.min(6, Math.hypot(e.clientX - cx, e.clientY - cy) / 35);
      setPupil({ x: Math.cos(angle) * dist, y: Math.sin(angle) * dist });
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  return (
    <section id="services" className="py-24 sm:py-32 px-5 sm:px-8 max-w-[1180px] mx-auto">
      <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <span className="rx-chip mb-4">Services</span>
          <h2 className="rx-h2">
            Things I love to <span className="text-[#e3141e]">build</span>
          </h2>
        </div>
        <p className="text-sm sm:text-base text-[var(--ink-soft)] max-w-md leading-relaxed">
          From fast client websites to automated WhatsApp workflows and real-time dashboards — built
          to boost confidence in your brand.
        </p>
      </div>

      {/* Asymmetric Bento: Left Solid Red Hero Card + Right 2x2 White Tiles */}
      <div className="grid lg:grid-cols-[0.95fr_1.15fr] gap-5">
        {/* Left Solid Red Hero Card (.svc-hot) */}
        <div className="relative rounded-[24px] bg-[#e3141e] text-white p-8 sm:p-10 flex flex-col justify-between overflow-hidden shadow-[0_30px_60px_-28px_rgba(227,20,30,0.45)] min-h-[380px]">
          {/* Googly Eyes top-right */}
          <div ref={eyeBoxRef} className="absolute top-6 right-6 flex items-center gap-2">
            {[0, 1].map((eye) => (
              <div
                key={eye}
                className="w-10 h-10 rounded-full bg-white shadow-inner flex items-center justify-center"
              >
                <div
                  className="w-4 h-4 rounded-full bg-[#0d0d0f] transition-transform duration-75"
                  style={{ transform: `translate(${pupil.x}px, ${pupil.y}px)` }}
                />
              </div>
            ))}
          </div>

          <div className="pr-24">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/80 mb-5">
              Things I can help you with
            </p>
            <div className="font-display uppercase text-[clamp(2.8rem,5.2vw,4.6rem)] leading-[0.93] tracking-tight">
              THINK.
              <br />
              DESIGN.
              <br />
              BUILD.
              <br />
              <span className="text-[#ffd24d]">SHIP.</span>
            </div>
          </div>

          <div className="pt-8">
            <a
              href={PROFILE.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-[#e3141e] font-bold text-sm hover:scale-[1.03] transition-transform shadow-lg"
            >
              Start a conversation <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Right 2x2 Service Tiles */}
        <div className="grid sm:grid-cols-2 gap-5">
          {SERVICES.map((service) => {
            const Icon = ICONS[service.icon];
            return (
              <div
                key={service.id}
                className="rounded-[22px] bg-[var(--card)] border border-[var(--line)] p-6 flex flex-col justify-between shadow-sm hover:-translate-y-1 hover:border-[#e3141e]/50 transition-all"
              >
                <div>
                  <div className="w-11 h-11 rounded-2xl bg-[var(--chip-bg)] text-[var(--chip-ink)] flex items-center justify-center mb-5">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-extrabold text-[var(--ink)] tracking-tight mb-2">
                    {service.title}
                  </h3>
                  <p className="text-sm text-[var(--ink-soft)] leading-relaxed">
                    {service.description}
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-[var(--line)] flex flex-wrap gap-1.5">
                  {service.highlights.map((h) => (
                    <span
                      key={h}
                      className="text-[11px] font-semibold text-[var(--ink-soft)] bg-[var(--paper)] px-2.5 py-1 rounded-full"
                    >
                      {h}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Horizontal 4-Step Dashed Process Rail (porfoliorx signature!) */}
      <div className="mt-14 relative">
        <div className="hidden md:block absolute top-6 left-[8%] right-[8%] border-t-2 border-dashed border-[#e3141e]/35" />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 relative z-10">
          {[
            { num: '1', title: 'Discover', desc: 'Goals, brand tone & customer flow' },
            { num: '2', title: 'Design', desc: 'Bold UI/UX & interactive motion' },
            { num: '3', title: 'Build', desc: 'Fast code, AI agents & automation' },
            { num: '4', title: 'Ship', desc: 'Live launch & digital growth', final: true },
          ].map((step) => (
            <div key={step.num} className="flex flex-col items-center text-center">
              <div
                className={`w-12 h-12 rounded-full flex items-center justify-center font-display text-lg border-2 shadow-sm mb-3 ${
                  step.final
                    ? 'bg-[#e3141e] border-[#e3141e] text-white'
                    : 'bg-[var(--card)] border-[#e3141e] text-[#e3141e]'
                }`}
              >
                {step.final ? <Trophy className="w-5 h-5" /> : step.num}
              </div>
              <h4 className="font-bold text-sm text-[var(--ink)]">{step.title}</h4>
              <p className="text-xs text-[var(--ink-soft)] mt-0.5 max-w-[160px]">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
