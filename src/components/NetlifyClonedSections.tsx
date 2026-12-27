import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  CheckCircle2,
  FileText,
  Instagram,
  Mail,
  MessageCircle,
  Play,
  Terminal,
  TrendingUp,
} from 'lucide-react';
import { PROFILE } from '@/data/portfolio';
import AnimatedContent from '@/components/AnimatedContent';
import MagicBento from '@/components/MagicBento';

const STACK_STRIP = [
  { title: 'Three.js 3D Spatial WebGL', tag: '3D Engine' },
  { title: 'Custom GLSL Shaders', tag: 'GPU Pipeline' },
  { title: 'Tailwind CSS Design System', tag: 'Styling' },
  { title: 'TypeScript Strict Typing', tag: 'Engineering' },
  { title: 'Web Audio API Synthesizers', tag: 'Acoustic DSP' },
  { title: 'Framer Motion Spring Physics', tag: 'Kinematics' },
  { title: 'React 18/19 Architecture', tag: 'UI Core' },
  { title: 'Netlify Edge Functions', tag: 'Cloud Infra' },
  { title: 'Schema.org & Technical SEO', tag: 'Search Engine' },
  { title: 'WebP / AVIF Media Pipeline', tag: 'Performance' },
  { title: 'Hardware HEPA Prototyping', tag: 'Public Welfare' },
  { title: 'Trinity College London Guitar', tag: 'Certified Artist' },
  { title: 'Gemini Multi-Turn AI Agents', tag: 'LLM Systems' },
];

const DASHBOARD_DATA = {
  this: {
    range: 'Oct 1 – Oct 30, 2026',
    kpis: [
      { label: 'Total Revenue', value: '$18,420', delta: '+8.4%' },
      { label: 'Orders Processed', value: '312', delta: '+11.8%' },
      { label: 'Avg. Order Value', value: '$59.04', delta: '+3.2%' },
      { label: 'Auto-Fulfilled', value: '94.2%', delta: '+6.5%' },
    ],
    points: [
      { d: 'Oct 02', rev: 780, ord: 14 },
      { d: 'Oct 08', rev: 1120, ord: 19 },
      { d: 'Oct 14', rev: 990, ord: 17 },
      { d: 'Oct 20', rev: 1480, ord: 25 },
      { d: 'Oct 26', rev: 1710, ord: 29 },
      { d: 'Oct 30', rev: 2070, ord: 35 },
    ],
    channels: [
      { name: 'WhatsApp', count: 131, pct: 42, color: '#2dd4bf' },
      { name: 'Instagram', count: 87, pct: 28, color: '#fb7185' },
      { name: 'Website', count: 59, pct: 19, color: '#ea580c' },
      { name: 'Walk-in', count: 35, pct: 11, color: '#fbbf24' },
    ],
    health: [
      { label: 'Inventory Stocked', pct: 88 },
      { label: 'Customer Satisfaction', pct: 96 },
      { label: 'Marketing Reach', pct: 79 },
      { label: 'Instant Confirmation SLA', pct: 94 },
    ],
  },
  last: {
    range: 'Sep 1 – Sep 30, 2026',
    kpis: [
      { label: 'Total Revenue', value: '$16,990', delta: '+4.1%' },
      { label: 'Orders Processed', value: '279', delta: '+5.3%' },
      { label: 'Avg. Order Value', value: '$57.20', delta: '+1.8%' },
      { label: 'Auto-Fulfilled', value: '88.4%', delta: '+4.0%' },
    ],
    points: [
      { d: 'Sep 02', rev: 690, ord: 12 },
      { d: 'Sep 08', rev: 940, ord: 16 },
      { d: 'Sep 14', rev: 860, ord: 15 },
      { d: 'Sep 20', rev: 1290, ord: 22 },
      { d: 'Sep 26', rev: 1510, ord: 26 },
      { d: 'Sep 30', rev: 1740, ord: 30 },
    ],
    channels: [
      { name: 'WhatsApp', count: 109, pct: 39, color: '#2dd4bf' },
      { name: 'Instagram', count: 75, pct: 27, color: '#fb7185' },
      { name: 'Website', count: 56, pct: 20, color: '#ea580c' },
      { name: 'Walk-in', count: 39, pct: 14, color: '#fbbf24' },
    ],
    health: [
      { label: 'Inventory Stocked', pct: 82 },
      { label: 'Customer Satisfaction', pct: 94 },
      { label: 'Marketing Reach', pct: 71 },
      { label: 'Instant Confirmation SLA', pct: 89 },
    ],
  },
};

const ARCH_TYPES = [
  { id: 'web', label: 'Custom Web Platform', desc: 'Production React/TS system with custom motion', days: 12 },
  { id: 'ecom', label: 'Luxury E-Commerce & Flagship', desc: 'Editorial catalog, cart flows & smooth animations', days: 18 },
  { id: 'webgl', label: '3D WebGL / Sonic Web App', desc: 'Three.js spatial geometry & Web Audio API', days: 22 },
  { id: 'ai', label: 'AI Copilot / Agent Integration', desc: 'Gemini multi-turn chat & automated pipelines', days: 14 },
];

