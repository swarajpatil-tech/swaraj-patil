import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowUpRight, ExternalLink } from 'lucide-react';
import type { ProjectItem } from '@/data/portfolio';

interface WebDevShowcaseProps {
  projects: ProjectItem[];
  onClose: () => void;
  onSwitchDoor: (id: 'apps' | 'ai' | 'graphic') => void;
}

/**
 * Scroll-driven Web Development showcase inspired by therishithakor.com/web-developer/
 * Smooth color-mood bands, staggered reveal choreography, parallax browser frame,
 * live progress bar, and instant Back to the doors control.
 */
export const WebDevShowcase: React.FC<WebDevShowcaseProps> = ({
  projects,
  onClose,
  onSwitchDoor,
}) => {
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const [progress, setProgress] = useState(0);
  const [activeIdx, setActiveIdx] = useState(0);

  const handleScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    const max = Math.max(1, el.scrollHeight - el.clientHeight);
    const ratio = el.scrollTop / max;
    setProgress(Math.min(1, Math.max(0, ratio)));
    const idx = Math.min(
      projects.length - 1,
      Math.max(0, Math.round(ratio * (projects.length - 1)))
    );
    setActiveIdx(idx);
  };

  const active = projects[activeIdx] ?? projects[0];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
      className="fixed inset-0 z-[130] flex flex-col bg-[#1b1816] text-[#ede8e0]"
    >
      {/* Top Floating Bar */}
      <div className="absolute top-0 inset-x-0 z-30 flex items-center justify-between gap-3 px-5 sm:px-8 py-4 pointer-events-none">
        <button
          type="button"
          onClick={onClose}
          className="pointer-events-auto inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#1f1c1a]/85 backdrop-blur-xl border border-white/15 text-xs font-semibold text-[#ede8e0] hover:bg-white hover:text-[#1f1c1a] transition-colors shadow-xl"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Back to the doors
        </button>

        <div className="pointer-events-auto hidden sm:flex items-center gap-1.5 p-1 rounded-full bg-[#1f1c1a]/80 backdrop-blur-xl border border-white/15">
          {(
            [
              ['apps', 'App Dev', '#84cc16'],
              ['graphic', 'Graphic Design', '#d97757'],
              ['ai', 'AI Lab', '#38bdf8'],
            ] as const
          ).map(([id, label, dot]) => (
            <button
              key={id}
              type="button"
              onClick={() => onSwitchDoor(id)}
              className="px-3 py-1 rounded-full text-[11px] font-medium text-[#ede8e0]/80 hover:text-white hover:bg-white/10 transition flex items-center gap-1.5"
            >
              <span className="w-2 h-2 rounded-full" style={{ backgroundColor: dot }} />
              {label}
            </button>
          ))}
        </div>

        <span className="pointer-events-auto px-3.5 py-1.5 rounded-full bg-[#1f1c1a]/80 backdrop-blur-xl border border-white/15 font-mono text-[11px] text-[#ede8e0]/80">
          {String(activeIdx + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}
        </span>
      </div>

      {/* Scrollable Mood-Shifting Project Chapters */}
      <div
        ref={scrollRef}
        onScroll={handleScroll}
        className="flex-1 overflow-y-auto scroll-smooth snap-y snap-mandatory"
      >
        {projects.map((proj, idx) => {
          const url = proj.liveUrl || proj.repoUrl;
          return (
            <section
              key={proj.id}
              className="relative min-h-[100dvh] snap-start flex items-center px-5 sm:px-10 lg:px-16 py-24 overflow-hidden"
              style={{
                background: `radial-gradient(circle at 72% 45%, ${proj.accentHex}24 0%, #1c1917 52%, #141210 100%)`,
              }}
            >
              {/* Huge background index watermark */}
              <div
                aria-hidden="true"
                className="pointer-events-none select-none absolute -top-8 right-6 sm:right-12 font-head font-extrabold text-[18vw] lg:text-[220px] leading-none tracking-tighter opacity-[0.04]"
                style={{ color: proj.accentHex }}
              >
                {String(idx + 1).padStart(2, '0')}
              </div>

              <div className="max-w-[1260px] w-full mx-auto grid lg:grid-cols-12 gap-10 lg:gap-14 items-center relative z-10">
                {/* Left Editorial Story */}
                <motion.div
                  initial={{ opacity: 0, y: 38 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: false, amount: 0.35 }}
                  transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                  className="lg:col-span-5 space-y-5"
                >
                  <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-[#ede8e0]/60">
                    <span className="font-bold" style={{ color: proj.accentHex }}>
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="w-8 h-px bg-white/25" />
                    <span>{proj.status}</span>
                  </div>

                  <h2 className="font-head font-extrabold text-4xl sm:text-5xl lg:text-6xl leading-[0.98] tracking-[-0.03em] text-[#ede8e0]">
                    {proj.title}
                  </h2>

                  <p className="text-sm sm:text-base text-[#ede8e0]/75 leading-relaxed">
                    {proj.summary}
                  </p>

                  <div className="flex flex-wrap gap-2 pt-1">
                    {proj.stack.map((tool) => (
                      <span
                        key={tool}
                        className="px-3 py-1 rounded-full bg-white/[0.06] border border-white/15 font-mono text-[11px] text-[#ede8e0]/85"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>

                  <div className="pt-3 flex flex-wrap gap-3">
                    {url ? (
                      <a
                        href={url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-bold text-xs uppercase tracking-wider text-[#141210] bg-[#ede8e0] hover:bg-white transition-all shadow-xl"
                      >
                        {proj.linkLabel || 'Visit Live Site'}{' '}
                        <ArrowUpRight className="w-4 h-4" />
                      </a>
                    ) : (
                      <span className="inline-flex items-center px-5 py-2.5 rounded-full border border-white/20 font-mono text-xs text-[#ede8e0]/70">
                        {proj.status}
                      </span>
                    )}
                  </div>
                </motion.div>

                {/* Right Parallax Browser-Window Mockup */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.9, y: 42, rotateX: 8 }}
                  whileInView={{ opacity: 1, scale: 1, y: 0, rotateX: 0 }}
                  viewport={{ once: false, amount: 0.35 }}
                  transition={{ duration: 0.72, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                  className="lg:col-span-7"
                  style={{ perspective: '1200px' }}
                >
                  <div className="group rounded-[22px] overflow-hidden bg-[#12100f] border border-white/15 shadow-[0_32px_90px_-20px_rgba(0,0,0,0.85)]">
                    <div className="flex items-center justify-between px-4 py-3 bg-white/[0.04] border-b border-white/10">
                      <div className="flex items-center gap-1.5">
                        <span className="w-2.5 h-2.5 rounded-full bg-rose-400/90" />
                        <span className="w-2.5 h-2.5 rounded-full bg-amber-300/90" />
                        <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/90" />
                      </div>
                      <span className="font-mono text-[10px] text-white/50 truncate max-w-[240px]">
                        {url ? url.replace(/^https?:\/\//, '') : proj.shortTitle}
                      </span>
                      {url && (
                        <a
                          href={url}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`Open ${proj.title}`}
                          className="text-white/60 hover:text-white transition-colors"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                    <div className="aspect-[16/10] overflow-hidden bg-black">
                      <img
                        src={proj.image}
                        alt={`${proj.title} hero screenshot`}
                        width={960}
                        height={600}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700"
                      />
                    </div>
                  </div>
                </motion.div>
              </div>
            </section>
          );
        })}
      </div>

      {/* Bottom Scroll Progress Bar */}
      <div className="absolute bottom-0 inset-x-0 z-30 px-5 sm:px-8 pb-4 pt-2 flex items-center justify-between gap-4 pointer-events-none">
        <div className="h-[2px] flex-1 max-w-[260px] bg-white/15 rounded-full overflow-hidden">
          <div
            className="h-full transition-all duration-200"
            style={{
              width: `${Math.max(8, progress * 100)}%`,
              backgroundColor: active?.accentHex || '#f97316',
            }}
          />
        </div>
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#ede8e0]/55">
          Scroll ↓
        </span>
      </div>
    </motion.div>
  );
};

export default WebDevShowcase;
