import React from 'react';
import { SKILL_GROUPS } from '../data/portfolio';

export const StackBento: React.FC = () => {
  const backend = ['Node.js', 'Express', 'Netlify Functions', 'Supabase', 'WhatsApp Flows', 'Python / PySide6', 'REST APIs'];
  const languages = ['TypeScript', 'JavaScript', 'Python', 'HTML5 / CSS3'];
  const frontend = ['React', 'Vite', 'Tailwind CSS', 'Three.js', 'Framer Motion', 'Web Audio API'];
  const aiTools = SKILL_GROUPS[3].skills.concat(['MediaPipe', 'Git & GitHub', 'UI/UX Systems']);

  return (
    <section id="stack" className="py-24 sm:py-32 px-5 sm:px-8 max-w-[1180px] mx-auto">
      <div className="mb-12">
        <span className="rx-chip mb-4">Toolbox</span>
        <h2 className="rx-h2">
          What I build <span className="text-[#e3141e]">with</span>
        </h2>
      </div>

      {/* Exact 4-Card Bento Grid matching porfoliorx.vercel.app */}
      <div className="grid lg:grid-cols-12 gap-5">
        {/* 01 Backend & Automation — Full-Height Crimson Red Card */}
        <div className="lg:col-span-4 rounded-[22px] bg-[#e3141e] text-white p-7 flex flex-col justify-between shadow-[0_28px_56px_-26px_rgba(227,20,30,0.45)]">
          <div>
            <span className="font-mono text-xs font-bold tracking-[0.18em] text-white/75">01</span>
            <h3 className="font-display uppercase text-4xl leading-[0.95] mt-1 mb-6">
              Backend &amp; Automation
            </h3>
            <div className="space-y-2.5">
              {backend.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl bg-white/15 backdrop-blur-sm border border-white/15"
                >
                  <span className="w-7 h-7 rounded-lg bg-white text-[#e3141e] font-mono text-[11px] font-bold flex items-center justify-center shrink-0">
                    {item.slice(0, 2).toUpperCase()}
                  </span>
                  <span className="font-bold text-sm">{item}</span>
                </div>
              ))}
            </div>
          </div>
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/70 mt-6">
            Serverless · Real-Time · Fast
          </p>
        </div>

        {/* Right 2x2 / Wide Bento Column */}
        <div className="lg:col-span-8 grid sm:grid-cols-2 gap-5">
          {/* 02 Languages */}
          <div className="rounded-[22px] bg-[var(--card)] border border-[var(--line)] p-7 shadow-sm">
            <span className="font-mono text-xs font-bold tracking-[0.18em] text-[#e3141e]">02</span>
            <h3 className="font-display uppercase text-3xl text-[var(--ink)] mt-1 mb-5">
              Programming
            </h3>
            <div className="grid grid-cols-2 gap-2.5">
              {languages.map((lang) => (
                <div
                  key={lang}
                  className="px-3.5 py-3 rounded-xl bg-[var(--paper)] border border-[var(--line)] font-bold text-sm text-[var(--ink)] text-center hover:border-[#e3141e] transition-colors"
                >
                  {lang}
                </div>
              ))}
            </div>
          </div>

          {/* 03 Web & 3D */}
          <div className="rounded-[22px] bg-[var(--card)] border border-[var(--line)] p-7 shadow-sm">
            <span className="font-mono text-xs font-bold tracking-[0.18em] text-[#e3141e]">03</span>
            <h3 className="font-display uppercase text-3xl text-[var(--ink)] mt-1 mb-5">
              Web &amp; 3D
            </h3>
            <div className="grid grid-cols-2 gap-2.5">
              {frontend.map((tech) => (
                <div
                  key={tech}
                  className="px-3 py-2.5 rounded-xl bg-[var(--paper)] border border-[var(--line)] font-semibold text-xs sm:text-sm text-[var(--ink)] text-center hover:border-[#e3141e] transition-colors"
                >
                  {tech}
                </div>
              ))}
            </div>
          </div>

          {/* 04 AI & Creative Tools (Wide) */}
          <div className="sm:col-span-2 rounded-[22px] bg-[var(--card)] border border-[var(--line)] p-7 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
              <div>
                <span className="font-mono text-xs font-bold tracking-[0.18em] text-[#e3141e]">
                  04
                </span>
                <h3 className="font-display uppercase text-3xl text-[var(--ink)] mt-1">
                  Tools &amp; AI Engineering
                </h3>
              </div>
              <span className="rx-chip">AI-First Workflow</span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              {aiTools.map((tool) => (
                <div
                  key={tool}
                  className="px-3.5 py-2.5 rounded-xl bg-[var(--paper)] border border-[var(--line)] font-semibold text-xs sm:text-sm text-[var(--ink)] flex items-center gap-2 hover:border-[#e3141e] transition-colors"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#e3141e] shrink-0" />
                  <span className="truncate">{tool}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