const PACES = [
  { id: 'fast', label: 'Expedited (Fast Track)', mult: 0.78 },
  { id: 'std', label: 'Standard Production', mult: 1 },
  { id: 'phased', label: 'Phased Deployment', mult: 1.25 },
];

const ADDONS = [
  { id: 'seo', label: 'Google Search Console & Rich Schema', days: 2 },
  { id: 'audio', label: 'Custom Web Audio Sound FX & Synths', days: 3 },
  { id: 'three', label: 'Interactive Three.js 3D Constellation', days: 4 },
  { id: 'perf', label: 'Performance Audit & Optimization', days: 2 },
];

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.14 },
  transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const },
};

/** 1. Production Stack & Creative Arsenal Horizontal Marquee */
export const StackMarqueeStrip: React.FC = () => (
  <div className="py-10 border-y border-[var(--line)] bg-[var(--bg-alt)]/60 overflow-hidden">
    <div className="max-w-[1220px] mx-auto px-5 sm:px-8 flex flex-wrap items-center justify-between gap-2 mb-5">
      <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--accent)] font-bold">
        Production Stack &amp; Creative Arsenal
      </span>
      <span className="font-mono text-[10px] text-[var(--ink-soft)]">
        Hover strip to pause &amp; inspect
      </span>
    </div>
    <div className="group flex overflow-hidden select-none">
      <div className="flex gap-3 shrink-0 pr-3 animate-[marquee_34s_linear_infinite] group-hover:[animation-play-state:paused]">
        {[...STACK_STRIP, ...STACK_STRIP].map((item, idx) => (
          <div
            key={`${item.title}-${idx}`}
            className="flex items-center gap-3 px-4 py-2.5 rounded-full bg-[var(--card)] border border-[var(--line)] whitespace-nowrap shadow-sm"
          >
            <span className="w-2 h-2 rounded-full bg-[var(--accent)]" />
            <span className="text-xs font-bold text-[var(--ink)]">{item.title}</span>
            <span className="font-mono text-[10px] text-[var(--ink-soft)]">{item.tag}</span>
          </div>
        ))}
      </div>
    </div>
  </div>
);

