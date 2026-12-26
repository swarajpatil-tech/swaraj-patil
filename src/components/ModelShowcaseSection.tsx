import React, { Suspense, lazy, useRef, useState } from 'react';
import { Camera, RotateCw, Box, Sparkles, SlidersHorizontal, Download } from 'lucide-react';
import AnimatedContent from '@/components/AnimatedContent';
import type { ModelEnvironment, ModelViewerHandle } from '@/components/ModelViewer';

const ModelViewer = lazy(() => import('@/components/ModelViewer'));

interface ShowcaseModel {
  id: string;
  title: string;
  tag: string;
  description: string;
  url: string;
  environment: ModelEnvironment;
  startAngle: number;
  tilt: number;
  accent: string;
  specs: string[];
}

const MODELS: ShowcaseModel[] = [
  {
    id: 'arc-core',
    title: 'J.A.R.V.I.S. Arc Core',
    tag: 'Hard-Surface · Sci-Fi',
    description:
      'Layered brushed-titanium housing, radial cooling fins, copper inductive coils, and an emissive cyan core built for real-time WebGL.',
    url: './models/arc-core.glb',
    environment: 'studio',
    startAngle: -28,
    tilt: 14,
    accent: '#2dd4bf',
    specs: ['PBR Metal/Roughness', 'Emissive Shader', 'GLB Optimized'],
  },
  {
    id: 'monarch-watch',
    title: 'Monarch Chronograph',
    tag: 'Product · Luxury',
    description:
      'Sculpted rose-gold bezel, obsidian dial ring, radial hour markers, fluted winding crown, and domed crystal for luxury storefronts.',
    url: './models/monarch-watch.glb',
    environment: 'city',
    startAngle: -32,
    tilt: 18,
    accent: '#f59e0b',
    specs: ['Studio Reflections', 'Turntable Ready', 'E-Commerce Grade'],
  },
  {
    id: 'acoustic-totem',
    title: 'Acoustic Soundbox',
    tag: 'Creative · Music',
    description:
      'A tribute to my Trinity Certified acoustic guitar — satin mahogany body, brass soundhole rosette, ebony bridge, and steel strings.',
    url: './models/acoustic-totem.glb',
    environment: 'sunset',
    startAngle: -24,
    tilt: 12,
    accent: '#ea580c',
    specs: ['Warm Studio Lighting', 'Hand-Crafted Form', 'Interactive Orbit'],
  },
];

const ENVIRONMENTS: { id: ModelEnvironment; label: string }[] = [
  { id: 'studio', label: 'Studio' },
  { id: 'city', label: 'City' },
  { id: 'sunset', label: 'Sunset' },
  { id: 'night', label: 'Night' },
];

