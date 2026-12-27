import React, { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, X } from 'lucide-react';
import {
  FIU_ROPE_1,
  FIU_ROPE_2,
  FIU_ROPE_3,
  FIU_ROPE_4,
  type RopePoster,
} from '@/data/showcaseMedia';

interface CampaignBand {
  number: string;
  eyebrow: string;
  titleMain: string;
  titleMuted: string;
  description: string;
  pills: string[];
  bg: string;
  ink: string;
  muted: string;
  wireColor: string;
  posters: RopePoster[];
}

const BANDS: CampaignBand[] = [
  {
    number: '01',
    eyebrow: 'FONTS IN USE · EDITORIAL & PRINT',
    titleMain: 'Editorial',
    titleMuted: 'Type',
    description:
      '14 curated typographic specimens & editorial layouts sourced from Fonts In Use — hanging along a horizontal clothesline that glides as you scroll.',
    pills: ['Typography', 'Print Layouts', '14 Specimens'],
    bg: '#161414',
    ink: '#ede8e0',
    muted: '#9e968d',
    wireColor: 'rgba(255,255,255,0.34)',
    posters: FIU_ROPE_1,
  },
  {
    number: '02',
    eyebrow: 'FONTS IN USE · IDENTITY & BRANDING',
    titleMain: 'Visual',
    titleMuted: 'Systems',
    description:
      '14 real-world brand identities, book jackets, and packaging prints showcasing clean hierarchy, color restraint, and expressive display type.',
    pills: ['Brand Systems', 'Packaging', '14 Specimens'],
    bg: '#e7e4de',
    ink: '#1e1c1a',
    muted: '#5f5a53',
    wireColor: 'rgba(30,28,26,0.28)',
    posters: FIU_ROPE_2,
  },
  {
    number: '03',
    eyebrow: 'FONTS IN USE · POSTERS & EXHIBITIONS',
    titleMain: 'Poster',
    titleMuted: 'Archive',
    description:
      '14 cultural posters, exhibition prints, and bold grid compositions — click any card to inspect it full screen.',
    pills: ['Posters', 'Exhibitions', '14 Specimens'],
    bg: '#59484c',
    ink: '#f6f1ee',
    muted: '#dfd3cf',
    wireColor: 'rgba(255,255,255,0.42)',
    posters: FIU_ROPE_3,
  },
  {
    number: '04',
    eyebrow: 'FONTS IN USE · CONTEMPORARY GRAPHICS',
    titleMain: 'Modern',
    titleMuted: 'Direction',
    description:
      '14 contemporary graphic design applications pairing unexpected lettering, editorial photography, and tactile paper aesthetics.',
    pills: ['Art Direction', 'Lettering', '14 Specimens'],
    bg: '#141313',
    ink: '#ede8e0',
    muted: '#9e968d',
    wireColor: 'rgba(255,255,255,0.34)',
    posters: FIU_ROPE_4,
  },
];

interface GraphicDesignShowcaseProps {
  onClose: () => void;
}

/**
 * Clothespin-on-a-wire scroll gallery with 14 real fontsinuse.com editorial posters per rope (56 total).
 * Horizontal rope scrolls smoothly side-to-side as you scroll vertically!
 */