/** 2. Unified Workflow Automation & Owner Dashboard (MagicBento) */
export const AutomationShowcase: React.FC<{ theme?: 'dark' | 'light' }> = ({ theme = 'dark' }) => {
  const [period, setPeriod] = useState<'this' | 'last'>('this');
  const glowColor = theme === 'dark' ? '#c8874b' : '#ea580c';
  const data = DASHBOARD_DATA[period];

  const bentoItems = [
    {
      label: 'Revenue · ' + data.kpis[0].delta,
      title: 'Analytics',
      description: `${data.kpis[1].value} orders processed · ${data.kpis[2].value} avg. order value (${data.range.replace('–', '–')}).`,
      visual: 'analytics' as const,
    },
    {
      label: 'Owner View · ' + data.kpis[0].value,
      title: 'Dashboard',
      description: `${data.kpis[3].value} auto-fulfilled · ${data.health[0].pct}% stocked · ${data.health[1].pct}% CSAT.`,
      visual: 'dashboard' as const,
    },
    {
      label: 'Channels · Live Feed',
      title: 'Collaboration',
      description: `WhatsApp ${data.channels[0].pct}% (${data.channels[0].count}) · Instagram ${data.channels[1].pct}% (${data.channels[1].count}) · Website ${data.channels[2].pct}% · Walk-in ${data.channels[3].pct}%.`,
      visual: 'collaboration' as const,
      colSpan: 2,
      rowSpan: 2,
    },
    {
      label: 'Pipeline Active',
      title: 'Automation',
      description: 'Order DM → Stock Check → UPI Confirmation → Instant Report #MW-4092 synced to Sheets & WhatsApp.',
      visual: 'automation' as const,
      colSpan: 2,
      rowSpan: 2,
    },
    {
      label: 'Connected Apps',
      title: 'Integration',
      description: 'WhatsApp, Instagram DMs, Google Sheets, GitHub & UPI webhooks wired into one hub.',
      visual: 'integration' as const,
    },
    {
      label: 'SLA Health · ' + data.health[3].pct + '%',
      title: 'Security',
      description: 'Server-side API keys, environment isolation & real-time low-stock alerts.',
      visual: 'security' as const,
    },
  ];

  return (
    <section id="automation" className="py-12 sm:py-24 px-5 sm:px-8 max-w-[1220px] mx-auto">
      <AnimatedContent distance={48} duration={0.8} blur={5} stagger={0.08} className="mb-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <span className="sah-label mb-3">// WORKFLOW AUTOMATION &amp; LIVE DASHBOARD</span>
            <h2 className="sah-h2 max-w-4xl">
              I Automate <span className="text-[var(--ink-soft)]/55">The Busywork</span> So You Can
              Focus on <span className="text-[var(--accent)]">Growth.</span>
            </h2>
            <p className="text-sm text-[var(--ink-soft)] mt-3 max-w-2xl">
              Interactive owner view (Madly Retail &amp; Wholesale sample dataset). Hover across the
              cards, scrub the curve, or click any tile to replay its workflow animation.
            </p>
          </div>
          <div className="inline-flex p-1 rounded-full bg-[var(--card)] border border-[var(--line)] shrink-0 w-fit">
            {([['this', 'This Month'], ['last', 'Last Month']] as const).map(([id, label]) => (
              <button
                key={id}
                onClick={() => setPeriod(id)}
                className={`px-4 py-2 rounded-full text-xs font-bold transition-all ${
                  period === id ? 'bg-[var(--accent)] text-white' : 'text-[var(--ink-soft)]'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </AnimatedContent>

      <MagicBento
        items={bentoItems}
        columns={4}
        rowHeight={200}
        gap={14}
        radius={22}
        theme={theme}
        glowColor={glowColor}
        enableBorderGlow={true}
        enableSpotlight={true}
        spotlightRadius={300}
        enableStars={true}
        particleCount={18}
        enableTilt={true}
        enableMagnetism={true}
        clickEffect={true}
        intro={true}
      />

      {/* Compact Unified KPI & Channel Strip (merged from legacy DashboardShowcase) */}
      <div className="mt-5 rounded-[22px] bg-[var(--card)] border border-[var(--line)] p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
          {data.kpis.map((k) => (
            <div key={k.label} className="flex items-baseline gap-2">
              <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--ink-soft)]">
                {k.label}
              </span>
              <span className="font-head font-extrabold text-base text-[var(--ink)]">{k.value}</span>
              <span className="font-mono text-[10px] font-bold text-emerald-500">{k.delta}</span>
            </div>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-2 font-mono text-[10px]">
          {data.channels.map((c) => (
            <span
              key={c.name}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[var(--bg)] border border-[var(--line)] text-[var(--ink-soft)]"
            >
              <span className="w-2 h-2 rounded-full" style={{ backgroundColor: c.color }} />
              {c.name} <strong className="text-[var(--ink)]">{c.pct}%</strong>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

/** 3. Live Business Command Center (Interactive Demo Dashboard) */
export const DashboardShowcase: React.FC = () => {
  const [period, setPeriod] = useState<'this' | 'last'>('this');
  const [hoverIdx, setHoverIdx] = useState(5);
  const [activeChan, setActiveChan] = useState(0);

  const data = DASHBOARD_DATA[period];
  const activePoint = data.points[Math.min(hoverIdx, data.points.length - 1)];
  const activeChannel = data.channels[activeChan];
  const maxRev = Math.max(...data.points.map((p) => p.rev));

  return (
    <section
      id="dashboard-showcase"
      className="py-20 sm:py-28 px-5 sm:px-8"
      style={{ backgroundColor: 'var(--bg-alt)' }}
    >
      <AnimatedContent distance={56} duration={0.88} blur={4} className="max-w-[1220px] mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <span className="sah-label mb-3">// LIVE BUSINESS COMMAND CENTER</span>
            <h2 className="sah-h2">
              Everything Above Flows Into{' '}
              <span className="text-[var(--accent)]">Something Like This.</span>
            </h2>
            <p className="text-sm text-[var(--ink-soft)] mt-3 max-w-2xl">
              Interactive owner dashboard demo (sample retail dataset) showing how automated
              WhatsApp orders, stock checks, and payments appear in one clean view.
            </p>
          </div>
          <div className="inline-flex p-1 rounded-full bg-[var(--card)] border border-[var(--line)] shrink-0">
            {([['this', 'This Month'], ['last', 'Last Month']] as const).map(([id, label]) => (
              <button
                key={id}
                onClick={() => setPeriod(id)}
                className={`px-4 py-2 rounded-full text-xs font-bold transition-all ${
                  period === id ? 'bg-[var(--accent)] text-white' : 'text-[var(--ink-soft)]'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-[28px] bg-[var(--card)] border border-[var(--line)] p-5 sm:p-8 shadow-xl space-y-6">
          {/* Header Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[var(--line)] font-mono text-[11px]">
            <div>
              <span className="font-bold text-[var(--ink)]">MADLY RETAIL &amp; WHOLESALE</span>
              <span className="mx-2 text-[var(--ink-soft)]">·</span>
              <span className="text-[var(--ink-soft)]">{data.range}</span>
            </div>
            <span className="text-emerald-500 font-semibold">
              ● Pipeline Active · Sheets &amp; WhatsApp Synced
            </span>
          </div>

          {/* 4 KPI Tiles */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
            {data.kpis.map((k) => (
              <div key={k.label} className="p-4 rounded-2xl bg-[var(--bg)] border border-[var(--line)]">
                <div className="font-mono text-[10px] uppercase tracking-wider text-[var(--ink-soft)]">
                  {k.label}
                </div>
                <div className="font-head font-extrabold text-2xl sm:text-3xl text-[var(--ink)] mt-1">
                  {k.value}
                </div>
                <div className="font-mono text-[11px] font-bold text-emerald-500 mt-1">
                  {k.delta} vs prior
                </div>
              </div>
            ))}
          </div>

          {/* Charts Grid */}
          <div className="grid lg:grid-cols-12 gap-5">
            {/* Revenue Trajectory */}
            <div className="lg:col-span-7 p-5 rounded-2xl bg-[var(--bg)] border border-[var(--line)]">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <span className="font-head font-bold text-base text-[var(--ink)]">
                  Revenue Trajectory
                </span>
                <span className="px-3 py-1 rounded-full bg-[var(--accent-soft)] text-[var(--accent-ink)] font-mono text-[11px] font-bold">
                  {activePoint.d} · ${activePoint.rev.toLocaleString()} ({activePoint.ord} orders)
                </span>
              </div>
              <div className="grid grid-cols-6 gap-2 items-end h-40 pt-4">
                {data.points.map((pt, i) => {
                  const pct = Math.round((pt.rev / maxRev) * 100);
                  return (
                    <button
                      key={pt.d}
                      onMouseEnter={() => setHoverIdx(i)}
                      onClick={() => setHoverIdx(i)}
                      className="flex flex-col items-center gap-2 h-full justify-end group"
                    >
                      <div
                        className={`w-full rounded-t-xl transition-all ${
                          i === hoverIdx
                            ? 'bg-[var(--accent)] shadow-lg'
                            : 'bg-[var(--accent)]/35 group-hover:bg-[var(--accent)]/70'
                        }`}
                        style={{ height: `${pct}%` }}
                      />
                      <span className="font-mono text-[9px] text-[var(--ink-soft)]">{pt.d.split(' ')[1]}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Orders by Channel */}
            <div className="lg:col-span-5 p-5 rounded-2xl bg-[var(--bg)] border border-[var(--line)]">
              <div className="flex items-center justify-between mb-4">
                <span className="font-head font-bold text-base text-[var(--ink)]">
                  Orders by Channel
                </span>
                <span className="font-mono text-xs font-bold text-[var(--accent)]">
                  {activeChannel.name} {activeChannel.pct}%
                </span>
              </div>
              <div className="space-y-2.5">
                {data.channels.map((c, i) => (
                  <button
                    key={c.name}
                    onClick={() => setActiveChan(i)}
                    className={`w-full p-2.5 rounded-xl border text-left transition-all ${
                      i === activeChan
                        ? 'bg-[var(--card)] border-[var(--accent)]'
                        : 'border-transparent hover:bg-[var(--card)]'
                    }`}
                  >
                    <div className="flex justify-between text-xs font-semibold mb-1.5">
                      <span className="text-[var(--ink)]">{c.name}</span>
                      <span className="font-mono text-[var(--ink-soft)]">
                        {c.count} ({c.pct}%)
                      </span>
                    </div>
                    <div className="h-2 rounded-full bg-[var(--line)] overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-500"
                        style={{ width: `${c.pct}%`, backgroundColor: c.color }}
                      />
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* SLA Health + Live Feed */}
          <div className="grid lg:grid-cols-2 gap-5">
            <div className="p-5 rounded-2xl bg-[var(--bg)] border border-[var(--line)] space-y-3">
              <span className="font-head font-bold text-base text-[var(--ink)] block">
                Operations &amp; SLA Health
              </span>
              {data.health.map((h) => (
                <div key={h.label}>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-[var(--ink-soft)]">{h.label}</span>
                    <span className="font-mono font-bold text-[var(--ink)]">{h.pct}%</span>
                  </div>
                  <div className="h-2 rounded-full bg-[var(--line)] overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#ea580c] to-[#fbbf24] transition-all duration-500"
                      style={{ width: `${h.pct}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="p-5 rounded-2xl bg-[var(--bg)] border border-[var(--line)]">
              <div className="flex items-center justify-between mb-3">
                <span className="font-head font-bold text-base text-[var(--ink)]">
                  Live Activity Feed
                </span>
                <span className="font-mono text-[10px] text-emerald-500 font-bold">● REAL-TIME</span>
              </div>
              <div className="grid sm:grid-cols-2 gap-2.5">
                {[
                  { title: 'New order from Priya S.', meta: 'WhatsApp · 2× Matte Black Watch ($118)', time: 'just now' },
                  { title: 'Payment received · $148.00', meta: 'Website UPI · Order #MW-4092', time: '2m ago' },
                  { title: 'Low stock: Blue hoodie, M', meta: 'Inventory Watcher · 3 units left', time: '14m ago' },
                  { title: 'New order from Aarav M.', meta: 'Instagram DM · Gift Box ($64)', time: '23m ago' },
                ].map((ev) => (
                  <div key={ev.title} className="p-3 rounded-xl bg-[var(--card)] border border-[var(--line)]">
                    <div className="flex justify-between gap-2 text-[11px] font-bold text-[var(--ink)]">
                      <span className="truncate">{ev.title}</span>
                      <span className="font-mono text-[9px] text-[var(--ink-soft)] shrink-0">{ev.time}</span>
                    </div>
                    <p className="text-[10px] text-[var(--ink-soft)] mt-1">{ev.meta}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </AnimatedContent>
    </section>
  );
};

/** 4. Interactive System Profile Terminal (#system-profile) */
export const SystemProfileTerminal: React.FC = () => {
  const [pingLines, setPingLines] = useState<string[]>([]);
  const [pinged, setPinged] = useState(false);

  const runPing = () => {
    setPinged(true);
    setPingLines([
      '64 bytes from nashik-node (127.0.0.1): icmp_seq=1 ttl=64 time=1.2 ms',
      '64 bytes from watch56.netlify.app: icmp_seq=2 ttl=58 time=11.4 ms',
      '64 bytes from madlysale.netlify.app: icmp_seq=3 ttl=58 time=12.1 ms',
      '64 bytes from swarajpro1.netlify.app: icmp_seq=4 ttl=58 time=10.8 ms',
      '--- swaraj.local ping statistics ---',
      '4 packets transmitted, 4 received, 0% packet loss · tuning=EADGBE (440Hz) · status=READY',
    ]);
  };

  return (
    <section id="system-profile" className="py-20 sm:py-24 px-5 sm:px-8 max-w-[1040px] mx-auto">
      <AnimatedContent distance={48} duration={0.82} tilt={5} stagger={0.08}>
        <div className="mb-8">
          <span className="sah-label mb-3">// SYSTEM PROFILE</span>
          <h2 className="sah-h2">
            Diagnostic <span className="text-[var(--accent)]">Readout.</span>
          </h2>
        </div>

      <div className="rounded-[24px] overflow-hidden bg-[#0e101c] text-slate-100 border border-white/15 shadow-2xl font-mono text-xs sm:text-sm">
        <div className="px-4 py-3 bg-white/[0.04] border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-400" />
            <span className="w-2.5 h-2.5 rounded-full bg-amber-300" />
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
            <span className="ml-2 text-[11px] text-white/60">swaraj@nashik-node: ~ (zsh)</span>
          </div>
          <Terminal className="w-4 h-4 text-teal-300" />
        </div>

        <div className="p-6 space-y-5">
          <div>
            <div className="text-amber-300 mb-3">$ whoami --verbose</div>
            <div className="grid sm:grid-cols-2 gap-x-8 gap-y-2 text-xs">
              {[
                ['NAME', 'Swaraj Deepak Patil'],
                ['STATUS', 'Grade 10 Student · 16 y/o · Freelance'],
                ['LOCATION', 'Nashik, Maharashtra, India'],
                ['STACK', 'React · TypeScript · Three.js · Tailwind'],
                ['FOCUS', 'Web dev, UI/UX, AI agents & automation'],
                ['OFF-STACK', 'Trinity Guitarist · Drawing Grade B'],
              ].map(([k, v]) => (
                <div key={k} className="flex gap-3 border-b border-white/10 pb-1.5">
                  <span className="text-teal-300 w-24 shrink-0 font-bold">{k}</span>
                  <span className="text-white/90">{v}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-2">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
              <span className="text-amber-300">$ ping swaraj.local -c 4</span>
              <button
                onClick={runPing}
                className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#ea580c] hover:bg-[#f97316] text-white text-xs font-bold transition-colors"
              >
                <Play className="w-3 h-3 fill-current" />
                {pinged ? 'Ping again' : 'Execute ping'}
              </button>
            </div>
            {pingLines.length > 0 && (
              <div className="p-4 rounded-xl bg-black/40 border border-white/10 space-y-1 text-[11px] text-emerald-300">
                {pingLines.map((line, i) => (
                  <div key={i}>{line}</div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
      </AnimatedContent>
    </section>
  );
};

/** 5. Engineering & Honors Timeline (#timeline — therishithakor.com/my-story mechanism) */
export const HonorsTimeline: React.FC = () => {
  const sectionRef = React.useRef<HTMLElement | null>(null);
  const itemRefs = React.useRef<(HTMLDivElement | null)[]>([]);
  const [activeIdx, setActiveIdx] = useState(0);

  const milestones = [
    {
      year: '2026',
      range: 'OCT 2026 — NOW',
      title: 'Independent Web, 3D & AI Systems Developer',
      org: 'Swaraj Studio · Nashik (Remote-First)',
      bullets: [
        'Carrying websites, interactive 3D product showcases, and AI-powered workflows from sketch to live launch.',
        'Working directly with local businesses, educators, and creators to elevate their digital presence.',
        'Designing reusable React, TypeScript, WebGL, and serverless automation systems with mobile-first polish.',
      ],
    },
    {
      year: '2026',
      range: 'FEB — JUN 2026',
      title: 'AI & Technical Excellence + Eureka 2.0 Innovation Award',
      org: 'Council of Computing & Innovation · Eureka Conclave',
      bullets: [
        'Recognized for applied artificial intelligence workflows, multi-turn copilot architecture, and rapid prototyping.',
        'Built J.A.R.V.I.S. AI Workspace, Physica360 3D AI Studio, and PureFrame zero-upload image synthesis.',
        'Demonstrated live browser-based AI tools and WebGL explainers before judges and educators.',
      ],
    },
    {
      year: '2026',
      range: 'FEB 2026 — JUN 2026',
      title: 'Godavari Conclave & Young Indians Parliament (YIP) Delegate',
      org: 'Nashik District Administration · Yi / CII',
      bullets: [
        'Exhibited practical innovation directly to Hon. Collector & District Magistrate, Nashik.',
        'Participated as an active delegate in the City Level Round of the Young Indians Parliament 2026.',
        'Collaborated with peers on civic technology, communication clarity, and policy-driven problem solving.',
      ],
    },
    {
      year: '2025',
      range: 'JUL — DEC 2025',
      title: 'Production Websites, Storefronts & 39 Nashik Demos',
      org: 'Client Engagements & Open-Source Web · Nashik',
      bullets: [
        'Shipped NEES1 School, Deeps In Market, Rainatek, Unicus Estate, Luxury Watch, and Madly Wholesale.',
        'Crafted 39 single-file HTML/CSS/JS demo sites empowering local Nashik businesses with real web presence.',
        'Engineered WhatsApp-first lead capture, multilingual UI flows, and fast static GitHub Pages deployments.',
      ],
    },
    {
      year: '2025',
      range: 'JAN — JUN 2025',
      title: 'Trinity College London Guitarist & Drawing Grade B',
      org: 'Trinity College London · State Art Directorate',
      bullets: [
        'Earned Trinity College London certification in acoustic guitar, shaping rhythm and timing in motion UI.',
        'Achieved Grade B distinction in the Intermediate Drawing Examination for visual composition & form.',
        'Combined musical ear with Web Audio API synthesizers and tactile micro-interactions.',
      ],
    },
    {
      year: '2024',
      range: '2024 — EARLY JOURNEY',
      title: 'First Lines of Code, Design Studies & Mobile-First Building',
      org: 'Self-Taught Engineering Foundation · Nashik',
      bullets: [
        'Started building responsive HTML, CSS, JavaScript, and React projects directly from a phone and occasional laptop.',
        'Studied typography, layout hierarchy, and motion principles to craft interfaces that feel deliberate and alive.',
        'Laid the groundwork for combining frontend craft, 3D experimentation, and AI-assisted development.',
      ],
    },
  ];

  React.useEffect(() => {
    const onScroll = () => {
      const mid = window.innerHeight * 0.44;
      let best = 0;
      let bestDist = Infinity;
      itemRefs.current.forEach((el, idx) => {
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const center = rect.top + rect.height * 0.35;
        const dist = Math.abs(center - mid);
        if (dist < bestDist) {
          bestDist = dist;
          best = idx;
        }
      });
      setActiveIdx(best);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const active = milestones[activeIdx] ?? milestones[0];
  const progressPct = ((activeIdx + 1) / milestones.length) * 100;

  return (
    <section
      id="timeline"
      ref={sectionRef}
      className="relative py-14 sm:py-28 px-5 sm:px-8 overflow-x-clip"
      style={{
        background:
          'radial-gradient(circle at 12% 18%, rgba(154, 78, 36, 0.22) 0%, transparent 45%), var(--bg)',
      }}
    >
      <div className="max-w-[1160px] mx-auto grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Sticky Left Column — Huge Dynamic Year & Progress */}
        <div className="lg:col-span-5 lg:sticky lg:top-28">
          <div className="inline-flex items-center gap-2 font-mono text-xs text-[var(--ink-soft)] mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
            My story
          </div>
          <h2 className="font-head font-extrabold text-3xl sm:text-5xl text-[var(--ink)] tracking-tight leading-[1.05]">
            Let&apos;s go back in time.
          </h2>

          <div className="mt-4 overflow-hidden h-[88px] sm:h-[116px] flex items-center">
            <motion.div
              key={active.year + activeIdx}
              initial={{ y: 24, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="font-head font-extrabold text-[4.5rem] sm:text-[6.5rem] leading-none tracking-[-0.04em] text-[var(--ink)]"
            >
              {active.year}
            </motion.div>
          </div>

          <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--ink-soft)] mt-2">
            {active.range}
          </div>

          <div className="mt-5 flex items-center gap-3 max-w-[240px]">
            <span className="font-mono text-xs text-[var(--ink-soft)] shrink-0">
              0{activeIdx + 1} / 0{milestones.length}
            </span>
            <div className="h-[2px] flex-1 bg-[var(--line)] rounded-full overflow-hidden">
              <div
                className="h-full bg-[var(--ink)] transition-all duration-500"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>
        </div>

        {/* Right Scrollable Column — Vertical Rail + Travelling Dot */}
        <div className="lg:col-span-7 relative pl-8 sm:pl-10">
          {/* Base rail */}
          <div className="absolute left-2 top-2 bottom-2 w-[2px] bg-[var(--line)] rounded-full" />
          {/* Active glowing progress fill */}
          <div
            className="absolute left-2 top-2 w-[2px] bg-[var(--ink)] rounded-full transition-all duration-500"
            style={{ height: `${Math.min(100, progressPct)}%` }}
          />

          <div className="space-y-12 sm:space-y-32 py-4 sm:py-8">
            {milestones.map((m, i) => {
              const isActive = i === activeIdx;
              return (
                <div
                  key={m.title}
                  ref={(el) => {
                    itemRefs.current[i] = el;
                  }}
                  onClick={() => setActiveIdx(i)}
                  className={`relative cursor-pointer transition-all duration-500 ${
                    isActive ? 'opacity-100' : 'opacity-40 hover:opacity-75'
                  }`}
                >
                  {/* Node dot on the rail */}
                  <span
                    className={`absolute -left-[29px] sm:-left-[37px] top-1.5 w-3.5 h-3.5 rounded-full border-2 transition-all duration-300 ${
                      isActive
                        ? 'bg-[var(--ink)] border-[var(--ink)] scale-110 shadow-[0_0_16px_rgba(255,255,255,0.45)]'
                        : 'bg-[var(--bg)] border-[var(--ink-soft)]'
                    }`}
                  />
                  <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--ink-soft)] mb-2">
                    {m.range}
                  </div>
                  <h3 className="font-head font-extrabold text-2xl sm:text-3xl text-[var(--ink)] tracking-tight leading-tight">
                    {m.title}
                  </h3>
                  <p className="text-sm text-[var(--ink-soft)] mt-1 mb-4">{m.org}</p>
                  <ul className="space-y-2 text-sm text-[var(--ink-soft)] leading-relaxed">
                    {m.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2.5">
                        <span className="text-[var(--accent)] mt-0.5">—</span>
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

/** 6. Scope & Timeline Estimator (#estimator) */
export const ScopeEstimator: React.FC = () => {
  const [arch, setArch] = useState(ARCH_TYPES[1].id);
  const [pace, setPace] = useState(PACES[1].id);
  const [addons, setAddons] = useState<string[]>([]);

  const selectedArch = ARCH_TYPES.find((a) => a.id === arch) || ARCH_TYPES[0];
  const selectedPace = PACES.find((p) => p.id === pace) || PACES[1];
  const addonDays = ADDONS.filter((a) => addons.includes(a.id)).reduce((s, a) => s + a.days, 0);
  const totalDays = Math.max(5, Math.round((selectedArch.days + addonDays) * selectedPace.mult));

  const toggleAddon = (id: string) =>
    setAddons((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));

  const summaryText = `Hi Swaraj! Project Estimate: ${selectedArch.label} | Pace: ${selectedPace.label} | Add-ons: ${
    addons.length ? addons.join(', ') : 'None'
  } | Est. Turnaround: ~${totalDays} business days.`;

  return (
    <section
      id="estimator"
      className="py-20 sm:py-28 px-5 sm:px-8"
      style={{ backgroundColor: 'var(--bg-alt)' }}
    >
      <AnimatedContent distance={52} duration={0.85} blur={4} className="max-w-[1140px] mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <span className="sah-label mb-3">// SCOPE &amp; TIMELINE ESTIMATOR</span>
            <h2 className="sah-h2">
              Configure Your <span className="text-[var(--accent)]">Project Scope.</span>
            </h2>
          </div>
          <div className="px-5 py-2.5 rounded-full bg-[var(--accent)] text-white font-mono text-sm font-bold shadow-lg w-fit">
            Turnaround: ~{totalDays} Days
          </div>
        </div>

        <div className="grid lg:grid-cols-12 gap-6">
          <div className="lg:col-span-8 space-y-6">
            {/* 1. Architecture */}
            <div className="grid sm:grid-cols-2 gap-3">
              {ARCH_TYPES.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setArch(item.id)}
                  className={`text-left p-4 rounded-2xl border transition-all ${
                    arch === item.id
                      ? 'bg-[var(--card)] border-[var(--accent)] ring-2 ring-[var(--accent)]/25'
                      : 'bg-[var(--card)]/70 border-[var(--line)] hover:border-[var(--accent)]/60'
                  }`}
                >
                  <div className="font-head font-bold text-base text-[var(--ink)]">{item.label}</div>
                  <p className="text-xs text-[var(--ink-soft)] mt-1">{item.desc}</p>
                </button>
              ))}
            </div>

            {/* 2. Delivery Pace */}
            <div className="flex flex-wrap gap-2">
              {PACES.map((p) => (
                <button
                  key={p.id}
                  onClick={() => setPace(p.id)}
                  className={`px-4 py-2 rounded-full text-xs font-bold border transition-all ${
                    pace === p.id
                      ? 'bg-[var(--ink)] text-[var(--bg)] border-[var(--ink)]'
                      : 'bg-[var(--card)] text-[var(--ink)] border-[var(--line)]'
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>

            {/* 3. Add-ons */}
            <div className="grid sm:grid-cols-2 gap-2.5">
              {ADDONS.map((a) => {
                const checked = addons.includes(a.id);
                return (
                  <button
                    key={a.id}
                    onClick={() => toggleAddon(a.id)}
                    className={`flex items-center gap-2.5 p-3.5 rounded-xl border text-left text-xs font-semibold transition-all ${
                      checked
                        ? 'bg-[var(--accent-soft)] border-[var(--accent)] text-[var(--accent-ink)]'
                        : 'bg-[var(--card)] border-[var(--line)] text-[var(--ink)]'
                    }`}
                  >
                    <CheckCircle2 className={`w-4 h-4 shrink-0 ${checked ? 'opacity-100' : 'opacity-25'}`} />
                    <span>{a.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Summary Box */}
          <div className="lg:col-span-4 rounded-[26px] bg-[var(--card)] border border-[var(--line)] p-6 flex flex-col justify-between shadow-lg">
            <div className="space-y-4">
              <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[var(--accent)] font-bold">
                <TrendingUp className="w-4 h-4" /> Proposal Summary
              </div>
              <div>
                <div className="text-[11px] font-mono text-[var(--ink-soft)] uppercase">Project Type</div>
                <div className="font-head font-bold text-lg text-[var(--ink)]">{selectedArch.label}</div>
              </div>
              <div>
                <div className="text-[11px] font-mono text-[var(--ink-soft)] uppercase">Estimated Duration</div>
                <div className="font-head font-extrabold text-3xl text-[var(--accent)]">
                  ~{totalDays} business days
                </div>
              </div>
              <div className="text-xs text-[var(--ink-soft)]">
                Pace: <strong className="text-[var(--ink)]">{selectedPace.label}</strong>
              </div>
            </div>

            <div className="space-y-2.5 pt-6">
              <a
                href={`https://wa.me/${PROFILE.phoneRaw}?text=${encodeURIComponent(summaryText)}`}
                target="_blank"
                rel="noreferrer"
                className="w-full py-3 rounded-full bg-[var(--accent)] text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 hover:opacity-95"
              >
                <MessageCircle className="w-4 h-4" /> WhatsApp Estimate
              </a>
              <a
                href={`mailto:${PROFILE.email}?subject=${encodeURIComponent('Project Estimate Inquiry')}&body=${encodeURIComponent(summaryText)}`}
                className="w-full py-3 rounded-full bg-[var(--bg)] border border-[var(--line)] text-[var(--ink)] font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 hover:border-[var(--accent)]"
              >
                <Mail className="w-4 h-4" /> Email Estimate <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </AnimatedContent>
    </section>
  );
};

/** 7. Photos of Swaraj Patil (Google Images SEO + Instagram @swaraj.frr) */
export const SocialNarrative: React.FC = () => (
  <section id="social" className="py-12 sm:py-24 px-5 sm:px-8 max-w-[1220px] mx-auto">
    <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
      <div>
        <span className="sah-label mb-3">// PHOTOS</span>
        <h2 className="sah-h2">
          Photos of <span className="text-[var(--accent)]">Swaraj Patil.</span>
        </h2>
        <p className="text-sm text-[var(--ink-soft)] mt-3 max-w-xl">
          Real portraits of Swaraj Patil in Nashik, Maharashtra — blending software engineering,
          UI/UX craft, and acoustic guitar. Follow on{' '}
          <strong className="text-[var(--ink)]">{PROFILE.instagramHandle}</strong>.
        </p>
      </div>
      <a
        href={PROFILE.instagramUrl}
        target="_blank"
        rel="noreferrer"
        className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[var(--accent)] text-white font-bold text-xs uppercase tracking-wider w-fit hover:opacity-95"
      >
        <Instagram className="w-4 h-4" /> View Instagram Feed
      </a>
    </div>

    <AnimatedContent distance={48} duration={0.8} stagger={0.1} className="grid sm:grid-cols-3 gap-5">
      {[
        {
          img: './images/swaraj-patil-nashik.webp',
          alt: 'Swaraj Patil by the river in Nashik, Maharashtra at evening',
          caption: 'Swaraj Patil — Nashik, Maharashtra',
          width: 888,
          height: 1080,
          label: 'Swaraj Patil · Nashik',
        },
        {
          img: './images/swaraj-patil-portrait.webp',
          alt: 'Swaraj Patil outdoor portrait in Nashik',
          caption: 'Swaraj Patil — Web & App Developer, UI/UX Designer',
          width: 900,
          height: 1200,
          label: 'Swaraj Patil · Portrait',
        },
        {
          img: './images/swaraj-patil-guitar.webp',
          alt: 'Swaraj Patil playing acoustic guitar',
          caption: 'Swaraj Patil — Trinity Certified Acoustic Guitarist',
          width: 853,
          height: 1280,
          label: 'Swaraj Patil · Guitar',
        },
      ].map((card) => (
        <figure
          key={card.img}
          className="relative rounded-[24px] overflow-hidden border border-[var(--line)] bg-[var(--card)] group"
        >
          <div className="aspect-[4/5] overflow-hidden bg-zinc-900">
            <img
              src={card.img}
              alt={card.alt}
              width={card.width}
              height={card.height}
              loading="lazy"
              className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
            />
          </div>
          <figcaption className="p-4 border-t border-[var(--line)]">
            <span className="block font-mono text-[11px] font-bold uppercase tracking-wider text-[var(--accent)]">
              {card.label}
            </span>
            <span className="block text-xs text-[var(--ink-soft)] mt-0.5">{card.caption}</span>
          </figcaption>
        </figure>
      ))}
    </AnimatedContent>
  </section>
);

/** 8. Verified Executive Resume Modal Trigger Button helper */
export const ResumeButton: React.FC<{ onClick: () => void }> = ({ onClick }) => (
  <button
    onClick={onClick}
    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--card)] border border-[var(--line)] hover:border-[var(--accent)] font-mono text-xs font-bold text-[var(--ink)] transition-colors"
  >
    <FileText className="w-3.5 h-3.5 text-[var(--accent)]" /> View Verified Resume / CV
  </button>
);
