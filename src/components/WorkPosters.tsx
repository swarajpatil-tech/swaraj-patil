import React, { useEffect, useMemo, useState } from 'react';
import { ArrowRight, X, RotateCcw, CheckCircle2, Clock } from 'lucide-react';
import { PROJECTS, ProjectCategory, ProjectItem } from '../data/portfolio';

const CATEGORIES: ProjectCategory[] = ['All', 'Websites', 'E-Commerce', '3D & Audio', 'AI & Tools'];

const TILTS = ['-2deg', '1.8deg', '-1.4deg', '2deg', '-1.8deg', '1.4deg', '-2deg', '1.6deg', '-1.5deg', '1.8deg'];

export const WorkPosters: React.FC = () => {
  const [category, setCategory] = useState<ProjectCategory>('All');
  const [flippedIds, setFlippedIds] = useState<Record<string, boolean>>({});
  const [caseStudy, setCaseStudy] = useState<ProjectItem | null>(null);

  const filtered = useMemo(
    () => (category === 'All' ? PROJECTS : PROJECTS.filter((p) => p.category === category)),
    [category]
  );

  const toggleFlip = (id: string) => {
    setFlippedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  useEffect(() => {
    if (!caseStudy) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setCaseStudy(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [caseStudy]);

  return (
    <section
      id="work"
      className="relative py-28 sm:py-36 overflow-hidden"
      style={{ backgroundColor: 'var(--paper-2)' }}
    >
      {/* Giant Faint PROJECTS Watermark (porfoliorx signature!) */}
      <div className="absolute top-6 inset-x-0 text-center overflow-hidden select-none pointer-events-none">
        <span className="work-ghost uppercase text-[21vw] leading-[0.82] tracking-tight block">
          PROJECTS
        </span>
      </div>

      <div className="relative z-10 max-w-[1180px] mx-auto px-5 sm:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <span className="rx-chip mb-4">Selected Work</span>
            <h2 className="rx-h2">
              Things I’ve <span className="text-[#e3141e]">built</span>
            </h2>
            <p className="mt-3 font-mono text-xs text-[var(--ink-soft)]">
              ↳ tap any poster to flip · read the full case study · live URLs coming soon
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs font-bold border transition-all ${
                  category === cat
                    ? 'bg-[#e3141e] border-[#e3141e] text-white shadow-md'
                    : 'bg-[var(--card)] border-[var(--line)] text-[var(--ink)] hover:border-[#e3141e]/60'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Staggered 3-Column 3D Poster Grid (middle column offset down!) */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7 md:gap-8">
          {filtered.map((project, idx) => {
            const isFlipped = !!flippedIds[project.id];
            const isMidCol = idx % 3 === 1;
            const letters = project.title
              .split(' ')
              .map((w) => w[0])
              .join('')
              .slice(0, 2)
              .toUpperCase();

            return (
              <div
                key={project.id}
                className={`perspective-1200 h-[430px] ${isMidCol ? 'lg:mt-14' : ''}`}
              >
                <div
                  onClick={() => toggleFlip(project.id)}
                  style={{
                    transform: isFlipped
                      ? 'rotateY(180deg)'
                      : `rotate(${TILTS[idx % TILTS.length]})`,
                  }}
                  className="relative w-full h-full preserve-3d transition-all duration-700 cursor-pointer hover:!rotate-0 group"
                >
                  {/* FRONT POSTER */}
                  <div
                    className={`absolute inset-0 backface-hidden rounded-[22px] overflow-hidden bg-[#0e0e18] text-white border border-white/10 shadow-[0_34px_60px_-30px_rgba(0,0,0,0.68)] p-5 flex flex-col justify-between ${
                      isFlipped ? 'pointer-events-none' : 'pointer-events-auto'
                    }`}
                  >
                    {/* Colored Radial Glow */}
                    <div
                      className="pointer-events-none absolute -top-16 -left-16 w-64 h-64 rounded-full blur-3xl opacity-45"
                      style={{ backgroundColor: project.accentHex }}
                    />
                    {/* Giant Faded 2-Letter Watermark */}
                    <span className="pointer-events-none absolute right-2 bottom-10 font-display text-[130px] leading-none text-white/[0.06] select-none">
                      {letters}
                    </span>

                    {/* Top Row */}
                    <div className="relative z-10 flex items-center justify-between">
                      <span
                        className="font-display text-3xl leading-none"
                        style={{ color: project.accentHex }}
                      >
                        {project.index}
                      </span>
                      <span className="px-2.5 py-1 rounded-full bg-white/10 border border-white/15 font-mono text-[10px] uppercase tracking-wider text-white/85">
                        {project.status}
                      </span>
                    </div>

                    {/* Preview Thumbnail */}
                    <div className="relative z-10 my-3 aspect-[16/10] w-full rounded-xl overflow-hidden border border-white/15 bg-black/50">
                      <img
                        src={project.image}
                        alt={project.title}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>

                    {/* Bottom Title */}
                    <div className="relative z-10">
                      <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/60 mb-1">
                        {project.category} · {project.year}
                      </p>
                      <h3 className="font-display uppercase text-2xl sm:text-[26px] leading-[1.02] tracking-tight text-white">
                        {project.title}
                      </h3>
                      <p className="text-xs text-white/70 mt-1.5 line-clamp-2">{project.tagline}</p>
                    </div>
                  </div>

                  {/* BACK FLIPPED CARD */}
                  <div
                    className={`absolute inset-0 backface-hidden rotate-y-180 rounded-[22px] overflow-hidden bg-[#111120] text-white border border-white/15 shadow-[0_34px_60px_-30px_rgba(0,0,0,0.75)] p-6 flex flex-col justify-between ${
                      isFlipped ? 'pointer-events-auto' : 'pointer-events-none'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <span
                          className="font-mono text-[10px] uppercase tracking-[0.18em] font-bold"
                          style={{ color: project.accentHex }}
                        >
                          // Project {project.index}
                        </span>
                        <span className="inline-flex items-center gap-1 font-mono text-[10px] text-white/50">
                          <RotateCcw className="w-3 h-3" /> Tap to flip back
                        </span>
                      </div>

                      <h3 className="font-display uppercase text-3xl text-white leading-tight mb-3">
                        {project.title}
                      </h3>

                      <p className="text-sm text-white/75 leading-relaxed mb-5">
                        {project.summary}
                      </p>

                      <div className="flex flex-wrap gap-1.5">
                        {project.stack.map((tech) => (
                          <span
                            key={tech}
                            className="px-2.5 py-1 rounded-full bg-white/10 border border-white/10 text-[11px] font-medium text-white/85"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setCaseStudy(project);
                      }}
                      className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-full bg-white text-[#0d0d0f] font-bold text-xs uppercase tracking-wider hover:bg-[#e3141e] hover:text-white transition-colors"
                    >
                      Read the case study <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Dark Case Study Modal (with HOW IT FLOWS pipeline!) */}
      {caseStudy && (
        <div
          className="fixed inset-0 z-[80] bg-black/80 backdrop-blur-lg flex items-center justify-center p-4 sm:p-6"
          onClick={() => setCaseStudy(null)}
        >
          <div
            className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-[28px] bg-[#0e0e18] text-white border border-white/15 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setCaseStudy(null)}
              aria-label="Close case study"
              className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-black/70 hover:bg-[#e3141e] text-white flex items-center justify-center transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="relative aspect-[16/9] w-full overflow-hidden bg-black">
              <img
                src={caseStudy.image}
                alt={caseStudy.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0e0e18] via-transparent to-transparent" />
            </div>

            <div className="p-6 sm:p-8 space-y-6">
              <div>
                <p
                  className="font-mono text-xs uppercase tracking-[0.2em] mb-2"
                  style={{ color: caseStudy.accentHex }}
                >
                  CASE STUDY {caseStudy.index} · {caseStudy.category}
                </p>
                <h3 className="font-display uppercase text-4xl sm:text-5xl text-white">
                  {caseStudy.title}
                </h3>
                <p className="text-sm sm:text-base text-white/75 mt-3 leading-relaxed">
                  {caseStudy.summary}
                </p>
              </div>

              {/* Metrics */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {caseStudy.metrics.map((m) => (
                  <div
                    key={m.label}
                    className="p-3.5 rounded-2xl bg-white/[0.05] border border-white/10"
                  >
                    <div
                      className="font-display text-2xl leading-none"
                      style={{ color: caseStudy.accentHex }}
                    >
                      {m.value}
                    </div>
                    <div className="font-mono text-[10px] uppercase tracking-wider text-white/55 mt-1">
                      {m.label}
                    </div>
                  </div>
                ))}
              </div>

              {/* HOW IT FLOWS Numbered Pipeline */}
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#ef3a41] mb-3">
                  How It Flows
                </p>
                <div className="grid sm:grid-cols-2 gap-3">
                  {caseStudy.intervention.map((step, i) => (
                    <div
                      key={step}
                      className="p-4 rounded-2xl bg-white/[0.04] border border-white/10 flex items-start gap-3"
                    >
                      <span
                        className="font-display text-xl leading-none shrink-0"
                        style={{ color: caseStudy.accentHex }}
                      >
                        0{i + 1}
                      </span>
                      <p className="text-xs text-white/80 leading-relaxed">{step}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Built With + Status Note */}
              <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap gap-1.5">
                  {caseStudy.stack.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 rounded-full bg-white/10 text-xs font-medium text-white/85 flex items-center gap-1"
                    >
                      <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                      {tech}
                    </span>
                  ))}
                </div>
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#ffd24d]">
                  <Clock className="w-3.5 h-3.5" />
                  {caseStudy.liveNote}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
