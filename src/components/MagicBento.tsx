'use client';

import React, { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { HugeiconsIcon } from '@hugeicons/react';
import {
  FigmaIcon,
  FingerPrintIcon,
  GitBranchIcon,
  GithubIcon,
  Key01Icon,
  NotionIcon,
  SlackIcon,
  SparklesIcon,
  Tick02Icon,
} from '@hugeicons/core-free-icons';

import './MagicBento.css';

const useIsomorphicLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

export type MagicBentoVisual =
  | 'analytics'
  | 'dashboard'
  | 'collaboration'
  | 'automation'
  | 'integration'
  | 'security';

export interface MagicBentoItem {
  id?: string | number;
  label?: string;
  title?: string;
  description?: string;
  icon?: React.ReactNode;
  image?: string;
  visual?: MagicBentoVisual | React.ReactNode;
  content?: React.ReactNode;
  href?: string;
  target?: string;
  rel?: string;
  onClick?: (e: React.MouseEvent) => void;
  colSpan?: number;
  rowSpan?: number;
}

export interface MagicBentoProps {
  items?: MagicBentoItem[];
  columns?: number;
  rowHeight?: number;
  gap?: number;
  radius?: number;
  theme?: 'dark' | 'light';
  glowColor?: string;
  textAutoHide?: boolean;
  enableBorderGlow?: boolean;
  enableSpotlight?: boolean;
  spotlightRadius?: number;
  enableStars?: boolean;
  particleCount?: number;
  enableTilt?: boolean;
  enableMagnetism?: boolean;
  clickEffect?: boolean;
  intro?: boolean;
  disableAnimations?: boolean;
  onItemClick?: (item: MagicBentoItem, index: number) => void;
  className?: string;
  style?: React.CSSProperties;
}

const THEMES: Record<'dark' | 'light', Record<string, string | number>> = {
  dark: {
    '--mb-surface': 'linear-gradient(180deg, #1a1820 0%, #121116 100%)',
    '--mb-edge': 'rgba(255, 255, 255, 0.07)',
    '--mb-highlight': 'rgba(255, 255, 255, 0.06)',
    '--mb-shadow': '0 24px 48px -28px rgba(0, 0, 0, 0.85), 0 8px 18px -12px rgba(0, 0, 0, 0.6)',
    '--mb-tile': 'linear-gradient(180deg, #3a3644 0%, #27242f 100%)',
    '--mb-tile-edge': 'rgba(255, 255, 255, 0.07)',
    '--mb-tile-highlight': 'rgba(255, 255, 255, 0.12)',
    '--mb-tile-shadow': '0 4px 10px -4px rgba(0, 0, 0, 0.7)',
    '--mb-well': 'rgba(255, 255, 255, 0.03)',
    '--mb-well-edge': 'rgba(255, 255, 255, 0.06)',
    '--mb-ink': '#f4f4f5',
    '--mb-muted': 'rgba(244, 244, 245, 0.6)',
    '--mb-faint': 'rgba(244, 244, 245, 0.3)',
    '--mb-line': 'rgba(244, 244, 245, 0.1)',
    '--mb-secondary': '#a1a1aa',
    '--mb-secondary-ink': '#121016',
    '--mb-cursor-stroke': 'rgba(18, 16, 22, 0.9)',
    '--mb-ring': 'rgba(18, 16, 22, 0.85)',
    '--mb-focus': 'rgba(244, 244, 245, 0.5)',
    '--mb-glow-alpha': 0.85,
    '--mb-spot-alpha': 0.07,
  },
  light: {
    '--mb-surface': 'linear-gradient(180deg, #ffffff 0%, #f7f7f9 100%)',
    '--mb-edge': 'rgba(24, 24, 27, 0.08)',
    '--mb-highlight': 'rgba(255, 255, 255, 1)',
    '--mb-shadow': '0 24px 48px -30px rgba(24, 24, 27, 0.28), 0 8px 18px -14px rgba(24, 24, 27, 0.16)',
    '--mb-tile': 'linear-gradient(180deg, #ffffff 0%, #f6f6f8 100%)',
    '--mb-tile-edge': 'rgba(24, 24, 27, 0.08)',
    '--mb-tile-highlight': 'rgba(255, 255, 255, 1)',
    '--mb-tile-shadow': '0 4px 10px -5px rgba(24, 24, 27, 0.22)',
    '--mb-well': 'rgba(24, 24, 27, 0.025)',
    '--mb-well-edge': 'rgba(24, 24, 27, 0.06)',
    '--mb-ink': '#18181b',
    '--mb-muted': 'rgba(24, 24, 27, 0.6)',
    '--mb-faint': 'rgba(24, 24, 27, 0.3)',
    '--mb-line': 'rgba(24, 24, 27, 0.08)',
    '--mb-secondary': '#71717a',
    '--mb-secondary-ink': '#ffffff',
    '--mb-cursor-stroke': '#ffffff',
    '--mb-ring': '#ffffff',
    '--mb-focus': 'rgba(24, 24, 27, 0.4)',
    '--mb-glow-alpha': 0.5,
    '--mb-spot-alpha': 0.035,
  },
};

const INK: Record<'dark' | 'light', number[]> = { dark: [244, 244, 245], light: [24, 24, 27] };
const MIN_CELL = 150;
const MIN_PAIR = 200;
const STAGGER = 80;
const TILT = 6;
const MAGNET = 6;

const DEFAULT_ITEMS: MagicBentoItem[] = [
  { title: 'Analytics', description: 'Track live revenue & traffic', visual: 'analytics' },
  { title: 'Dashboard', description: 'Centralized owner data view', visual: 'dashboard' },
  { title: 'Collaboration', description: 'Seamless team workflows', visual: 'collaboration', colSpan: 2, rowSpan: 2 },
  { title: 'Automation', description: 'WhatsApp & CI pipelines', visual: 'automation', colSpan: 2, rowSpan: 2 },
  { title: 'Integration', description: 'Connect Sheets, IG & UPI', visual: 'integration' },
  { title: 'Security', description: 'Zero-leak server secrets', visual: 'security' },
];

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));
const vars = (values: Record<string, string | number>) => values as React.CSSProperties;

