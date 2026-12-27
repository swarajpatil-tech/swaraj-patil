import React, { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, X } from 'lucide-react';

interface PosterItem {
  id: string;
  src: string;
  title: string;
  tag: string;
  tilt: number;
}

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
  posters: PosterItem[];
}

const BANDS: CampaignBand[] = [
  {
    number: '01',
    eyebrow: 'SOCIAL CAMPAIGN · REAL ESTATE',
    titleMain: 'Serene',
    titleMuted: 'Living',
    description:
      'Editorial campaign posters built on warm architectural tones, serif typography, and calm negative space — selling a feeling of home rather than square feet.',
    pills: ['Editorial layouts', 'Instagram posts', 'Brand guidelines'],
    bg: '#161414',
    ink: '#ede8e0',
    muted: '#9e968d',
    wireColor: 'rgba(255,255,255,0.34)',
    posters: [
      { id: 'r1', src: './images/gd-realty-1.webp', title: 'Serene Living', tag: 'Architecture', tilt: -2.2 },
      { id: 'r2', src: './images/swaraj-patil-nashik.webp', title: 'Nashik Evenings', tag: 'Mood Direction', tilt: 1.8 },
      { id: 'r3', src: './images/hero-unicus.webp', title: 'Unicus Estate', tag: 'Concept Web', tilt: -1.4 },
      { id: 'r4', src: './images/proj-watch.webp', title: 'Monarch Atelier', tag: 'Editorial UI', tilt: 2.1 },
    ],
  },
  {
    number: '02',
    eyebrow: 'SOCIAL CAMPAIGN · PREMIUM WATER',
    titleMain: 'Pure',
    titleMuted: 'Source',
    description:
      'Cool light, clean headlines, and quiet alpine composition — turning minimalism and paper texture into unmistakable visual luxury.',
    pills: ['Art direction', 'Instagram posts', 'Brand voice'],
    bg: '#e7e4de',
    ink: '#1e1c1a',
    muted: '#5f5a53',
    wireColor: 'rgba(30,28,26,0.28)',
    posters: [
      { id: 'w1', src: './images/swaraj-patil-portrait.webp', title: 'Quiet Focus', tag: 'Editorial Frame', tilt: 2.0 },
      { id: 'w2', src: './images/gd-water-2.webp', title: 'Elevation', tag: 'Alpine Print', tilt: -1.9 },
      { id: 'w3', src: './images/hero-pureframe.webp', title: 'PureFrame Studio', tag: 'Product Visual', tilt: 1.5 },
      { id: 'w4', src: './images/proj-audio-suite.webp', title: 'Acoustic Flagship', tag: 'Hardware Art', tilt: -1.7 },
    ],
  },
  {
    number: '03',
    eyebrow: 'CAROUSELS · AI & CREATIVITY',
    titleMain: 'Future',
    titleMuted: 'Craft',
    description:
      'High-contrast Swiss-grid explainers and duotone visuals exploring AI creativity, spatial web systems, and bold editorial storytelling.',
    pills: ['Carousels', 'Information design', 'Storytelling'],
    bg: '#59484c',
    ink: '#f6f1ee',
    muted: '#dfd3cf',
    wireColor: 'rgba(255,255,255,0.42)',
    posters: [
      { id: 't1', src: './images/gd-tech-1.webp', title: 'Future Craft', tag: 'Swiss Grid', tilt: -1.8 },
      { id: 't2', src: './images/hero-jarvis.webp', title: 'J.A.R.V.I.S. UI', tag: 'HUD Concept', tilt: 2.2 },
      { id: 't3', src: './images/hero-physica360.webp', title: 'Physica360 Lab', tag: '3D Visual', tilt: -1.2 },
      { id: 't4', src: './images/hero-rainatek.webp', title: 'Rainatek Enterprise', tag: 'B2B Direction', tilt: 1.9 },
    ],
  },
  {
    number: '04',
    eyebrow: 'EVENTS & IDENTITY · POSTERS & THUMBNAILS',
    titleMain: 'Posters',
    titleMuted: '& launches',
    description:
      'Bold type-led launch posters, YouTube thumbnails, and visual identities crafted to stop the scroll in under a second.',
    pills: ['Event posters', 'Thumbnail design', 'Typography'],
    bg: '#141313',
    ink: '#ede8e0',
    muted: '#9e968d',
    wireColor: 'rgba(255,255,255,0.34)',
    posters: [
      { id: 'e1', src: './images/gd-event-1.webp', title: 'Horizon 2.0', tag: 'Launch Poster', tilt: -2.0 },
      { id: 'e2', src: './images/hero-pforpix.webp', title: 'PforPIX Marketplace', tag: 'Thumbnails', tilt: 1.6 },
      { id: 'e3', src: './images/proj-madly.webp', title: 'Madly Gold', tag: 'Luxury Brand', tilt: -1.5 },
      { id: 'e4', src: './images/proj-tennis.webp', title: 'Pro Tennis 3D', tag: 'Arena Key Art', tilt: 2.1 },
    ],
  },
];

