import React, { useMemo, useState } from 'react';
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  X,
  Layers,
  CheckCircle2,
  Clock,
} from 'lucide-react';
import { PROJECTS, ProjectCategory, ProjectItem } from '../data/portfolio';

const CATEGORIES: ProjectCategory[] = ['All', 'Websites', 'E-Commerce', '3D & Audio', 'AI & Tools'];

export const Projects: React.FC = () => {
  const [category, setCategory] = useState<ProjectCategory>('All');
  const [activeId, setActiveId] = useState<string>(PROJECTS[0].id);
  const [modalProject, setModalProject] = useState<ProjectItem | null>(null);

  const filtered = useMemo(
    () => (category === 'All' ? PROJECTS : PROJECTS.filter((p) => p.category === category)),
    [category]
  );

  const activeProject = useMemo(
    () => filtered.find((p) => p.id === activeId) || filtered[0],
    [filtered, activeId]
  );

  const openAdjacentProject = (dir: -1 | 1) => {
    if (!modalProject) return;
    const idx = PROJECTS.findIndex((p) => p.id === modalProject.id);
    const nextIdx = (idx + dir + PROJECTS.length) % PROJECTS.length;
    setModalProject(PROJECTS[nextIdx]);
    setActiveId(PROJECTS[nextIdx].id);
  };

  return (
    <section id="projects" className="relative py-24 md:py-32 overflow-hidden">
      {/* Dynamic Shifting Ambient Glow Aura (Portfolio Ref 1 Signature!) */}
      <div
        className="pointer-events-none absolute inset-0 transition-all duration-700"
        style={{ background: activeProject.glowGradient }}
      />

      {/* Giant Outlined Active Project Watermark (Ref 1 Signature!) */}
      <div className="pointer-events-none absolute top-14 left-0 right-0 text-center select-none overflow-hidden">
        <span
          key={activeProject.watermark}
          className="font-display text-[19vw] uppercase tracking-tighter text-stroke-subtle leading-none block transition-opacity duration-500"
        >
          {activeProject.watermark}
        </span>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-5 md:px-10">
        {/* Header + Filter Pills */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#29B6D8] mb-3">
              // 03 — PROJECT SHOWCASE (10 CREATIONS)
            </p>
            <h2 className="font-display uppercase text-4xl sm:text-5xl md:text-6xl leading-[0.95] text-white">
              Discover My <span className="text-[#F26430]">Featured Work.</span>
            </h2>
            <p className="text-sm text-[#F5EFEA]/65 mt-3 max-w-xl">
              Select any creation below to shift the showcase stage and inspect its objectives,
              design craft, and stack. Live URLs are being finalized and will be linked soon.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => {
              const active = cat === category;
              return (
                <button
                  key={cat}
                  onClick={() => {
                    setCategory(cat);
                    const nextList =
                      cat === 'All' ? PROJECTS : PROJECTS.filter((p) => p.category === cat);
                    if (nextList.length) setActiveId(nextList[0].id);
                  }}
                  className={`px-4 py-2 rounded-full text-xs font-semibold tracking-wide transition-all ${
                    active
                      ? 'bg-[#F5EFEA] text-[#09090B] shadow-lg'
                      : 'glass-panel text-[#F5EFEA]/75 hover:text-white hover:border-white/25'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Merged Split Interactive Showcase: Left List (Ref 2) + Right 3D Stage Frame (Ref 1) */}
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Left: Interactive Project Directory (Ref 2 Trending List pattern) */}
          <div className="lg:col-span-5 space-y-2 max-h-[600px] overflow-y-auto pr-1 no-scrollbar">
            {filtered.map((project) => {
              const isSelected = project.id === activeProject.id;
              return (
                <button
                  key={project.id}
                  onClick={() => setActiveId(project.id)}
                  onMouseEnter={() => setActiveId(project.id)}
                  className={`w-full text-left p-4 rounded-2xl border transition-all duration-300 flex items-center justify-between gap-4 group ${
                    isSelected
                      ? 'bg-white/[0.09] border-white/30 shadow-xl'
                      : 'bg-white/[0.025] border-white/[0.07] hover:bg-white/[0.06]'
                  }`}
                >
                  <div className="flex items-start gap-3.5 min-w-0">
                    <span
                      className="font-mono text-xs font-semibold mt-0.5 shrink-0"
                      style={{ color: isSelected ? project.accentHex : 'rgba(245,239,234,0.4)' }}
                    >
                      {project.index}
                    </span>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <h3 className="font-syne font-bold text-base text-white truncate">
                          {project.title}
                        </h3>
                        <span className="font-mono text-[9px] uppercase tracking-wider px-1.5 py-0.5 rounded bg-white/10 text-white/70">
                          {project.status}
                        </span>
                      </div>
                      <p className="text-xs text-[#F5EFEA]/60 mt-1 line-clamp-1">
                        {project.tagline}
                      </p>
                    </div>
                  </div>

                  <ArrowUpRight
                    className={`w-4 h-4 shrink-0 transition-transform ${
                      isSelected
                        ? 'text-white translate-x-0.5 -translate-y-0.5'
                        : 'text-white/35 group-hover:text-white'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Right: 3D Perspective Laptop/Window Showcase Stage (Ref 1 Signature!) */}
          <div className="lg:col-span-7 stage-perspective sticky top-24">
            <div className="relative stage-tilt">
              <div
                className="absolute -inset-4 rounded-[2rem] blur-2xl opacity-50 -z-10 transition-all duration-700"
                style={{
                  background: `radial-gradient(circle, ${activeProject.accentHex}66 0%, transparent 70%)`,
                }}
              />

              <div className="rounded-3xl overflow-hidden border border-white/15 bg-[#0E0E12] shadow-2xl">
                {/* Browser Chrome Bar */}
                <div className="flex items-center justify-between px-4 py-3 bg-white/[0.04] border-b border-white/10">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-white/25" />
                    <span className="w-2.5 h-2.5 rounded-full bg-white/25" />
                    <span className="w-2.5 h-2.5 rounded-full bg-white/25" />
                  </div>
                  <span className="font-mono text-[10px] tracking-[0.14em] text-white/55 uppercase">
                    // PROJECT {activeProject.index} — {activeProject.category}
                  </span>
                  <span
                    className="font-mono text-[10px] font-semibold"
                    style={{ color: activeProject.accentHex }}
                  >
                    {activeProject.year}
                  </span>
                </div>

                {/* Project Preview Visual */}
                <div
                  onClick={() => setModalProject(activeProject)}
                  className="relative aspect-[16/9] w-full overflow-hidden cursor-pointer group bg-[#121217]"
                >
                  <img
                    src={activeProject.image}
                    alt={activeProject.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0E0E12] via-transparent to-transparent opacity-80" />

                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/65 backdrop-blur-md border border-white/15 font-mono text-[10px] uppercase tracking-wider text-white/85">
                      <Clock className="w-3 h-3" style={{ color: activeProject.accentHex }} />
                      {activeProject.status} · URL Soon
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white text-[#09090B] text-xs font-bold shadow-lg group-hover:scale-105 transition-transform">
                      Open Case Study <ArrowUpRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>

                {/* Card Details + Metrics Strip */}
                <div className="p-6 space-y-5">
                  <div>
                    <h3 className="font-display uppercase text-3xl md:text-4xl text-white tracking-tight">
                      {activeProject.title}
                    </h3>
                    <p className="text-sm text-[#F5EFEA]/75 mt-2 leading-relaxed">
                      {activeProject.summary}
                    </p>
                  </div>

                  {/* Animated Metric Callouts (Ref 1 Case Study Stats) */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {activeProject.metrics.map((metric) => (
                      <div
                        key={metric.label}
                        className="p-3 rounded-xl bg-white/[0.04] border border-white/[0.08]"
                      >
                        <div
                          className="font-display text-xl md:text-2xl leading-none"
                          style={{ color: activeProject.accentHex }}
                        >
                          {metric.value}
                        </div>
                        <div className="font-mono text-[9px] uppercase tracking-[0.14em] text-white/55 mt-1">
                          {metric.label}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Stack Tags + Action */}
                  <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                    <div className="flex flex-wrap gap-1.5">
                      {activeProject.stack.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 rounded-lg bg-white/[0.06] border border-white/10 text-[11px] font-medium text-[#F5EFEA]/80"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <button
                      onClick={() => setModalProject(activeProject)}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider text-white transition-all hover:scale-[1.03]"
                      style={{ backgroundColor: activeProject.accentHex }}
                    >
                      <Layers className="w-3.5 h-3.5" />
                      Full Breakdown
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Case Study Modal (Ref 1 Immersion View) */}
      {modalProject && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center p-4 md:p-6 bg-black/80 backdrop-blur-lg"
          onClick={() => setModalProject(null)}
        >
          <div
            className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl bg-[#0F0F13] border border-white/15 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Sticky Modal Header */}
            <div className="sticky top-0 z-10 flex items-center justify-between px-6 py-4 bg-[#0F0F13]/90 backdrop-blur-md border-b border-white/10">
              <div className="flex items-center gap-3">
                <span
                  className="font-mono text-xs font-bold"
                  style={{ color: modalProject.accentHex }}
                >
                  // PROJECT {modalProject.index}
                </span>
                <span className="text-sm font-syne font-bold text-white hidden sm:inline">
                  {modalProject.title}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => openAdjacentProject(-1)}
                  className="p-2 rounded-full bg-white/5 hover:bg-white/15 text-white transition-colors"
                  aria-label="Previous project"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={() => openAdjacentProject(1)}
                  className="p-2 rounded-full bg-white/5 hover:bg-white/15 text-white transition-colors"
                  aria-label="Next project"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setModalProject(null)}
                  className="p-2 rounded-full bg-white/10 hover:bg-[#F26430] text-white transition-colors"
                  aria-label="Close case study"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Hero Image */}
            <div className="relative aspect-[16/9] w-full overflow-hidden bg-black">
              <img
                src={modalProject.image}
                alt={modalProject.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0F0F13] via-transparent to-transparent" />
            </div>

            {/* Body */}
            <div className="p-6 md:p-8 space-y-6">
              <div>
                <h3 className="font-display uppercase text-4xl md:text-5xl text-white">
                  {modalProject.title}
                </h3>
                <p className="text-base text-[#F5EFEA]/75 mt-2 leading-relaxed">
                  {modalProject.summary}
                </p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {modalProject.metrics.map((m) => (
                  <div
                    key={m.label}
                    className="p-3.5 rounded-2xl bg-white/[0.04] border border-white/10"
                  >
                    <div
                      className="font-display text-2xl"
                      style={{ color: modalProject.accentHex }}
                    >
                      {m.value}
                    </div>
                    <div className="font-mono text-[10px] uppercase tracking-wider text-white/55 mt-0.5">
                      {m.label}
                    </div>
                  </div>
                ))}
              </div>

              <div className="grid md:grid-cols-2 gap-6 pt-2">
                <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/[0.08]">
                  <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#F26430] mb-2">
                    // The Objective
                  </p>
                  <p className="text-sm text-[#F5EFEA]/80 leading-relaxed">
                    {modalProject.objective}
                  </p>
                </div>

                <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/[0.08]">
                  <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#29B6D8] mb-3">
                    // Intervention &amp; Features
                  </p>
                  <ul className="space-y-2">
                    {modalProject.intervention.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-xs text-[#F5EFEA]/80 leading-relaxed">
                        <CheckCircle2 className="w-3.5 h-3.5 mt-0.5 shrink-0 text-emerald-400" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-white/10">
                <div className="flex flex-wrap gap-2">
                  {modalProject.stack.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 rounded-full bg-white/[0.06] border border-white/10 text-xs text-white/80"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <span className="font-mono text-[11px] text-[#E5B567]">
                  {modalProject.liveNote}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
