import React, { Suspense, lazy, useRef, useState } from 'react';
import { Camera, Download, RotateCw } from 'lucide-react';
import AnimatedContent from '@/components/AnimatedContent';
import type { ModelViewerHandle } from '@/components/ModelViewer';

const ModelViewer = lazy(() => import('@/components/ModelViewer'));

export const ModelShowcaseSection: React.FC<{ theme?: 'dark' | 'light' }> = ({
  theme = 'dark',
}) => {
  const [autoRotate, setAutoRotate] = useState(true);
  const [loading, setLoading] = useState(true);
  const [captured, setCaptured] = useState(false);
  const viewerRef = useRef<ModelViewerHandle | null>(null);

  const handleCapture = () => {
    const dataUrl = viewerRef.current?.capture('image/png');
    if (!dataUrl) return;
    setCaptured(true);
    window.setTimeout(() => setCaptured(false), 2500);
    const link = document.createElement('a');
    link.href = dataUrl;
    link.download = 'swaraj-3d-sneaker.png';
    link.click();
  };

  return (
    <section id="models-3d" className="py-14 sm:py-24 px-5 sm:px-8 max-w-[1100px] mx-auto">
      <div className="grid lg:grid-cols-12 gap-6 lg:gap-10 items-center">
        <AnimatedContent
          distance={36}
          duration={0.75}
          className="lg:col-span-5 text-center lg:text-left"
        >
          <span className="sah-label mb-3">// INTERACTIVE 3D</span>
          <h2 className="sah-h2 mb-3">
            I MAKE <span className="text-[var(--accent)]">3D MODELS</span> LIKE THIS.
          </h2>
          <p className="text-sm text-[var(--ink-soft)] leading-relaxed max-w-md mx-auto lg:mx-0">
            Drag to inspect the studio sneaker from every angle, pinch or hold{' '}
            <kbd className="px-1.5 py-0.5 rounded bg-[var(--card)] border border-[var(--line)] font-mono text-[10px]">
              Ctrl
            </kbd>{' '}
            + scroll to zoom, and double-click to reset.
          </p>

          <div className="mt-5 flex flex-wrap items-center justify-center lg:justify-start gap-2">
            <button
              type="button"
              onClick={() => setAutoRotate((v) => !v)}
              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full font-mono text-[11px] font-bold uppercase tracking-wider border transition-all ${
                autoRotate
                  ? 'bg-[var(--ink)] text-[var(--bg)] border-[var(--ink)]'
                  : 'bg-[var(--card)] text-[var(--ink)] border-[var(--line)]'
              }`}
            >
              <RotateCw className="w-3.5 h-3.5" /> {autoRotate ? 'Spinning' : 'Paused'}
            </button>
            <button
              type="button"
              onClick={handleCapture}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[var(--accent)] text-white font-mono text-[11px] font-bold uppercase tracking-wider hover:opacity-90 transition-opacity"
            >
              {captured ? <Download className="w-3.5 h-3.5" /> : <Camera className="w-3.5 h-3.5" />}
              {captured ? 'Saved!' : 'Snapshot'}
            </button>
          </div>
          <p className="mt-3 font-mono text-[10px] text-[var(--ink-soft)]/75">
            Sample asset: MaterialsVariantsShoe (Shopify / Khronos CC BY 4.0)
          </p>
        </AnimatedContent>

        <div
          className="lg:col-span-7 relative rounded-[26px] border border-[var(--line)] overflow-hidden shadow-xl h-[320px] sm:h-[440px]"
          style={{
            background:
              theme === 'dark'
                ? 'radial-gradient(circle at 50% 42%, rgba(200,135,75,0.16) 0%, #24201d 55%, #161412 100%)'
                : 'radial-gradient(circle at 50% 40%, rgba(234,88,12,0.10) 0%, #f5f2ed 60%, #eae3d8 100%)',
          }}
        >
          {loading && (
            <div className="absolute inset-0 flex items-center justify-center font-mono text-xs text-[var(--ink-soft)] pointer-events-none z-10">
              Loading 3D sneaker…
            </div>
          )}
          <Suspense fallback={null}>
            <ModelViewer
              ref={viewerRef}
              url="./models/sneaker.glb"
              width="100%"
              height="100%"
              environment="studio"
              environmentIntensity={theme === 'dark' ? 1.1 : 0.95}
              exposure={1.05}
              autoRotate={autoRotate}
              autoRotateSpeed={0.45}
              autoRotateDelay={1.6}
              dragRotate
              zoom
              minZoom={0.7}
              maxZoom={2.1}
              hoverTilt={0.14}
              float={0.28}
              shadow
              shadowOpacity={theme === 'dark' ? 0.52 : 0.34}
              intro="rise"
              startAngle={-32}
              tilt={14}
              fit={0.86}
              resetOnDoubleClick
              onModelLoaded={() => setLoading(false)}
            />
          </Suspense>
        </div>
      </div>
    </section>
  );
};

export default ModelShowcaseSection;
