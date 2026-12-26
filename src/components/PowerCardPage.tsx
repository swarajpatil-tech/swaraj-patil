import React, { Suspense, useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Sparkles, Instagram, Mail, MessageCircle } from 'lucide-react';
import { PROFILE } from '@/data/portfolio';

const HoloCard = React.lazy(() => import('@/components/HoloCard'));

type FoilPreset = 'gold' | 'cosmos' | 'shards' | 'rainbow' | 'bursts' | 'swirl';
const PRESETS: { id: FoilPreset; label: string }[] = [
  { id: 'gold', label: 'Gold' },
  { id: 'cosmos', label: 'Cosmos' },
  { id: 'shards', label: 'Shards' },
  { id: 'rainbow', label: 'Rainbow' },
  { id: 'bursts', label: 'Bursts' },
  { id: 'swirl', label: 'Swirl' },
];

const POWERS = ['Web Design', 'Automation', 'AI Agents', '3D', 'Guitar'];

interface PowerCardPageProps {
  isOpen: boolean;
  onClose: () => void;
}

/**
 * Dedicated full-screen toggle page for Swaraj's holographic collectible Power Card.
 * Kept strictly outside the scrollable portfolio as requested.
 */
export const PowerCardPage: React.FC<PowerCardPageProps> = ({ isOpen, onClose }) => {
  const [preset, setPreset] = useState<FoilPreset>('gold');

  useEffect(() => {
    if (!isOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="power-card-page"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
          className="fixed inset-0 z-[150] overflow-y-auto bg-[#0b0714] text-white"
        >
          {/* Ambient Sahyadri Night + Gold Foil Aura */}
          <div className="pointer-events-none fixed inset-0 overflow-hidden">
            <div
              className="absolute -top-32 left-1/4 w-[520px] h-[520px] rounded-full blur-[130px] opacity-30"
              style={{ background: 'radial-gradient(circle, #fbbf24 0%, transparent 70%)' }}
            />
            <div
              className="absolute -bottom-32 right-1/4 w-[560px] h-[560px] rounded-full blur-[130px] opacity-30"
              style={{ background: 'radial-gradient(circle, #ea580c 0%, #2dd4bf 55%, transparent 75%)' }}
            />
          </div>

          <div className="relative z-10 min-h-screen max-w-[1140px] mx-auto px-5 sm:px-8 py-6 sm:py-8 flex flex-col">
            {/* Top Bar */}
            <div className="flex items-center justify-between gap-4">
              <button
                onClick={onClose}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-sm font-semibold transition-all active:scale-95"
              >
                <ArrowLeft className="w-4 h-4" />
                Back to Portfolio
              </button>

              <span className="hidden sm:inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.2em] text-amber-300">
                <Sparkles className="w-3.5 h-3.5" /> Interactive WebGL2 Card
              </span>
            </div>

            {/* Center Stage */}
            <div className="flex-1 grid lg:grid-cols-12 gap-10 lg:gap-12 items-center py-10 sm:py-12">
              {/* HoloCard Stage */}
              <motion.div
                initial={{ opacity: 0, y: 28, scale: 0.94 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 20, scale: 0.95 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="lg:col-span-6 flex flex-col items-center justify-center"
              >
                <Suspense
                  fallback={
                    <div className="w-[310px] h-[430px] rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center font-mono text-xs text-white/60">
                      Loading HoloCard shaderâ€¦
                    </div>
                  }
                >
                  <HoloCard
                    image="./images/swaraj-guitar.webp"
                    backImage="./images/holo-back.svg"
                    alt="Swaraj Patil â€” Full-Stack Creator Collectible Power Card"
                    preset={preset}
                    width={320}
                    radius={18}
                    tiltMax={18}
                    hoverScale={1.05}
                    intensity={0.9}
                    edgeSparkle={0.9}
                    glare={0.65}
                    idle
                    shadow
                  />
                </Suspense>
                <p className="mt-5 font-mono text-[11px] text-white/65 tracking-wide text-center">
                  Move cursor to tilt Â· Click or press Enter to flip
                </p>
              </motion.div>

              {/* Details + Preset Switcher */}
              <motion.div
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 16 }}
                transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="lg:col-span-6 space-y-6"
              >
                <div>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-400/15 border border-amber-400/35 font-mono text-[11px] uppercase tracking-[0.18em] text-amber-300 mb-3">
                    Collector Edition Â· 2026
                  </span>
                  <h1 className="font-head font-extrabold text-4xl sm:text-6xl leading-[0.98] tracking-tight">
                    Swaraj <span className="text-amber-300">Patil</span>
                  </h1>
                  <p className="mt-2 font-mono text-sm uppercase tracking-[0.18em] text-teal-300">
                    Full-Stack Creator
                  </p>
                </div>

                <p className="text-sm sm:text-base text-white/75 leading-relaxed max-w-md">
                  Move your cursor around the card to shift the real-time WebGL2 holographic foil
                  and light sheen. Click the card itself to flip it over for direct contact details.
                </p>

                {/* Powers */}
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/50 mb-2.5">
                    Powers
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {POWERS.map((p) => (
                      <span
                        key={p}
                        className="px-3.5 py-1.5 rounded-full bg-white/[0.08] border border-white/15 font-mono text-xs font-semibold text-white"
                      >
                        âœ¦ {p}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Live Foil Preset Switcher */}
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/50 mb-2.5">
                    Foil Preset
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {PRESETS.map((item) => (
                      <button
                        key={item.id}
                        onClick={() => setPreset(item.id)}
                        className={`px-3.5 py-1.5 rounded-full text-xs font-bold border transition-all active:scale-95 ${
                          preset === item.id
                            ? 'bg-amber-300 text-[#0b0714] border-amber-300 shadow-lg shadow-amber-300/25'
                            : 'bg-white/[0.05] text-white/80 border-white/15 hover:border-white/40'
                        }`}
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Quick Contact Links */}
                <div className="flex flex-wrap gap-2.5 pt-2">
                  <a
                    href={PROFILE.whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#ea580c] hover:bg-[#f97316] text-white text-xs font-bold transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" /> WhatsApp
                  </a>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-white text-xs font-semibold transition-colors"
                  >
                    <Mail className="w-4 h-4" /> Email
                  </a>
                  <a
                    href={PROFILE.instagramUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-white text-xs font-semibold transition-colors"
                  >
                    <Instagram className="w-4 h-4" /> {PROFILE.instagramHandle}
                  </a>
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