export const ModelShowcaseSection: React.FC<{ theme?: 'dark' | 'light' }> = ({
  theme = 'dark',
}) => {
  const [activeId, setActiveId] = useState(MODELS[0].id);
  const [envOverride, setEnvOverride] = useState<ModelEnvironment | null>(null);
  const [autoRotate, setAutoRotate] = useState(true);
  const [turntable, setTurntable] = useState(false);
  const [loading, setLoading] = useState(true);
  const [capturedUrl, setCapturedUrl] = useState<string | null>(null);
  const viewerRef = useRef<ModelViewerHandle | null>(null);

  const active = MODELS.find((m) => m.id === activeId) ?? MODELS[0];
  const currentEnv = envOverride ?? active.environment;

  const handleSelect = (model: ShowcaseModel) => {
    if (model.id === active.id) return;
    setLoading(true);
    setEnvOverride(null);
    setActiveId(model.id);
  };

  const handleCapture = () => {
    const dataUrl = viewerRef.current?.capture('image/png');
    if (!dataUrl) return;
    setCapturedUrl(dataUrl);
    window.setTimeout(() => setCapturedUrl(null), 4000);
    const link = document.createElement('a');
    link.href = dataUrl;
    link.download = `${active.id}-snapshot.png`;
    link.click();
  };

  return (
    <section id="models-3d" className="py-20 sm:py-28 px-5 sm:px-8 max-w-[1220px] mx-auto">
      <AnimatedContent distance={48} duration={0.8} blur={5} stagger={0.08} className="mb-12">
        <span className="sah-label mb-3">// INTERACTIVE 3D SHOWCASE</span>
        <h2 className="sah-h2 max-w-4xl">
          I MAKE <span className="text-[var(--accent)]">3D MODELS</span> LIKE THIS.
        </h2>
        <p className="text-sm text-[var(--ink-soft)] mt-3 max-w-2xl">
          Drag to orbit with momentum, hold <kbd className="px-1.5 py-0.5 rounded bg-[var(--card)] border border-[var(--line)] font-mono text-[11px]">Ctrl</kbd> + scroll (or pinch) to zoom, double-click to reset view, and switch studio lighting live.
        </p>
      </AnimatedContent>

      <div className="grid lg:grid-cols-12 gap-6 items-stretch">
        {/* Main Interactive 3D Viewport */}
        <div
          className="lg:col-span-8 relative rounded-[28px] border border-[var(--line)] overflow-hidden shadow-xl min-h-[420px] sm:min-h-[500px] flex flex-col"
          style={{
            background:
              theme === 'dark'
                ? `radial-gradient(circle at 50% 40%, ${active.accent}22 0%, rgba(15,15,24,0.92) 55%, #09090f 100%)`
                : `radial-gradient(circle at 50% 40%, ${active.accent}1f 0%, #f5f2ed 60%, #eae3d8 100%)`,
          }}
        >
          {/* Top HUD bar */}
          <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 px-5 pt-5 pointer-events-none">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[var(--card)]/80 backdrop-blur-md border border-[var(--line)] font-mono text-[10px] font-bold uppercase tracking-wider text-[var(--ink)]">
              <span
                className="w-2 h-2 rounded-full animate-pulse"
                style={{ backgroundColor: active.accent }}
              />
              {active.title} · {active.tag}
            </div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[var(--card)]/75 backdrop-blur-md border border-[var(--line)] font-mono text-[10px] text-[var(--ink-soft)]">
              <Box className="w-3 h-3 text-[var(--accent)]" />
              {loading ? 'Loading GLB...' : 'Interactive WebGL'}
            </div>
          </div>

          {/* 3D ModelViewer */}
          <div className="relative flex-1 w-full h-[380px] sm:h-[460px]">
            <Suspense
              fallback={
                <div className="w-full h-full flex items-center justify-center font-mono text-xs text-[var(--ink-soft)]">
                  Initializing 3D stage...
                </div>
              }
            >
              <ModelViewer
                ref={viewerRef}
                url={active.url}
                width="100%"
                height="100%"
                environment={currentEnv}
                environmentIntensity={theme === 'dark' ? 1.15 : 0.95}
                exposure={theme === 'dark' ? 1.05 : 1.0}
                autoRotate={autoRotate}
                autoRotateSpeed={0.45}
                autoRotateDelay={1.6}
                dragRotate
                turntable={turntable}
                zoom
                minZoom={0.7}
                maxZoom={2.2}
                hoverTilt={0.14}
                float={0.28}
                shadow
                shadowOpacity={theme === 'dark' ? 0.55 : 0.32}
                intro="rise"
                startAngle={active.startAngle}
                tilt={active.tilt}
                fit={0.82}
                resetOnDoubleClick
                onModelLoaded={() => setLoading(false)}
              />
            </Suspense>
          </div>

          {/* Bottom Controls Bar */}
          <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 px-5 pb-5">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider text-[var(--ink-soft)] mr-1">
                <SlidersHorizontal className="w-3 h-3" /> Light:
              </span>
              {ENVIRONMENTS.map((env) => {
                const selected = currentEnv === env.id;
                return (
                  <button
                    key={env.id}
                    type="button"
                    onClick={() => setEnvOverride(env.id)}
                    className={`px-3 py-1 rounded-full font-mono text-[10px] font-bold uppercase tracking-wider border transition-all ${
                      selected
                        ? 'bg-[var(--accent)] text-white border-[var(--accent)]'
                        : 'bg-[var(--card)]/75 backdrop-blur-md text-[var(--ink-soft)] border-[var(--line)] hover:border-[var(--accent)]/60 hover:text-[var(--ink)]'
                    }`}
                  >
                    {env.label}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setAutoRotate((v) => !v)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full font-mono text-[10px] font-bold uppercase tracking-wider border transition-all ${
                  autoRotate
                    ? 'bg-[var(--ink)] text-[var(--bg)] border-[var(--ink)]'
                    : 'bg-[var(--card)]/75 text-[var(--ink)] border-[var(--line)]'
                }`}
              >
                <RotateCw className="w-3 h-3" /> Spin
              </button>
              <button
                type="button"
                onClick={() => setTurntable((v) => !v)}
                className={`px-3 py-1.5 rounded-full font-mono text-[10px] font-bold uppercase tracking-wider border transition-all ${
                  turntable
                    ? 'bg-[var(--ink)] text-[var(--bg)] border-[var(--ink)]'
                    : 'bg-[var(--card)]/75 text-[var(--ink)] border-[var(--line)]'
                }`}
              >
                Turntable
              </button>
              <button
                type="button"
                onClick={handleCapture}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[var(--accent)] text-white font-mono text-[10px] font-bold uppercase tracking-wider hover:opacity-90 transition-opacity"
                title="Save PNG Snapshot"
              >
                {capturedUrl ? <Download className="w-3 h-3" /> : <Camera className="w-3 h-3" />}
                {capturedUrl ? 'Saved!' : 'Snap'}
              </button>
            </div>
          </div>
        </div>

        {/* Right Model Selector & Details */}
        <div className="lg:col-span-4 flex flex-col gap-3.5">
          {MODELS.map((model) => {
            const isActive = model.id === active.id;
            return (
              <button
                key={model.id}
                type="button"
                onClick={() => handleSelect(model)}
                className={`text-left p-5 rounded-[22px] border transition-all ${
                  isActive
                    ? 'bg-[var(--card)] border-[var(--accent)] ring-2 ring-[var(--accent)]/20 shadow-lg'
                    : 'bg-[var(--card)]/70 border-[var(--line)] hover:border-[var(--accent)]/50'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--ink-soft)]">
                    {model.tag}
                  </span>
                  <span
                    className="w-2.5 h-2.5 rounded-full"
                    style={{ backgroundColor: model.accent }}
                  />
                </div>
                <h3 className="font-head font-bold text-lg text-[var(--ink)] mb-1.5">
                  {model.title}
                </h3>
                <p className="text-xs text-[var(--ink-soft)] leading-relaxed mb-3">
                  {model.description}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {model.specs.map((spec) => (
                    <span
                      key={spec}
                      className="px-2.5 py-0.5 rounded-full bg-[var(--bg)] border border-[var(--line)] font-mono text-[10px] text-[var(--ink-soft)]"
                    >
                      {spec}
                    </span>
                  ))}
                </div>
              </button>
            );
          })}

          <div className="mt-auto p-5 rounded-[22px] bg-[var(--accent-soft)] border border-[var(--accent)]/30">
            <div className="flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-wider text-[var(--accent-ink)] mb-1.5">
              <Sparkles className="w-3.5 h-3.5" /> Want Custom 3D on Your Site?
            </div>
            <p className="text-xs text-[var(--ink)]/85 leading-relaxed">
              Interactive product turntables, hero sculptures, and WebGL configurators exported as
              lightweight GLB models that load fast on mobile.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ModelShowcaseSection;