const parseRgb = (value?: string): number[] | null => {
  if (!value) return null;
  const text = String(value).trim();
  const hex = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(text);
  if (hex) {
    const full = hex[1].length === 3 ? hex[1].replace(/./g, (d) => d + d) : hex[1];
    return [0, 2, 4].map((i) => parseInt(full.slice(i, i + 2), 16));
  }
  const numbers = text.match(/[\d.]+/g);
  if (numbers && numbers.length >= 3 && /^(rgba?\(|[\d.\s,]+$)/i.test(text)) {
    return numbers.slice(0, 3).map((ch) => clamp(Math.round(parseFloat(ch)), 0, 255));
  }
  return null;
};

const inkFor = (rgb: number[]) => {
  const [r, g, b] = rgb.map((c) => c / 255);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b > 0.55 ? '#121016' : '#ffffff';
};

const CHART = [3.1, 3.8, 3.5, 4.9, 4.4, 5.8, 5.3, 6.9, 6.5, 8.2, 9.4, 12.4];

const curve = (values: number[], width: number, height: number) => {
  const top = 6;
  const bottom = 2;
  const low = Math.min(...values) * 0.7;
  const high = Math.max(...values);
  const points = values.map((value, index) => [
    (index / (values.length - 1)) * width,
    top + (1 - (value - low) / (high - low)) * (height - top - bottom),
  ]);
  const count = points.length;
  const slopes: number[] = [];
  for (let i = 0; i < count - 1; i++) {
    slopes.push((points[i + 1][1] - points[i][1]) / (points[i + 1][0] - points[i][0]));
  }
  const tangents = points.map((_, i) => {
    if (i === 0) return slopes[0];
    if (i === count - 1) return slopes[count - 2];
    return slopes[i - 1] * slopes[i] > 0 ? (slopes[i - 1] + slopes[i]) / 2 : 0;
  });
  for (let i = 0; i < count - 1; i++) {
    if (slopes[i] === 0) {
      tangents[i] = 0;
      tangents[i + 1] = 0;
      continue;
    }
    const a = tangents[i] / slopes[i];
    const b = tangents[i + 1] / slopes[i];
    const length = a * a + b * b;
    if (length > 9) {
      const scale = 3 / Math.sqrt(length);
      tangents[i] = scale * a * slopes[i];
      tangents[i + 1] = scale * b * slopes[i];
    }
  }
  let line = `M${points[0][0].toFixed(2)},${points[0][1].toFixed(2)}`;
  const samples: number[][] = [];
  for (let i = 0; i < count - 1; i++) {
    const [x0, y0] = points[i];
    const [x1, y1] = points[i + 1];
    const third = (x1 - x0) / 3;
    const c1 = [x0 + third, y0 + tangents[i] * third];
    const c2 = [x1 - third, y1 - tangents[i + 1] * third];
    line += ` C${c1[0].toFixed(2)},${c1[1].toFixed(2)} ${c2[0].toFixed(2)},${c2[1].toFixed(2)} ${x1.toFixed(2)},${y1.toFixed(2)}`;
    for (let step = 0; step < 12; step++) {
      const t = step / 12;
      const u = 1 - t;
      samples.push([
        u * u * u * x0 + 3 * u * u * t * c1[0] + 3 * u * t * t * c2[0] + t * t * t * x1,
        u * u * u * y0 + 3 * u * u * t * c1[1] + 3 * u * t * t * c2[1] + t * t * t * y1,
      ]);
    }
  }
  samples.push(points[count - 1]);
  const area = `${line} L${width.toFixed(2)},${height.toFixed(2)} L0,${height.toFixed(2)} Z`;
  return { line, area, samples };
};

const sampleAt = (samples: number[][], x: number) => {
  let index = 1;
  while (index < samples.length - 1 && samples[index][0] < x) index++;
  const [x0, y0] = samples[index - 1];
  const [x1, y1] = samples[index];
  const t = x1 === x0 ? 0 : clamp((x - x0) / (x1 - x0), 0, 1);
  return y0 + (y1 - y0) * t;
};

const AnalyticsVisual: React.FC = () => {
  const chartRef = useRef<HTMLDivElement>(null);
  const plotRef = useRef<HTMLDivElement>(null);
  const scrubRef = useRef<HTMLSpanElement>(null);
  const dotRef = useRef<HTMLSpanElement>(null);
  const valueRef = useRef<HTMLSpanElement>(null);
  const noteRef = useRef<HTMLSpanElement>(null);
  const [size, setSize] = useState<{ width: number; height: number } | null>(null);

  useIsomorphicLayoutEffect(() => {
    const plot = plotRef.current;
    if (!plot) return;
    const update = () => {
      const next = { width: plot.clientWidth, height: plot.clientHeight };
      setSize((prev) => (prev && prev.width === next.width && prev.height === next.height ? prev : next));
    };
    update();
    const observer = new ResizeObserver(update);
    observer.observe(plot);
    return () => observer.disconnect();
  }, []);

  const shape = useMemo(
    () => (size && size.width > 4 && size.height > 4 ? curve(CHART, size.width, size.height) : null),
    [size]
  );

  const scrub = (event: React.PointerEvent) => {
    const plot = plotRef.current;
    const chart = chartRef.current;
    const line = scrubRef.current;
    const dot = dotRef.current;
    const label = valueRef.current;
    const note = noteRef.current;
    if (!shape || !plot || !chart || !line || !dot || !label || !note) return;
    const rect = plot.getBoundingClientRect();
    const x = clamp(event.clientX - rect.left, 0, rect.width);
    const y = sampleAt(shape.samples, x);
    const position = (x / Math.max(1, rect.width)) * (CHART.length - 1);
    const index = Math.floor(position);
    const next = Math.min(CHART.length - 1, index + 1);
    const value = CHART[index] + (CHART[next] - CHART[index]) * (position - index);
    chart.dataset.scrub = '';
    line.style.transform = `translateX(${x.toFixed(1)}px)`;
    dot.style.transform = `translateY(${y.toFixed(1)}px)`;
    label.textContent = `${value.toFixed(1)}k`;
    note.textContent = `Oct ${Math.round(position) + 1}`;
  };

  const rest = () => {
    if (chartRef.current) delete chartRef.current.dataset.scrub;
    if (valueRef.current) valueRef.current.textContent = `${CHART[CHART.length - 1].toFixed(1)}k`;
    if (noteRef.current) noteRef.current.textContent = '+18%';
  };

  return (
    <div ref={chartRef} className="magic-bento__chart" onPointerMove={scrub} onPointerDown={scrub} onPointerLeave={rest}>
      <div className="magic-bento__figure">
        <span ref={valueRef} className="magic-bento__figure-value">{CHART[CHART.length - 1].toFixed(1)}k</span>
        <span ref={noteRef} className="magic-bento__figure-note">+18%</span>
      </div>
      <div ref={plotRef} className="magic-bento__plot">
        {shape && size && (
          <svg viewBox={`0 0 ${size.width} ${size.height}`} aria-hidden="true">
            <path className="magic-bento__chart-area" d={shape.area} />
            <path className="magic-bento__chart-line" d={shape.line} pathLength="1" />
          </svg>
        )}
        <span ref={scrubRef} className="magic-bento__scrub"><span ref={dotRef} className="magic-bento__scrub-dot" /></span>
      </div>
    </div>
  );
};

const BARS = [42, 58, 49, 71, 63, 88, 76];

const DashboardVisual: React.FC = () => (
  <div className="magic-bento__bars">
    <div className="magic-bento__figure">
      <span className="magic-bento__figure-value">$18.4k</span>
      <span className="magic-bento__figure-note">Monthly</span>
    </div>
    <div className="magic-bento__bars-plot">
      {BARS.map((height, index) => (
        <span
          key={index}
          className="magic-bento__bar"
          data-peak={height === Math.max(...BARS) ? '' : undefined}
          style={vars({ '--h': height / 100, '--i': index })}
        />
      ))}
    </div>
  </div>
);

const ARROW = (
  <svg width="16" height="18" viewBox="0 0 16 18" aria-hidden="true">
    <path d="M2.2 1.6 13.4 9.9c.5.4.3 1.2-.4 1.3l-4.6.6-2.2 4.2c-.3.6-1.2.5-1.4-.1L1.2 2.4c-.2-.6.5-1.1 1-.8Z" strokeWidth="1.2" strokeLinejoin="round" />
  </svg>
);

const CollaborationVisual: React.FC = () => (
  <div className="magic-bento__collab magic-bento__well">
    <span className="magic-bento__doc-title">Launch plan</span>
    <div className="magic-bento__lines">
      <span className="magic-bento__line" style={vars({ '--w': '92%' })} />
      <span className="magic-bento__line" style={vars({ '--w': '78%' })} />
      <span className="magic-bento__line" style={vars({ '--w': '86%' })} />
      <span className="magic-bento__line" style={vars({ '--w': '44%' })} />
      <span className="magic-bento__line magic-bento__line--gap" style={vars({ '--w': '88%' })} />
      <span className="magic-bento__line" style={vars({ '--w': '70%' })}>
        <span className="magic-bento__selection" style={vars({ '--from': '18%', '--span': '58%' })}>
          <span className="magic-bento__caret" />
        </span>
      </span>
      <span className="magic-bento__line" style={vars({ '--w': '82%' })} />
    </div>
    <span className="magic-bento__cursor magic-bento__cursor--primary" style={vars({ '--x': '58%', '--y': '52%', '--i': 0, '--path': 'magic-bento-path-a' })}>
      {ARROW}<span className="magic-bento__cursor-name">Swaraj</span>
    </span>
    <span className="magic-bento__cursor magic-bento__cursor--secondary" style={vars({ '--x': '30%', '--y': '24%', '--i': 1, '--path': 'magic-bento-path-b' })}>
      {ARROW}<span className="magic-bento__cursor-name">Client</span>
    </span>
  </div>
);

const STEPS = [
  { label: 'Order DM', time: '0.4s' },
  { label: 'Stock Check', time: '0.8s' },
  { label: 'Confirm UPI', time: '1.2s' },
  { label: 'Update Sheet', time: '0.5s' },
];

const AutomationVisual: React.FC = () => (
  <div className="magic-bento__flow" style={vars({ '--n': STEPS.length })}>
    <div className="magic-bento__flow-trigger magic-bento__tile">
      <span className="magic-bento__flow-glyph">
        <HugeiconsIcon icon={GitBranchIcon} size={15} strokeWidth={1.8} />
      </span>
      <span className="magic-bento__flow-copy">
        <span className="magic-bento__flow-name">WhatsApp Order Hook</span>
        <span className="magic-bento__flow-meta magic-bento__flow-hash">swaraj-hub</span>
      </span>
    </div>
    <ol className="magic-bento__steps magic-bento__well">
      <span className="magic-bento__rail" aria-hidden="true"><span className="magic-bento__rail-fill" /></span>
      {STEPS.map((step, index) => (
        <li key={step.label} className="magic-bento__step" style={vars({ '--i': index })}>
          <span className="magic-bento__status">
            <span className="magic-bento__pending" />
            <span className="magic-bento__spinner" />
            <span className="magic-bento__done"><HugeiconsIcon icon={Tick02Icon} size={11} strokeWidth={2.6} /></span>
          </span>
          {step.label}
          <span className="magic-bento__step-time">{step.time}</span>
        </li>
      ))}
    </ol>
  </div>
);

const APPS = [
  { icon: SlackIcon, x: '17%', y: '24%' },
  { icon: GithubIcon, x: '83%', y: '24%' },
  { icon: FigmaIcon, x: '17%', y: '78%' },
  { icon: NotionIcon, x: '83%', y: '78%' },
];

const IntegrationVisual: React.FC = () => (
  <div className="magic-bento__hub">
    <svg className="magic-bento__hub-links" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
      {APPS.map((app) => (
        <line key={app.x + app.y} x1={parseFloat(app.x)} y1={parseFloat(app.y)} x2="50" y2="51" pathLength="1" />
      ))}
    </svg>
    {APPS.map((app, index) => (
      <span key={`packet-${index}`} className="magic-bento__packet" style={vars({ '--x': app.x, '--y': app.y, '--i': index })} />
    ))}
    {APPS.map((app, index) => (
      <span key={app.x + app.y} className="magic-bento__hub-node magic-bento__tile" style={vars({ '--x': app.x, '--y': app.y, '--s': '26px', '--i': index + 1 })}>
        <HugeiconsIcon icon={app.icon} size={14} strokeWidth={1.8} />
      </span>
    ))}
    <span className="magic-bento__hub-node magic-bento__tile" style={vars({ '--x': '50%', '--y': '51%', '--s': '34px', '--i': 0 })}>
      <HugeiconsIcon icon={SparklesIcon} size={17} strokeWidth={1.8} />
    </span>
  </div>
);

const SETTINGS = [
  { icon: Key01Icon, label: 'ENV Keys' },
  { icon: FingerPrintIcon, label: 'Zero Leak' },
];

const SecurityVisual: React.FC = () => (
  <div className="magic-bento__shield">
    {SETTINGS.map((setting, index) => (
      <div key={setting.label} className="magic-bento__setting magic-bento__tile">
        <HugeiconsIcon icon={setting.icon} size={14} strokeWidth={1.8} />
        <span className="magic-bento__setting-label">{setting.label}</span>
        <span className="magic-bento__switch" style={vars({ '--i': index })} />
      </div>
    ))}
  </div>
);

const VISUALS: Record<MagicBentoVisual, React.FC> = {
  analytics: AnalyticsVisual,
  dashboard: DashboardVisual,
  collaboration: CollaborationVisual,
  automation: AutomationVisual,
  integration: IntegrationVisual,
  security: SecurityVisual,
};

const REPLAY = new Set(['magic-bento-draw', 'magic-bento-fade', 'magic-bento-grow', 'magic-bento-pop', 'magic-bento-select', 'magic-bento-wait', 'magic-bento-run', 'magic-bento-check', 'magic-bento-rail', 'magic-bento-switch-track', 'magic-bento-switch-knob']);
const FLOW = new Set(['magic-bento-wait', 'magic-bento-run', 'magic-bento-check', 'magic-bento-rail', 'magic-bento-fade']);
const finite = (a: Animation) => {
  const t = a.effect?.getTiming?.();
  return t ? t.iterations !== Infinity : false;
};
const nameOf = (a: Animation) => (a as CSSAnimation).animationName || '';

const MagicBento: React.FC<MagicBentoProps> = ({
  items = DEFAULT_ITEMS,
  columns = 4,
  rowHeight = 200,
  gap = 12,
  radius = 20,
  theme = 'dark',
  glowColor,
  textAutoHide = true,
  enableBorderGlow = true,
  enableSpotlight = true,
  spotlightRadius = 300,
  enableStars = false,
  particleCount = 24,
  enableTilt = false,
  enableMagnetism = false,
  clickEffect = true,
  intro = true,
  disableAnimations = false,
  onItemClick,
  className = '',
  style,
}) => {
  const rootRef = useRef<HTMLDivElement>(null);
  const cellRefs = useRef<(HTMLDivElement | null)[]>([]);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);
  const starRefs = useRef<(HTMLCanvasElement | null)[]>([]);
  const engineRef = useRef<{ sync: () => void } | null>(null);
  const [cols, setCols] = useState(Math.max(1, Math.round(columns)));

  const palette = theme === 'light' ? 'light' : 'dark';
  const glow = parseRgb(glowColor) ?? INK[palette];
  const settingsRef = useRef({
    items,
    columns: Math.max(1, Math.round(columns)),
    gap: Math.max(0, gap),
    enableBorderGlow,
    enableSpotlight,
    spotlightRadius: Math.max(40, spotlightRadius),
    enableStars,
    particleCount: clamp(Math.round(particleCount), 0, 120),
    enableTilt,
    enableMagnetism,
    clickEffect,
    intro,
    disableAnimations,
    onItemClick,
    glow,
  });
  settingsRef.current = {
    items,
    columns: Math.max(1, Math.round(columns)),
    gap: Math.max(0, gap),
    enableBorderGlow,
    enableSpotlight,
    spotlightRadius: Math.max(40, spotlightRadius),
    enableStars,
    particleCount: clamp(Math.round(particleCount), 0, 120),
    enableTilt,
    enableMagnetism,
    clickEffect,
    intro,
    disableAnimations,
    onItemClick,
    glow,
  };

  useIsomorphicLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const motion = !settingsRef.current.disableAnimations && !reduced;
    const playIntro = motion && settingsRef.current.intro;
    if (motion) root.dataset.motion = '';
    else delete root.dataset.motion;
    if (playIntro) root.dataset.intro = '';
    else delete root.dataset.intro;

    const pointer = { x: -1e5, y: -1e5, inside: false, down: -1 };
    const light = { x: -1e5, y: -1e5, near: 0, ready: false };
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const states: any[] = [];
    const wave = { x: 0, y: 0, t: -1, duration: 1.1, reach: 800 };
    let rects: (DOMRect | null)[] = [];
    let bounds: DOMRect | null = null;
    let dirty = true;
    let raf = 0;
    let last = 0;
    let visible = true;
    let entered = !playIntro;
    let settleTimer = 0;
    let introTimer = 0;
    const lastFlow: number[] = [];

    const stateFor = (i: number) => {
      if (!states[i]) {
        states[i] = { hot: 0, rx: 0, ry: 0, tx: 0, ty: 0, vrx: 0, vry: 0, vtx: 0, vty: 0, press: 1, vpress: 0, stars: 0, particles: null, active: false, written: {} };
      }
      return states[i];
    };

    const write = (el: HTMLElement, st: { written: Record<string, string> }, name: string, val: string) => {
      if (st.written[name] === val) return;
      st.written[name] = val;
      el.style.setProperty(name, val);
    };

    const measure = () => {
      dirty = false;
      bounds = root.getBoundingClientRect();
      rects = cellRefs.current.map((c) => (c ? c.getBoundingClientRect() : null));
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      starRefs.current.forEach((canvas, i) => {
        const rect = rects[i];
        if (!canvas || !rect) return;
        const w = Math.max(1, Math.round(rect.width * ratio));
        const h = Math.max(1, Math.round(rect.height * ratio));
        if (canvas.width !== w || canvas.height !== h) {
          canvas.width = w;
          canvas.height = h;
        }
      });
    };

    const seed = (i: number, rect: DOMRect) => {
      const count = settingsRef.current.particleCount;
      const st = stateFor(i);
      if (st.particles && st.particles.length === count) return st.particles;
      st.particles = Array.from({ length: count }, () => ({
        x: Math.random() * rect.width,
        y: Math.random() * rect.height,
        vx: (Math.random() - 0.5) * 6,
        vy: -4 - Math.random() * 10,
        size: 0.6 + Math.random() * 1.1,
        phase: Math.random() * Math.PI * 2,
        rate: 1.2 + Math.random() * 2.4,
      }));
      return st.particles;
    };

    const drawStars = (i: number, rect: DOMRect, st: ReturnType<typeof stateFor>, lx: number, ly: number, dt: number, now: number) => {
      const canvas = starRefs.current[i];
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      const ratio = canvas.width / Math.max(1, rect.width);
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      if (st.stars < 0.004) return;
      const s = settingsRef.current;
      const particles = seed(i, rect);
      const reach = s.spotlightRadius * 0.75;
      const [r, g, b] = s.glow;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      for (const p of particles) {
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        if (p.y < -4) { p.y = rect.height + 4; p.x = Math.random() * rect.width; }
        if (p.x < -4) p.x = rect.width + 4;
        if (p.x > rect.width + 4) p.x = -4;
        const d = Math.hypot(p.x - lx, p.y - ly) / reach;
        if (d >= 1) continue;
        const falloff = 1 - d * d * (3 - 2 * d);
        const tw = 0.55 + 0.45 * Math.sin(now * 0.001 * p.rate + p.phase);
        const alpha = st.stars * falloff * tw;
        if (alpha < 0.01) continue;
        ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const replay = (card: HTMLElement, filter: Set<string>) => {
      if (!motion || !card.getAnimations) return;
      for (const a of card.getAnimations({ subtree: true })) {
        if (!filter.has(nameOf(a)) || !finite(a)) continue;
        const target = a.effect instanceof KeyframeEffect ? a.effect.target : null;
        if (target instanceof Element && target.classList.contains('magic-bento__cursor')) continue;
        a.currentTime = 0;
        a.play();
      }
    };

    const startWave = (x: number, y: number, duration: number) => {
      if (!motion || !bounds) return;
      wave.x = x; wave.y = y; wave.t = 0; wave.duration = duration;
      wave.reach = Math.max(
        Math.hypot(x - bounds.left, y - bounds.top),
        Math.hypot(x - bounds.right, y - bounds.top),
        Math.hypot(x - bounds.left, y - bounds.bottom),
        Math.hypot(x - bounds.right, y - bounds.bottom)
      ) + 140;
    };

    const frame = (now: number) => {
      raf = 0;
      const dt = Math.min(0.05, (now - last) / 1000 || 0);
      last = now;
      if (dirty) measure();
      const s = settingsRef.current;
      let busy = false;
      const margin = s.spotlightRadius * 0.5;
      const near = pointer.inside && bounds && pointer.x > bounds.left - margin && pointer.x < bounds.right + margin && pointer.y > bounds.top - margin && pointer.y < bounds.bottom + margin ? 1 : 0;
      if (!light.ready && near) { light.x = pointer.x; light.y = pointer.y; light.ready = true; }
      const follow = 1 - Math.exp(-dt / 0.05);
      light.x += (pointer.x - light.x) * follow;
      light.y += (pointer.y - light.y) * follow;
      const fade = 1 - Math.exp(-dt / (near > light.near ? 0.12 : 0.4));
      light.near += (near - light.near) * fade;
      if (Math.abs(near - light.near) < 0.002) light.near = near; else busy = true;
      if (Math.abs(pointer.x - light.x) + Math.abs(pointer.y - light.y) > 0.3) busy = true;

      let waveRadius = 0, waveAlpha = 0;
      if (wave.t >= 0) {
        wave.t += dt;
        const progress = Math.min(1, wave.t / wave.duration);
        waveRadius = wave.reach * (1 - Math.pow(1 - progress, 2.2));
        waveAlpha = Math.pow(1 - progress, 1.3);
        if (progress >= 1) { wave.t = -1; waveAlpha = 0; } else busy = true;
      }

      cardRefs.current.forEach((card, i) => {
        const rect = rects[i];
        if (!card || !rect) return;
        const st = stateFor(i);
        const lx = light.x - rect.left;
        const ly = light.y - rect.top;
        const px = pointer.x - rect.left;
        const py = pointer.y - rect.top;
        const inside = pointer.inside && entered && px >= 0 && py >= 0 && px <= rect.width && py <= rect.height;

        if (inside !== st.active) {
          st.active = inside;
          if (inside) {
            card.dataset.active = '';
            if (now - (lastFlow[i] || -1e9) > 3200 && card.querySelector('.magic-bento__steps')) {
              lastFlow[i] = now;
              replay(card, FLOW);
            }
          } else delete card.dataset.active;
        }

        const hotTarget = inside && s.enableSpotlight ? 1 : 0;
        st.hot += (hotTarget - st.hot) * (1 - Math.exp(-dt / (hotTarget > st.hot ? 0.14 : 0.32)));
        if (Math.abs(hotTarget - st.hot) < 0.002) st.hot = hotTarget; else busy = true;

        const u = clamp(px / Math.max(1, rect.width), 0, 1) - 0.5;
        const v = clamp(py / Math.max(1, rect.height), 0, 1) - 0.5;
        const tilt = inside && s.enableTilt && motion;
        const magnet = inside && s.enableMagnetism && motion;
        const targets = [tilt ? -v * 2 * TILT : 0, tilt ? u * 2 * TILT : 0, magnet ? u * 2 * MAGNET : 0, magnet ? v * 2 * MAGNET : 0];
        const keys: Array<[string, string]> = [['rx', 'vrx'], ['ry', 'vry'], ['tx', 'vtx'], ['ty', 'vty']];
        const steps = Math.max(1, Math.ceil(dt / (1 / 240)));
        const h = dt / steps;
        keys.forEach(([key, vel], k) => {
          for (let step = 0; step < steps; step++) {
            st[vel] += (170 * (targets[k] - st[key]) - 20 * st[vel]) * h;
            st[key] += st[vel] * h;
          }
          if (Math.abs(targets[k] - st[key]) < 0.002 && Math.abs(st[vel]) < 0.01) { st[key] = targets[k]; st[vel] = 0; } else busy = true;
        });
        const pressTarget = pointer.down === i && s.clickEffect && motion ? 0.985 : 1;
        for (let step = 0; step < steps; step++) {
          st.vpress += (420 * (pressTarget - st.press) - 28 * st.vpress) * h;
          st.press += st.vpress * h;
        }
        if (Math.abs(pressTarget - st.press) < 0.0002 && Math.abs(st.vpress) < 0.001) { st.press = pressTarget; st.vpress = 0; } else busy = true;

        write(card, st, '--mb-x', `${lx.toFixed(1)}px`);
        write(card, st, '--mb-y', `${ly.toFixed(1)}px`);
        write(card, st, '--mb-near', (s.enableBorderGlow ? light.near : 0).toFixed(3));
        write(card, st, '--mb-hot', st.hot.toFixed(3));
        write(card, st, '--mb-rx', `${st.rx.toFixed(3)}deg`);
        write(card, st, '--mb-ry', `${st.ry.toFixed(3)}deg`);
        write(card, st, '--mb-tx', `${st.tx.toFixed(2)}px`);
        write(card, st, '--mb-ty', `${st.ty.toFixed(2)}px`);
        write(card, st, '--mb-press', st.press.toFixed(4));
        write(card, st, '--mb-wx', `${(wave.x - rect.left).toFixed(1)}px`);
        write(card, st, '--mb-wy', `${(wave.y - rect.top).toFixed(1)}px`);
        write(card, st, '--mb-wr', `${waveRadius.toFixed(1)}px`);
        write(card, st, '--mb-wa', waveAlpha.toFixed(3));

        if (s.enableStars && starRefs.current[i]) {
          const starTarget = inside && motion ? 1 : 0;
          st.stars += (starTarget - st.stars) * (1 - Math.exp(-dt / (starTarget ? 0.3 : 0.5)));
          if (st.stars < 0.004 && !starTarget) st.stars = 0;
          if (st.stars > 0 || starTarget) { drawStars(i, rect, st, lx, ly, dt, now); st.drawn = true; busy = true; }
          else if (st.drawn) { drawStars(i, rect, st, lx, ly, dt, now); st.drawn = false; }
        }
      });

      if (busy && visible) raf = requestAnimationFrame(frame);
    };

    const wake = () => { if (!raf && visible) { last = performance.now(); raf = requestAnimationFrame(frame); } };
    const cardIndex = (t: EventTarget | null) => {
      if (!(t instanceof Element)) return -1;
      const card = t.closest('.magic-bento__card');
      return card instanceof HTMLElement ? cardRefs.current.indexOf(card) : -1;
    };

    const onMove = (e: PointerEvent) => { pointer.x = e.clientX; pointer.y = e.clientY; pointer.inside = true; wake(); };
    const onOut = (e: PointerEvent) => { if (e.relatedTarget) return; pointer.inside = false; pointer.down = -1; wake(); };
    const onDown = (e: PointerEvent) => { pointer.x = e.clientX; pointer.y = e.clientY; pointer.inside = true; pointer.down = cardIndex(e.target); wake(); };
    const release = () => { if (pointer.down < 0) return; pointer.down = -1; wake(); };
    const activate = (i: number, x: number, y: number) => {
      const s = settingsRef.current;
      const card = cardRefs.current[i];
      if (!card) return;
      if (s.clickEffect) { if (dirty) measure(); startWave(x, y, 1.1); replay(card, REPLAY); lastFlow[i] = performance.now(); }
      wake();
    };
    const onClick = (e: MouseEvent) => {
      const i = cardIndex(e.target);
      const card = cardRefs.current[i];
      if (!card) return;
      if (e.detail === 0) { const r = card.getBoundingClientRect(); activate(i, r.left + r.width / 2, r.top + r.height / 2); }
      else activate(i, e.clientX, e.clientY);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      const card = cardRefs.current[cardIndex(e.target)];
      if (!card || e.target !== card || card.tagName === 'A') return;
      e.preventDefault();
      card.click();
    };
    const onScroll = () => { dirty = true; wake(); };

    const ro = new ResizeObserver(() => {
      const s = settingsRef.current;
      const width = root.clientWidth;
      const cell = (c: number) => (width - s.gap * (c - 1)) / c;
      const next = cell(s.columns) >= MIN_CELL ? s.columns : s.columns >= 2 && cell(2) >= MIN_PAIR ? 2 : 1;
      setCols(next);
      dirty = true;
      wake();
    });
    ro.observe(root);

    const enter = () => {
      entered = true;
      let order = 0;
      cellRefs.current.forEach((cell) => {
        if (!cell) return;
        cell.style.setProperty('--mb-delay', `${order++ * STAGGER}ms`);
        cell.dataset.state = 'in';
      });
      if (dirty) measure();
      introTimer = window.setTimeout(() => { if (bounds) startWave(bounds.left, bounds.top, 1.7); wake(); }, 260);
      settleTimer = window.setTimeout(() => { cellRefs.current.forEach((c) => c?.style.setProperty('--mb-delay', '0ms')); }, order * STAGGER + 2600);
      wake();
    };

    let gate: IntersectionObserver | null = null;
    if (playIntro && typeof IntersectionObserver !== 'undefined') {
      gate = new IntersectionObserver((entries, obs) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        obs.disconnect();
        enter();
      }, { threshold: 0.15 });
      gate.observe(root);
    } else {
      cellRefs.current.forEach((c) => { if (!c) return; c.style.setProperty('--mb-delay', '0ms'); c.dataset.state = 'in'; });
    }

    const vis = new IntersectionObserver((entries) => {
      visible = entries.some((e) => e.isIntersecting);
      if (visible) { dirty = true; wake(); }
    });
    vis.observe(root);

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onDown, { passive: true });
    window.addEventListener('pointerup', release, { passive: true });
    window.addEventListener('pointercancel', release, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true, capture: true });
    window.addEventListener('resize', onScroll, { passive: true });
    document.addEventListener('pointerout', onOut);
    root.addEventListener('click', onClick);
    root.addEventListener('keydown', onKey);

    engineRef.current = {
      sync: () => {
        cellRefs.current.forEach((c) => {
          if (!c || (!entered && playIntro)) return;
          if (c.dataset.state !== 'in') { c.style.setProperty('--mb-delay', '0ms'); c.dataset.state = 'in'; }
        });
        dirty = true;
        wake();
      },
    };

    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(settleTimer);
      window.clearTimeout(introTimer);
      gate?.disconnect();
      vis.disconnect();
      ro.disconnect();
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', release);
      window.removeEventListener('pointercancel', release);
      window.removeEventListener('scroll', onScroll, { capture: true });
      window.removeEventListener('resize', onScroll);
      document.removeEventListener('pointerout', onOut);
      root.removeEventListener('click', onClick);
      root.removeEventListener('keydown', onKey);
      engineRef.current = null;
    };
  }, []);

  useIsomorphicLayoutEffect(() => {
    engineRef.current?.sync();
  }, [items, cols, rowHeight, gap, radius, enableStars, enableSpotlight, enableBorderGlow]);

  const ink = INK[palette];
  const accent = parseRgb(glowColor) ?? ink;
  const corner = Math.max(0, radius);
  const span = Math.max(1, cols);

  cellRefs.current.length = items.length;
  cardRefs.current.length = items.length;
  starRefs.current.length = items.length;

  return (
    <div
      ref={rootRef}
      className={`magic-bento ${className}`.trim()}
      data-autohide={textAutoHide ? '' : undefined}
      data-motion={disableAnimations ? undefined : ''}
      data-intro={intro && !disableAnimations ? '' : undefined}
      style={{
        ...vars({
          ...THEMES[palette],
          '--mb-glow-rgb': glow.join(', '),
          '--mb-accent-rgb': accent.join(', '),
          '--mb-accent-ink': inkFor(accent),
          '--mb-radius': `${corner}px`,
          '--mb-inner-radius': `${Math.round(clamp(corner * 0.5, 6, 12))}px`,
          '--mb-pad': `${Math.round(clamp(corner * 0.85, 14, 20))}px`,
          '--mb-spot-size': `${Math.max(40, spotlightRadius)}px`,
          '--mb-border-size': `${Math.round(Math.max(40, spotlightRadius) * 0.75)}px`,
        }),
        gridTemplateColumns: `repeat(${span}, minmax(0, 1fr))`,
        gridAutoRows: span === 1 ? `minmax(${rowHeight}px, auto)` : `${rowHeight}px`,
        gap: `${Math.max(0, gap)}px`,
        ...style,
      }}
    >
      {items.map((item, index) => {
        const entry = item ?? {};
        const Visual = typeof entry.visual === 'string' ? VISUALS[entry.visual as MagicBentoVisual] : null;
        const visual = Visual ? <Visual /> : typeof entry.visual === 'string' ? null : entry.visual;
        const clickable = Boolean(entry.href || entry.onClick || onItemClick);
        const handleClick = (e: React.MouseEvent) => {
          entry.onClick?.(e);
          onItemClick?.(entry, index);
        };
        const body = (
          <>
            {entry.image && <img className="magic-bento__image" src={entry.image} alt="" draggable={false} />}
            {entry.image && <span className="magic-bento__scrim" />}
            {enableSpotlight && <span className="magic-bento__light" />}
            {enableStars && (
              <canvas
                ref={(el) => { starRefs.current[index] = el; }}
                className="magic-bento__stars"
                aria-hidden="true"
              />
            )}
            <div className="magic-bento__content">
              {entry.content ?? (
                <>
                  {(entry.icon || entry.label) && (
                    <div className="magic-bento__header">
                      {entry.icon && <span className="magic-bento__icon">{entry.icon}</span>}
                      {entry.label && <span className="magic-bento__label">{entry.label}</span>}
                    </div>
                  )}
                  {visual && <div className="magic-bento__visual" aria-hidden="true">{visual}</div>}
                  {(entry.title || entry.description) && (
                    <div className="magic-bento__text">
                      {entry.title && <h3 className="magic-bento__title">{entry.title}</h3>}
                      {entry.description && <p className="magic-bento__description">{entry.description}</p>}
                    </div>
                  )}
                </>
              )}
            </div>
            <span className="magic-bento__rim" />
            <span className="magic-bento__border" />
          </>
        );

        return (
          <div
            key={entry.id ?? index}
            ref={(el) => { cellRefs.current[index] = el; }}
            className="magic-bento__cell"
            style={{
              gridColumn: `span ${Math.min(span, Math.max(1, Math.round(entry.colSpan ?? 1)))}`,
              gridRow: `span ${Math.max(1, Math.round(entry.rowSpan ?? 1))}`,
            }}
          >
            {entry.href ? (
              <a
                ref={(el) => { cardRefs.current[index] = el; }}
                className="magic-bento__card"
                data-clickable={clickable ? '' : undefined}
                data-image={entry.image ? '' : undefined}
                onClick={clickable ? handleClick : undefined}
                href={entry.href}
                target={entry.target}
                rel={entry.rel}
              >
                {body}
              </a>
            ) : (
              <div
                ref={(el) => { cardRefs.current[index] = el; }}
                className="magic-bento__card"
                data-clickable={clickable ? '' : undefined}
                data-image={entry.image ? '' : undefined}
                onClick={clickable ? handleClick : undefined}
                role={clickable ? 'button' : undefined}
                tabIndex={clickable ? 0 : undefined}
                aria-label={clickable ? entry.title : undefined}
              >
                {body}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};

export default MagicBento;