interface GraphicDesignShowcaseProps {
  onClose: () => void;
  onSwitchDoor: (id: 'apps' | 'web' | 'ai') => void;
}

/**
 * Exact therishithakor.com/graphic-designer/ inspired clothespin-on-a-wire scroll gallery.
 * Alternating mood bands, horizontal clothesline wire, wooden clothespins, gentle sway physics,
 * click-to-enlarge lightbox, thin bottom scroll progress bar, and Back to the doors control.
 */
export const GraphicDesignShowcase: React.FC<GraphicDesignShowcaseProps> = ({
  onClose,
  onSwitchDoor,
}) => {
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const [progress, setProgress] = useState(0);
  const [scrollShift, setScrollShift] = useState(0);
  const [lightbox, setLightbox] = useState<PosterItem | null>(null);

  const handleScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    const max = Math.max(1, el.scrollHeight - el.clientHeight);
    setProgress(Math.min(1, Math.max(0, el.scrollTop / max)));
    setScrollShift(el.scrollTop);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
      className="fixed inset-0 z-[130] flex flex-col bg-[#161414]"
    >
      {/* Scrollable Mood Bands */}
      <div
        ref={scrollRef}
        onScroll={handleScroll}
        className="flex-1 overflow-y-auto scroll-smooth"
      >
        {BANDS.map((band, bandIdx) => {
          // Subtle horizontal parallax glide on each clothesline row
          const dir = bandIdx % 2 === 0 ? -1 : 1;
          const offsetPx = ((scrollShift - bandIdx * 620) * 0.055 * dir);
          const clampedOffset = Math.max(-48, Math.min(48, offsetPx));

          return (
            <section
              key={band.number}
              className="relative min-h-[88vh] flex flex-col justify-center py-20 overflow-hidden"
              style={{ backgroundColor: band.bg, color: band.ink }}
            >
              {/* Band Header */}
              <div className="max-w-[1260px] w-full mx-auto px-5 sm:px-10 mb-12 grid lg:grid-cols-12 gap-6 items-end">
                <div className="lg:col-span-7">
                  <div
                    className="font-mono text-[11px] uppercase tracking-[0.2em] mb-3 flex items-center gap-3"
                    style={{ color: band.muted }}
                  >
                    <span className="font-bold">{band.number}</span>
                    <span className="w-8 h-px opacity-50" style={{ backgroundColor: band.muted }} />
                    <span>{band.eyebrow}</span>
                  </div>
                  <h2 className="font-head font-extrabold text-5xl sm:text-6xl lg:text-7xl tracking-[-0.04em] leading-none">
                    <span>{band.titleMain} </span>
                    <span className="opacity-45">{band.titleMuted}</span>
                  </h2>
                </div>
                <div className="lg:col-span-5">
                  <p className="text-sm leading-relaxed mb-4" style={{ color: band.muted }}>
                    {band.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {band.pills.map((pill) => (
                      <span
                        key={pill}
                        className="px-3 py-1 rounded-full text-[11px] font-medium border"
                        style={{
                          borderColor: `${band.ink}24`,
                          color: band.muted,
                        }}
                      >
                        {pill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Horizontal Clothesline Wire + Clothespin Hanging Posters */}
              <div className="relative w-full py-6">
                {/* Wire stretched edge to edge */}
                <div
                  className="w-full h-[1.5px] absolute left-0 right-0 top-[26px] z-10"
                  style={{ backgroundColor: band.wireColor }}
                />

                <motion.div
                  style={{ x: clampedOffset }}
                  className="max-w-[1380px] mx-auto px-5 sm:px-10 grid grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-8 relative z-20 will-change-transform"
                >
                  {band.posters.map((poster) => (
                    <motion.button
                      key={poster.id}
                      type="button"
                      onClick={() => setLightbox(poster)}
                      whileHover={{ rotate: 0, y: -6, scale: 1.03 }}
                      transition={{ type: 'spring', stiffness: 320, damping: 20 }}
                      style={{
                        rotate: poster.tilt,
                        transformOrigin: 'top center',
                      }}
                      className="group relative text-left cursor-pointer focus:outline-none"
                    >
                      {/* Realistic Wooden Clothespin */}
                      <div
                        className="w-3 sm:w-3.5 h-8 sm:h-9 mx-auto -mb-3 relative z-30 rounded-[3px] shadow-md"
                        style={{
                          background:
                            'linear-gradient(90deg, #b07f4d 0%, #e1b884 48%, #986b3d 100%)',
                          boxShadow: '0 4px 10px rgba(0,0,0,0.45)',
                        }}
                      >
                        <span className="absolute inset-x-0 top-[46%] h-[2px] bg-[#4a3219]/75" />
                      </div>

                      {/* White Polaroid / Print Frame */}
                      <div className="p-2 sm:p-2.5 bg-white shadow-[0_24px_55px_-18px_rgba(0,0,0,0.65)]">
                        <div className="aspect-[4/5] overflow-hidden bg-zinc-900">
                          <img
                            src={poster.src}
                            alt={`${poster.title} — ${poster.tag}`}
                            width={480}
                            height={600}
                            loading="lazy"
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                        </div>
                      </div>
                    </motion.button>
                  ))}
                </motion.div>
              </div>
            </section>
          );
        })}
      </div>

      {/* Bottom Floating Controls (matches therishithakor.com/graphic-designer/) */}
      <div className="absolute bottom-0 inset-x-0 z-30 px-5 sm:px-8 pb-4 pt-3 flex items-center justify-between gap-4 pointer-events-none">
        <button
          type="button"
          onClick={onClose}
          className="pointer-events-auto inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#1f1c1a]/85 backdrop-blur-xl border border-white/20 text-xs font-semibold text-[#ede8e0] hover:bg-white hover:text-[#1f1c1a] transition-colors shadow-xl"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Back to the doors
        </button>

        <div className="h-[2px] flex-1 max-w-[240px] bg-white/20 rounded-full overflow-hidden hidden sm:block">
          <div
            className="h-full bg-[#ede8e0] transition-all duration-150"
            style={{ width: `${Math.max(8, progress * 100)}%` }}
          />
        </div>

        <div className="pointer-events-auto flex items-center gap-2">
          <button
            type="button"
            onClick={() => onSwitchDoor('web')}
            className="hidden sm:inline-flex px-3.5 py-2 rounded-full bg-[#1f1c1a]/85 backdrop-blur-xl border border-white/20 text-[11px] font-medium text-[#ede8e0] hover:bg-white/15 transition"
          >
            Web Dev Door →
          </button>
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/70 bg-black/35 backdrop-blur-md px-3 py-1.5 rounded-full">
            Scroll ↓
          </span>
        </div>
      </div>

      {/* Poster Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
            className="fixed inset-0 z-[150] bg-black/88 backdrop-blur-md flex items-center justify-center p-5"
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
                className="w-full h-auto max-h-[76vh] object-contain bg-zinc-950"
              />
              <div className="pt-2.5 px-1 flex items-center justify-between text-slate-900">
                <span className="font-head font-bold text-sm">{lightbox.title}</span>
                <span className="font-mono text-[10px] uppercase tracking-wider text-slate-500">
                  {lightbox.tag}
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