export const GraphicDesignShowcase: React.FC<GraphicDesignShowcaseProps> = ({ onClose }) => {
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const [progress, setProgress] = useState(0);
  const [scrollY, setScrollY] = useState(0);
  const [lightbox, setLightbox] = useState<RopePoster | null>(null);

  const handleScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    const max = Math.max(1, el.scrollHeight - el.clientHeight);
    setProgress(Math.min(1, Math.max(0, el.scrollTop / max)));
    setScrollY(el.scrollTop);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="fixed inset-0 z-[130] flex flex-col bg-[#161414]"
    >
      <div
        ref={scrollRef}
        onScroll={handleScroll}
        className="flex-1 overflow-y-auto overflow-x-clip scroll-smooth"
      >
        {BANDS.map((band, bandIdx) => {
          // Scroll-driven horizontal rope drift (alternating left/right directions)
          const dir = bandIdx % 2 === 0 ? -1 : 1;
          const rawShift = (scrollY - bandIdx * 640) * 0.28 * dir;
          const maxShift = 180;
          const shiftX = Math.max(-maxShift, Math.min(maxShift, rawShift));

          return (
            <section
              key={band.number}
              className="relative py-16 sm:py-24 overflow-x-clip"
              style={{ backgroundColor: band.bg, color: band.ink }}
            >
              {/* Band Header */}
              <div className="max-w-[1260px] w-full mx-auto px-5 sm:px-10 mb-8 sm:mb-10 grid lg:grid-cols-12 gap-4 items-end">
                <div className="lg:col-span-7">
                  <div
                    className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.2em] mb-2 flex items-center gap-3"
                    style={{ color: band.muted }}
                  >
                    <span className="font-bold">{band.number}</span>
                    <span className="w-8 h-px opacity-50" style={{ backgroundColor: band.muted }} />
                    <span>{band.eyebrow}</span>
                  </div>
                  <h2 className="font-head font-extrabold text-4xl sm:text-6xl tracking-[-0.04em] leading-none">
                    <span>{band.titleMain} </span>
                    <span className="opacity-45">{band.titleMuted}</span>
                  </h2>
                </div>
                <div className="lg:col-span-5">
                  <p className="text-xs sm:text-sm leading-relaxed mb-3" style={{ color: band.muted }}>
                    {band.description}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {band.pills.map((pill) => (
                      <span
                        key={pill}
                        className="px-2.5 py-0.5 rounded-full text-[10px] font-medium border"
                        style={{ borderColor: `${band.ink}28`, color: band.muted }}
                      >
                        {pill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Continuous Clothesline Wire + 14 Real Fonts In Use Posters */}
              <div className="relative w-full py-4 overflow-x-auto no-scrollbar">
                <div
                  className="h-[1.5px] absolute left-0 right-0 top-[24px] z-10 pointer-events-none"
                  style={{ backgroundColor: band.wireColor }}
                />

                <div
                  className="flex items-start gap-4 sm:gap-6 px-6 sm:px-12 w-max relative z-20 will-change-transform transition-transform duration-150 ease-out"
                  style={{ transform: `translate3d(${shiftX.toFixed(1)}px, 0, 0)` }}
                >
                  {band.posters.map((poster) => (
                    <motion.button
                      key={poster.id}
                      type="button"
                      onClick={() => setLightbox(poster)}
                      whileHover={{ rotate: 0, y: -6, scale: 1.04 }}
                      transition={{ type: 'spring', stiffness: 320, damping: 20 }}
                      style={{
                        rotate: poster.tilt,
                        transformOrigin: 'top center',
                      }}
                      className="group relative text-left shrink-0 w-[165px] sm:w-[225px] cursor-pointer focus:outline-none"
                    >
                      {/* Realistic Wooden Clothespin */}
                      <div
                        className="w-3 h-7 sm:h-8 mx-auto -mb-2.5 relative z-30 rounded-[3px] shadow-md"
                        style={{
                          background:
                            'linear-gradient(90deg, #b07f4d 0%, #e1b884 48%, #986b3d 100%)',
                          boxShadow: '0 4px 10px rgba(0,0,0,0.45)',
                        }}
                      >
                        <span className="absolute inset-x-0 top-[46%] h-[2px] bg-[#4a3219]/75" />
                      </div>

                      {/* White Print Border */}
                      <div className="p-2 bg-white shadow-[0_22px_50px_-16px_rgba(0,0,0,0.6)]">
                        <div className="aspect-[3/4] overflow-hidden bg-zinc-200">
                          <img
                            src={poster.src}
                            alt={`${poster.title} — ${poster.tag}`}
                            loading="lazy"
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                        </div>
                      </div>
                    </motion.button>
                  ))}
                </div>
              </div>
            </section>
          );
        })}

        {/* Source attribution strip */}
        <div className="bg-[#111010] text-[#9e968d] text-center py-6 px-4 font-mono text-[11px]">
          Curated typography &amp; editorial references from{' '}
          <a
            href="https://fontsinuse.com/"
            target="_blank"
            rel="noreferrer"
            className="text-[#ede8e0] underline"
          >
            fontsinuse.com
          </a>{' '}
          · Drag any rope sideways or click a print to zoom.
        </div>
      </div>

      {/* Bottom Floating Bar */}
      <div className="absolute bottom-0 inset-x-0 z-30 px-4 sm:px-8 pb-4 pt-2 flex items-center justify-between gap-4 pointer-events-none">
        <button
          type="button"
          onClick={onClose}
          className="pointer-events-auto inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#1f1c1a]/88 backdrop-blur-xl border border-white/20 text-xs font-semibold text-[#ede8e0] hover:bg-white hover:text-[#1f1c1a] transition-colors shadow-xl"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Back to doors
        </button>

        <div className="h-[2px] flex-1 max-w-[220px] bg-white/20 rounded-full overflow-hidden hidden sm:block">
          <div
            className="h-full bg-[#ede8e0] transition-all duration-150"
            style={{ width: `${Math.max(8, progress * 100)}%` }}
          />
        </div>

        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/75 bg-black/45 backdrop-blur-md px-3 py-1.5 rounded-full">
          56 Prints · Scroll ↓
        </span>
      </div>

      {/* Poster Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
            className="fixed inset-0 z-[150] bg-black/90 backdrop-blur-md flex items-center justify-center p-5"
          >
            <button
              type="button"
              onClick={() => setLightbox(null)}
              aria-label="Close poster preview"
              className="absolute top-5 right-5 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center"
            >
              <X className="w-5 h-5" />
            </button>
            <motion.div
              initial={{ scale: 0.92, y: 18 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-lg w-full p-3 bg-white shadow-2xl"
            >
              <img
                src={lightbox.src}
                alt={lightbox.title}
                className="w-full h-auto max-h-[75vh] object-contain bg-zinc-100"
              />
              <div className="pt-2.5 px-1 flex items-center justify-between text-slate-900">
                <span className="font-head font-bold text-sm truncate">{lightbox.title}</span>
                <span className="font-mono text-[10px] uppercase tracking-wider text-slate-500 shrink-0 ml-2">
                  Fonts In Use
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default GraphicDesignShowcase;
