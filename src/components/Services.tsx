import React from 'react';
import { Globe, Workflow, BarChart3, Sparkles, ArrowRight, CheckCircle2, Zap } from 'lucide-react';
import { SERVICES, SKILL_GROUPS, PROFILE } from '../data/portfolio';

const ICON_MAP = {
  globe: Globe,
  workflow: Workflow,
  chart: BarChart3,
  sparkles: Sparkles,
};

export const Services: React.FC = () => {
  return (
    <section id="services" className="relative py-24 md:py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 md:px-10">
        {/* Header with Ref 1 "360°" Accent */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#F26430] mb-3">
              // 02 — SERVICES &amp; STACK
            </p>
            <h2 className="font-display uppercase text-4xl sm:text-5xl md:text-6xl leading-[0.95] text-white">
              What I Build <span className="text-[#F26430]">For You.</span>
            </h2>
          </div>

          <div className="flex items-center gap-5 p-4 rounded-2xl glass-panel max-w-md">
            <div className="font-display text-5xl md:text-6xl leading-none text-transparent bg-clip-text bg-gradient-to-br from-[#F26430] to-[#E5B567] shrink-0">
              360°
            </div>
            <p className="text-xs md:text-sm text-[#F5EFEA]/70 leading-relaxed">
              Strategy, UI/UX design, fast code, AI automation, and real-time dashboards — one
              connected digital presence built to convert.
            </p>
          </div>
        </div>

        {/* Staggered 4-Column Vibrant Rounded Cards (inspired by Portfolio Ref 2!) */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
          {SERVICES.map((service, idx) => {
            const Icon = ICON_MAP[service.icon];
            const staggerClass =
              idx % 2 === 1 ? 'lg:translate-y-7' : 'lg:-translate-y-1';
            return (
              <div
                key={service.id}
                className={`group relative rounded-3xl p-6 flex flex-col justify-between overflow-hidden border border-white/15 bg-gradient-to-br ${service.gradient} shadow-2xl transition-all duration-500 hover:-translate-y-2 ${staggerClass}`}
              >
                {/* Decorative Audio Wave Pattern */}
                <div className="pointer-events-none absolute -top-6 -right-6 w-32 h-32 rounded-full bg-white/10 blur-2xl" />

                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-11 h-11 rounded-2xl bg-black/25 backdrop-blur border border-white/20 flex items-center justify-center text-white">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="font-mono text-[10px] tracking-[0.18em] text-white/75 uppercase">
                      0{idx + 1}
                    </span>
                  </div>

                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/80 mb-1.5">
                    {service.subtitle}
                  </p>
                  <h3 className="font-syne font-extrabold text-xl text-white leading-tight mb-3">
                    {service.title}
                  </h3>
                  <p className="text-sm text-white/85 leading-relaxed mb-5">
                    {service.description}
                  </p>
                </div>

                <div>
                  <ul className="space-y-2 mb-5">
                    {service.highlights.map((h) => (
                      <li key={h} className="flex items-center gap-2 text-xs text-white/90">
                        <CheckCircle2 className="w-3.5 h-3.5 shrink-0 text-white" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                  <a
                    href={PROFILE.whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-white bg-black/25 hover:bg-black/40 border border-white/20 px-3.5 py-2 rounded-full transition-colors"
                  >
                    Discuss This
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        {/* Live Automation Pipeline Preview (showcasing business workflow value) */}
        <div className="mt-20 p-6 md:p-8 rounded-3xl glass-panel border border-white/10">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
            <div>
              <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#29B6D8] mb-1">
                <Zap className="w-3.5 h-3.5" /> Example Client System
              </div>
              <h3 className="font-syne font-bold text-xl md:text-2xl text-white">
                How I Automate Small Business Operations
              </h3>
            </div>
            <span className="font-mono text-[11px] px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 w-fit">
              Zero Manual Copy-Paste
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-3 relative">
            {[
              { step: '01', label: 'Customer Message', desc: 'Visitor picks product or service on your website / WhatsApp.', color: '#F26430' },
              { step: '02', label: 'Instant Check', desc: 'Automated validation for pricing, stock, or tiered discounts.', color: '#E5B567' },
              { step: '03', label: 'Confirmation', desc: 'Clean order summary & confirmation routed straight to you.', color: '#29B6D8' },
              { step: '04', label: 'Live Dashboard', desc: 'Revenue, orders by channel & inventory update in real time.', color: '#9E7BFF' },
            ].map((node, i) => (
              <div
                key={node.step}
                className="relative p-4 rounded-2xl bg-white/[0.03] border border-white/[0.08]"
              >
                <div className="flex items-center justify-between mb-2">
                  <span
                    className="font-mono text-[10px] font-bold px-2 py-0.5 rounded-full"
                    style={{ backgroundColor: `${node.color}22`, color: node.color }}
                  >
                    STEP {node.step}
                  </span>
                  {i < 3 && (
                    <ArrowRight className="w-4 h-4 text-white/25 hidden md:block" />
                  )}
                </div>
                <h4 className="font-semibold text-sm text-white mb-1">{node.label}</h4>
                <p className="text-xs text-[#F5EFEA]/60 leading-relaxed">{node.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Complete Tech Stack & AI Skills Matrix */}
        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {SKILL_GROUPS.map((group) => (
            <div
              key={group.label}
              className="p-5 rounded-2xl bg-white/[0.025] border border-white/[0.08] hover:border-white/20 transition-colors"
            >
              <div className="flex items-center gap-2 mb-4">
                <span
                  className="w-2 h-2 rounded-full"
                  style={{ backgroundColor: group.color }}
                />
                <h4 className="font-mono text-xs uppercase tracking-[0.14em] text-white/85">
                  {group.label}
                </h4>
              </div>
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-2.5 py-1 rounded-lg text-xs font-medium bg-white/[0.05] text-[#F5EFEA]/80 border border-white/[0.07]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
