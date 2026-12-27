import React, { useRef, useState } from 'react';
import { ArrowRight, BarChart3, Code2, Cpu, Palette } from 'lucide-react';
import { PROFILE, SKILL_GROUPS } from '@/data/portfolio';
import AnimatedContent from '@/components/AnimatedContent';

const CARDS = [
  {
    title: 'Web Development',
    description:
      'Fast, responsive websites, school portals, and storefronts that work cleanly on every screen.',
    icon: Code2,
  },
  {
    title: 'UI/UX & 3D Design',
    description:
      'Modern editorial interfaces, smooth scroll animations, and interactive Three.js experiences.',
    icon: Palette,
  },
  {
    title: 'AI & Automation',
    description:
      'Embedded AI assistants, computer-vision tools, and automated WhatsApp & Sheet workflows.',
    icon: Cpu,
  },
  {
    title: 'Business Dashboards',
    description:
      'Real-time owner dashboards tracking revenue, channel-wise orders, inventory, and activity.',
    icon: BarChart3,
  },
];

/**
 * Exact layout from the user's attached reference screenshot (no robot icon):
 * Eyebrow pill, "Things I love to build", tall crimson THINK. DESIGN. BUILD. SHIP. card
 * with cursor-tracking eyes & white pill CTA, plus clean 2x2 capability cards.
 */
export const ServicesBuildSection: React.FC = () => {
  const eyeBoxRef = useRef<HTMLDivElement | null>(null);
  const [pupil, setPupil] = useState({ x: 3, y: 1 });

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const el = eyeBoxRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    const angle = Math.atan2(dy, dx);
    const dist = Math.min(4.5, Math.hypot(dx, dy) / 38);
    setPupil({ x: Math.cos(angle) * dist, y: Math.sin(angle) * dist });
  };

  return (
    <section
      id="services"
      onMouseMove={handleMouseMove}
      className="relative py-14 sm:py-24 px-5 sm:px-8 max-w-[1220px] mx-auto"
    >
      <AnimatedContent distance={38} duration={0.75} className="mb-10">
        <span className="sah-label mb-4">Services</span>
        <h2 className="font-head font-extrabold text-[clamp(2.4rem,5.4vw,4.2rem)] leading-[1.0] tracking-[-0.035em] text-[var(--ink)]">
          Things I love to <span className="text-[var(--accent)]">build</span>
        </h2>
        <p className="mt-3 text-sm sm:text-base text-[var(--ink-soft)] max-w-lg leading-relaxed">
          Turning ideas into practical projects through code, creativity, and continuous learning.
        </p>
      </AnimatedContent>

      {/* Main Asymmetric Bento Layout */}
      <div className="grid lg:grid-cols-12 gap-4 sm:gap-5 items-stretch">
        {/* Left Tall Warm Amber Feature Card (harmonized with #1f1c1a / #c8874b palette) */}
        <div
          className="lg:col-span-5 relative rounded-[26px] text-[#fdf8f2] p-7 sm:p-8 flex flex-col justify-between min-h-[340px] sm:min-h-[380px] shadow-[0_24px_55px_-20px_rgba(0,0,0,0.6)] border border-white/15 overflow-hidden"
          style={{
            background: 'linear-gradient(145deg, #c8874b 0%, #9c5b29 58%, #6d3b17 100%)',
          }}
        >
          <div className="flex items-start justify-between gap-4">
            <span className="font-mono text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.16em] text-[#fdf8f2]/90">
              Things I can help you with
            </span>

            {/* Playful cursor-tracking eyes matching screenshot */}
            <div ref={eyeBoxRef} className="flex items-center gap-1 shrink-0" aria-hidden="true">
              {[0, 1].map((i) => (
                <div
                  key={i}
                  className="w-8 h-8 rounded-full bg-[#fdf8f2] shadow-inner flex items-center justify-center"
                >
                  <div
                    className="w-3.5 h-3.5 rounded-full bg-[#1f1c1a] transition-transform duration-75"
                    style={{
                      transform: `translate(${pupil.x.toFixed(1)}px, ${pupil.y.toFixed(1)}px)`,
                    }}
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="my-8 font-head font-extrabold uppercase text-[clamp(2.6rem,5.2vw,3.9rem)] leading-[0.9] tracking-[-0.03em]">
            <div>THINK.</div>
            <div>DESIGN.</div>
            <div>
              BUILD. <span className="text-[#f6d9a0]">SHIP.</span>
            </div>
          </div>

          <div>
            <a
              href={PROFILE.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#ede8e0] text-[#1f1c1a] font-bold text-xs sm:text-sm shadow-lg hover:bg-white hover:scale-[1.03] transition-all"
            >
              Start a conversation <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Right 2x2 Capability Cards */}
        <div className="lg:col-span-7 grid sm:grid-cols-2 gap-4 sm:gap-5">
          {CARDS.map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.title}
                className="rounded-[22px] bg-[var(--card)] border border-[var(--line)] p-6 sm:p-7 flex flex-col justify-between shadow-sm hover:border-[var(--accent)]/55 transition-colors"
              >
                <div className="w-10 h-10 rounded-xl bg-[var(--accent-soft)] text-[var(--accent)] flex items-center justify-center mb-6">
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-head font-bold text-lg text-[var(--ink)] mb-1.5">
                    {card.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[var(--ink-soft)] leading-relaxed">
                    {card.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Compact Stack Strip */}
      <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
        {SKILL_GROUPS.map((g) => (
          <div
            key={g.label}
            className="p-4 rounded-2xl bg-[var(--card)] border border-[var(--line)]"
          >
            <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--accent)] font-bold mb-2.5">
              {g.label}
            </div>
            <div className="flex flex-wrap gap-1.5">
              {g.skills.map((sk) => (
                <span
                  key={sk}
                  className="px-2.5 py-0.5 rounded-full bg-[var(--bg-alt)] text-[10.5px] font-medium text-[var(--ink)]"
                >
                  {sk}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ServicesBuildSection;
