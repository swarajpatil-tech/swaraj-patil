import React, { useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Check, ExternalLink, X } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '@/data/portfolio';
import { WebDevShowcase } from '@/components/WebDevShowcase';
import { GraphicDesignShowcase } from '@/components/GraphicDesignShowcase';

export type DoorId = 'apps' | 'web' | 'graphic' | 'ai';

interface DoorConfig {
  id: DoorId;
  plateTop: string;
  plateBottom: string;
  title: string;
  eyebrow: string;
  subtitle: string;
  doorColor: string;
  doorDarkColor: string;
  accent: string;
  pageBg: string;
  bullets: string[];
  projectIds: string[];
}

const DOORS: DoorConfig[] = [
  {
    id: 'apps',
    plateTop: 'APP',
    plateBottom: 'DEVELOPER',
    title: 'App Development',
    eyebrow: 'FROM THE FIRST IDEA TO INTERACTIVE RELEASE',
    subtitle: 'Interactive web apps, 3D browser games & utility suites built to feel native.',
    doorColor: '#5c7254', // Olive sage green matching screenshot
    doorDarkColor: '#3e4f38',
    accent: '#84cc16',
    pageBg: 'linear-gradient(155deg, #0d1d14 0%, #162f20 55%, #1e422b 100%)',
    bullets: [
      'Interactive 3D & MediaPipe motion control',
      'Clean component architecture & state design',
      'Keyboard, mouse & phone-first UX',
      'Fast Vite/React builds with zero bloat',
    ],
    projectIds: ['swaraj-pro-tennis', 'swaraj-pro-web-suite'],
  },
  {
    id: 'web',
    plateTop: 'WEB',
    plateBottom: 'DEVELOPER',
    title: 'Web Development',
    eyebrow: 'FAST, HIGH-CONVERTING CLIENT WEBSITES',
    subtitle: 'School portals, luxury storefronts, advisory sites & 39 Nashik business demos.',
    doorColor: '#9c4e26', // Warm terracotta orange matching screenshot
    doorDarkColor: '#6f3518',
    accent: '#f97316',
    pageBg: 'linear-gradient(155deg, #211108 0%, #3d1d0c 55%, #632f13 100%)',
    bullets: [
      'Mobile-first React, TypeScript & Tailwind sites',
      'Luxury editorial e-commerce & WhatsApp checkout',
      'Technical SEO, fast LCP & clean schema markup',
      'Institutional, real estate & local brand sites',
    ],
    projectIds: [
      'nees1-live',
      'deeps-in-market-live',
      'rainatek',
      'unicus-estate',
      'nashik-demos',
      'madly-wholesale',
      'luxury-watch',
      'pforpix-live',
      'sandeeps-music-academy',
    ],
  },
  {
    id: 'graphic',
    plateTop: 'GRAPHIC',
    plateBottom: 'DESIGNER',
    title: 'Graphic Design',
    eyebrow: 'CAMPAIGNS, POSTERS & EDITORIAL CRAFT',
    subtitle: 'Clothespin gallery of social campaigns, posters, carousels, thumbnails & visual identities.',
    doorColor: '#563949', // Muted plum burgundy matching therishithakor.com
    doorDarkColor: '#3a2531',
    accent: '#d97757',
    pageBg: 'linear-gradient(155deg, #1b1218 0%, #312029 55%, #4a313e 100%)',
    bullets: [
      'Editorial real-estate & luxury campaign posters',
      'Minimalist art direction & Swiss-grid carousels',
      'High-CTR thumbnails & bold event launch visuals',
      'Scroll-driven clothespin-on-a-wire showcase',
    ],
    projectIds: ['pforpix-live', 'madly-wholesale', 'luxury-watch'],
  },
  {
    id: 'ai',
    plateTop: 'AI &',
    plateBottom: 'AUTOMATION',
    title: 'AI & Automation Lab',
    eyebrow: 'INTELLIGENT WORKFLOWS & SPATIAL AI BUILDS',
    subtitle: 'AI command centers, browser-local image synthesis & Gemini 3D studios.',
    doorColor: '#243554', // Deep slate navy blue matching screenshot
    doorDarkColor: '#18243a',
    accent: '#38bdf8',
    pageBg: 'linear-gradient(155deg, #061421 0%, #0b263d 55%, #0f3f63 100%)',
    bullets: [
      'Multi-LLM AI agents & voice-driven interfaces',
      '100% browser-local canvas & vision processing',
      'Prompt-to-3D WebGL synthesis with GLB export',
      'Automated WhatsApp, Sheets & webhook pipelines',
    ],
    projectIds: ['jarvis-ai-workspace', 'physica360', 'pureframe-studio'],
  },
];

function getProjectsForDoor(door: DoorConfig): ProjectItem[] {
  return door.projectIds
    .map((id) => PROJECTS.find((p) => p.id === id))
    .filter((p): p is ProjectItem => Boolean(p));
}

/* 3D-Tilt Project Card inside the opened portal */
function TiltProjectCard({
  project,
  accent,
  idx,
}: {
  project: ProjectItem;
  accent: string;
  idx: number;
}) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -ny * 7, ry: nx * 9 });
  };

  const targetUrl = project.liveUrl || project.repoUrl;

  return (
    <motion.article
      ref={cardRef}
      initial={{ opacity: 0, y: 26, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.45, delay: idx * 0.055, ease: [0.16, 1, 0.3, 1] }}
      onMouseMove={handleMove}
      onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
      style={{
        transform: `perspective(950px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        transition: 'transform 0.16s ease-out',
      }}
      className="group rounded-2xl overflow-hidden bg-white/[0.08] border border-white/15 backdrop-blur-md shadow-2xl flex flex-col"
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-black/40">
        <img
          src={project.image}
          alt={`${project.title} screenshot`}
          width={640}
          height={400}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <span
          className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full font-mono text-[10px] font-bold uppercase tracking-wider text-white shadow"
          style={{ backgroundColor: accent }}
        >
          {project.status}
        </span>
      </div>
      <div className="p-4 sm:p-5 flex flex-col flex-1 text-white">
        <h3 className="font-head font-bold text-lg leading-tight mb-1.5">{project.title}</h3>
        <p className="text-xs text-white/75 leading-relaxed mb-3 flex-1">{project.tagline}</p>
        <div className="flex flex-wrap gap-1.5 mb-4">
          {project.stack.slice(0, 4).map((tool) => (
            <span
              key={tool}
              className="px-2.5 py-0.5 rounded-full bg-white/10 border border-white/15 font-mono text-[10px] text-white/85"
            >
              {tool}
            </span>
          ))}
        </div>
        {targetUrl ? (
          <a
            href={targetUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center gap-1.5 w-full py-2.5 rounded-xl font-bold text-xs text-slate-950 bg-white hover:bg-white/90 transition-colors"
          >
            {project.linkLabel || 'Visit Live Site'} <ExternalLink className="w-3.5 h-3.5" />
          </a>
        ) : (
          <span className="inline-flex items-center justify-center w-full py-2.5 rounded-xl border border-white/20 font-mono text-[11px] text-white/75">
            {project.status === 'In Deployment' ? 'In deployment' : 'In progress'}
          </span>
        )}
      </div>
    </motion.article>
  );
}

/* Single Arched Fluted Door with Brass Nameplate & Sculpted Lever Handle */
function ArchedDoor({
  door,
  isFocused,
  isDimmed,
  isOpening,
  onFocus,
  onOpen,
  theme,
}: {
  door: DoorConfig;
  isFocused: boolean;
  isDimmed: boolean;
  isOpening: boolean;
  onFocus: () => void;
  onOpen: () => void;
  theme: 'dark' | 'light';
}) {
  const frameColor = theme === 'dark' ? '#3d3834' : '#f7f6f3';
  const frameShadow =
    theme === 'dark'
      ? '0 24px 60px rgba(0,0,0,0.72), inset 0 0 0 1px rgba(237,232,224,0.16)'
      : '0 22px 48px rgba(29,16,32,0.14), inset 0 0 0 2px rgba(255,255,255,0.85)';

  return (
    <motion.button
      type="button"
      onClick={onOpen}
      onMouseEnter={onFocus}
      onFocus={onFocus}
      aria-label={`Open ${door.title} projects`}
      animate={{
        opacity: isDimmed ? 0.14 : 1,
        scale: isDimmed ? 0.94 : isFocused ? 1.03 : 1,
        filter: isDimmed ? 'blur(1.5px)' : 'blur(0px)',
      }}
      transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
      className="relative group outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] rounded-t-full cursor-pointer"
      style={{
        perspective: '1300px',
      }}
    >
      {/* Subtle radial spotlight behind focused door */}
      <div
        className="pointer-events-none absolute -inset-x-10 -top-12 bottom-0 transition-opacity duration-500"
        style={{
          opacity: isFocused ? 1 : 0,
          background:
            theme === 'dark'
              ? 'radial-gradient(ellipse at 50% 35%, rgba(255,244,224,0.16) 0%, transparent 65%)'
              : 'radial-gradient(ellipse at 50% 35%, rgba(255,255,255,0.95) 0%, transparent 68%)',
        }}
      />

      {/* Outer Arched Alabaster Molding Frame */}
      <div
        className="relative w-[82px] h-[205px] sm:w-[162px] sm:h-[360px] lg:w-[218px] lg:h-[448px] p-[5px] sm:p-[11px] pb-0 transition-shadow duration-300"
        style={{
          borderRadius: '999px 999px 0 0',
          background: `linear-gradient(180deg, ${frameColor} 0%, ${
            theme === 'dark' ? '#24201d' : '#e7e2da'
          } 100%)`,
          boxShadow: frameShadow,
        }}
      >
        {/* Recessed Dark Portal Void behind the swinging door */}
        <div
          className="relative w-full h-full overflow-hidden"
          style={{
            borderRadius: '999px 999px 0 0',
            background: door.pageBg,
            boxShadow: 'inset 0 12px 32px rgba(0,0,0,0.65)',
          }}
        >
          {/* Swinging Fluted Door Leaf */}
          <motion.div
            animate={{
              rotateY: isOpening ? -84 : isFocused ? -7 : 0,
            }}
            transition={{ duration: isOpening ? 0.58 : 0.4, ease: [0.16, 1, 0.3, 1] }}
            style={{
              transformOrigin: 'left center',
              transformStyle: 'preserve-3d',
              borderRadius: '999px 999px 0 0',
              background: `
                repeating-linear-gradient(
                  90deg,
                  rgba(255,255,255,0.06) 0px,
                  rgba(255,255,255,0.06) 3px,
                  rgba(0,0,0,0.16) 3px,
                  rgba(0,0,0,0.16) 6px,
                  rgba(255,255,255,0.02) 6px,
                  rgba(255,255,255,0.02) 9px
                ),
                linear-gradient(180deg, ${door.doorDarkColor} 0%, ${door.doorColor} 38%, ${door.doorDarkColor} 100%)
              `,
              boxShadow: 'inset 0 0 28px rgba(0,0,0,0.35)',
            }}
            className="absolute inset-0 flex flex-col items-center"
          >
            {/* Brushed Brass Engraved Nameplate */}
            <div
              className="mt-[28%] sm:mt-[31%] w-[82%] py-1.5 sm:py-2.5 px-1 sm:px-2 text-center shadow-lg border border-[#8f6c2a]/40 relative"
              style={{
                background:
                  'linear-gradient(135deg, #f3e1a6 0%, #c9a155 48%, #f1dc99 76%, #b2873d 100%)',
                boxShadow: '0 6px 14px rgba(0,0,0,0.38), inset 0 1px 0 rgba(255,255,255,0.65)',
              }}
            >
              {/* Tiny corner screws */}
              <span className="absolute left-1 top-1/2 -translate-y-1/2 w-1 h-1 rounded-full bg-[#6d501f]/70" />
              <span className="absolute right-1 top-1/2 -translate-y-1/2 w-1 h-1 rounded-full bg-[#6d501f]/70" />
              <div className="font-head font-extrabold text-[7px] sm:text-[11px] lg:text-[12px] leading-tight tracking-[0.06em] text-[#2a1d08] uppercase">
                {door.plateTop}
                <br />
                {door.plateBottom}
              </div>
            </div>

            {/* "Click to enter" Pill (appears cleanly on hover/focus) */}
            <motion.span
              animate={{
                opacity: isFocused && !isOpening ? 1 : 0,
                y: isFocused && !isOpening ? 0 : 8,
                scale: isFocused && !isOpening ? 1 : 0.94,
              }}
              transition={{ duration: 0.25 }}
              className="hidden sm:inline-flex mt-6 px-4 py-1.5 rounded-full bg-[#111014] text-white text-[11px] font-semibold shadow-xl border border-white/15"
            >
              Click to enter
            </motion.span>

            {/* Brass Lever Handle & Keyhole Escutcheon */}
            <div className="absolute right-[10%] top-[60%] flex flex-col items-center gap-2 sm:gap-3">
              {/* Lever Handle */}
              <div className="relative flex items-center">
                <div
                  className="w-6 sm:w-12 h-2 sm:h-3.5 rounded-full shadow-md -mr-2 z-10"
                  style={{
                    background:
                      'linear-gradient(180deg, #f6e4aa 0%, #c89f53 55%, #8f6b29 100%)',
                    boxShadow: '0 4px 8px rgba(0,0,0,0.45)',
                  }}
                />
                <div
                  className="w-3.5 h-3.5 sm:w-6 sm:h-6 rounded-full shadow-md"
                  style={{
                    background:
                      'radial-gradient(circle at 35% 35%, #faecc0 0%, #b88e42 65%, #75561f 100%)',
                  }}
                />
              </div>
              {/* Keyhole Plate */}
              <div
                className="w-2 h-3.5 sm:w-3.5 sm:h-6 rounded-full flex items-center justify-center shadow"
                style={{
                  background:
                    'linear-gradient(135deg, #f3e0a4 0%, #b98f43 100%)',
                }}
              >
                <span className="w-[2px] h-1.5 sm:h-2.5 bg-[#1a1306] rounded-full" />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.button>
  );
}

export const ThreeDoorsSection: React.FC<{ theme?: 'dark' | 'light' }> = ({
  theme = 'dark',
}) => {
  const [focusedDoor, setFocusedDoor] = useState<DoorId | null>(null);
  const [openingDoor, setOpeningDoor] = useState<DoorId | null>(null);
  const [activeDoor, setActiveDoor] = useState<DoorId | null>(null);
  const [zoomVeilBg, setZoomVeilBg] = useState<string | null>(null);

  const currentDoor = useMemo(
    () => (activeDoor ? DOORS.find((d) => d.id === activeDoor) ?? null : null),
    [activeDoor]
  );

  const focusedConfig = useMemo(
    () => (focusedDoor ? DOORS.find((d) => d.id === focusedDoor) ?? null : null),
    [focusedDoor]
  );

  const zoomOrigin = useMemo(() => {
    if (openingDoor === 'apps') return '16% 58%';
    if (openingDoor === 'web') return '39% 58%';
    if (openingDoor === 'graphic') return '61% 58%';
    if (openingDoor === 'ai') return '84% 58%';
    return '50% 58%';
  }, [openingDoor]);

  const handleOpen = (id: DoorId) => {
    if (openingDoor || activeDoor) return;
    const cfg = DOORS.find((d) => d.id === id)!;
    setFocusedDoor(id);
    setOpeningDoor(id);
    // Start tinted threshold veil mid-zoom so entering the portal feels seamless
    window.setTimeout(() => {
      setZoomVeilBg(cfg.pageBg);
    }, 360);
    window.setTimeout(() => {
      setActiveDoor(id);
      setOpeningDoor(null);
      setZoomVeilBg(null);
    }, 820);
  };

  const handleClose = () => {
    setActiveDoor(null);
    setOpeningDoor(null);
    setZoomVeilBg(null);
    setFocusedDoor(null);
  };

  const switchToDoor = (id: DoorId) => {
    setActiveDoor(null);
    window.setTimeout(() => handleOpen(id), 180);
  };

  return (
    <section
      id="doors"
      onMouseLeave={() => {
        if (!activeDoor && !openingDoor) setFocusedDoor(null);
      }}
      className="relative w-full overflow-hidden pt-20 sm:pt-28 transition-colors duration-500"
      style={{
        backgroundColor: 'var(--bg)',
      }}
    >
      {/* Headline seamlessly merged onto the wall background */}
      <div className="max-w-[1220px] mx-auto px-5 sm:px-8 text-center mb-10 sm:mb-14">
        <span className="sah-label mb-3">// PROJECTS</span>
        <h2 className="sah-h2">
          Magic happens <span className="text-[var(--accent)]">behind the doors.</span>
        </h2>
        <p className="text-sm text-[var(--ink-soft)] mt-3 max-w-xl mx-auto">
          Hover a door to preview the craft. Click to swing it open and explore real shipped builds.
        </p>
      </div>

      {/* Seamless Full-Bleed Architectural Wall + Baseboard (NO BOX!) */}
      <div className="relative w-full overflow-hidden">
        <motion.div
          animate={
            openingDoor
              ? { scale: 4.4, opacity: 0.92 }
              : { scale: 1, opacity: 1 }
          }
          transition={{
            duration: openingDoor ? 0.78 : 0.45,
            ease: openingDoor ? [0.55, 0.05, 0.35, 1] : [0.16, 1, 0.3, 1],
          }}
          style={{ transformOrigin: zoomOrigin }}
          className="max-w-[1280px] mx-auto px-2 sm:px-8 flex items-end justify-center gap-2 sm:gap-7 lg:gap-10 relative z-10 will-change-transform"
        >
          {DOORS.map((door) => (
            <ArchedDoor
              key={door.id}
              door={door}
              isFocused={focusedDoor === door.id}
              isDimmed={
                (focusedDoor !== null && focusedDoor !== door.id) ||
                (openingDoor !== null && openingDoor !== door.id)
              }
              isOpening={openingDoor === door.id}
              onFocus={() => setFocusedDoor(door.id)}
              onOpen={() => handleOpen(door.id)}
              theme={theme}
            />
          ))}

          {/* Floating Spotlight Capability Panel (matches therishithakor.com/work on desktop hover!) */}
          <AnimatePresence>
            {focusedConfig && !activeDoor && !openingDoor && (
              <motion.div
                key={focusedConfig.id}
                initial={{ opacity: 0, x: 18 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 12 }}
                transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                className="hidden xl:block absolute z-20 pointer-events-none max-w-[300px]"
                style={{
                  right: focusedConfig.id === 'ai' ? undefined : '4%',
                  left: focusedConfig.id === 'ai' ? '4%' : undefined,
                  top: '28%',
                }}
              >
                <h3 className="font-head font-extrabold text-3xl text-[var(--ink)] tracking-tight">
                  {focusedConfig.title}
                </h3>
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--ink-soft)] mt-1 mb-4">
                  {focusedConfig.eyebrow}
                </p>
                <ul className="space-y-2.5">
                  {focusedConfig.bullets.map((b) => (
                    <li
                      key={b}
                      className="flex items-center gap-2.5 text-sm font-medium text-[var(--ink)]"
                    >
                      <span
                        className="w-5 h-5 rounded-full flex items-center justify-center shrink-0 text-white"
                        style={{ backgroundColor: focusedConfig.doorColor }}
                      >
                        <Check className="w-3 h-3 stroke-[3]" />
                      </span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Continuous Wall Baseboard + Floor Shadow Seam */}
        <div
          className="w-full h-3 sm:h-4 transition-colors duration-500"
          style={{
            background:
              theme === 'dark'
                ? 'linear-gradient(180deg, #2b2724 0%, #161412 100%)'
                : 'linear-gradient(180deg, #f3f1ed 0%, #dcd7ce 100%)',
            boxShadow:
              theme === 'dark'
                ? 'inset 0 1px 0 rgba(237,232,224,0.08)'
                : 'inset 0 1px 0 rgba(255,255,255,0.9)',
          }}
        />
        <div
          className="w-full h-14 sm:h-20 transition-colors duration-500"
          style={{
            background:
              theme === 'dark'
                ? 'linear-gradient(180deg, rgba(200,135,75,0.12) 0%, var(--bg) 100%)'
                : 'linear-gradient(180deg, rgba(234,88,12,0.14) 0%, var(--bg) 100%)',
          }}
        />
      </div>

      {/* Full-Screen Zoom-In Portal Threshold Veil */}
      <AnimatePresence>
        {zoomVeilBg && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.42, ease: 'easeInOut' }}
            className="fixed inset-0 z-[115] pointer-events-none"
            style={{ background: zoomVeilBg }}
          />
        )}
      </AnimatePresence>

      {/* Opened Door Full-Screen Portal Showcase */}
      <AnimatePresence>
        {currentDoor?.id === 'web' && (
          <WebDevShowcase
            key="web-showcase"
            projects={getProjectsForDoor(currentDoor)}
            onClose={handleClose}
            onSwitchDoor={(nextId) => switchToDoor(nextId)}
          />
        )}
        {currentDoor?.id === 'graphic' && (
          <GraphicDesignShowcase
            key="graphic-showcase"
            onClose={handleClose}
            onSwitchDoor={(nextId) => switchToDoor(nextId)}
          />
        )}
        {currentDoor && currentDoor.id !== 'web' && currentDoor.id !== 'graphic' && (
          <motion.div
            key={currentDoor.id}
            initial={{ opacity: 0, scale: 1.03 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.02 }}
            transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-[120] flex flex-col overflow-hidden"
            style={{ background: currentDoor.pageBg }}
          >
            <div className="flex items-center justify-between gap-3 px-5 sm:px-10 py-4 border-b border-white/15 shrink-0">
              <button
                type="button"
                onClick={handleClose}
                className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs font-semibold backdrop-blur-md transition flex items-center gap-1.5"
              >
                <ArrowLeft className="w-3.5 h-3.5" /> Back to Doors
              </button>
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/80 hidden sm:inline">
                {currentDoor.title}
              </span>
              <button
                type="button"
                onClick={handleClose}
                aria-label="Close door view"
                className="w-9 h-9 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white flex items-center justify-center transition"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-5 sm:px-10 py-8">
              <div className="max-w-[1220px] mx-auto">
                <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/65 mb-2">
                      {currentDoor.eyebrow}
                    </p>
                    <h3 className="font-head font-extrabold text-3xl sm:text-5xl text-white tracking-tight">
                      {currentDoor.title}
                    </h3>
                    <p className="text-sm text-white/75 mt-2 max-w-xl">{currentDoor.subtitle}</p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {DOORS.filter((d) => d.id !== currentDoor.id).map((other) => (
                      <button
                        key={other.id}
                        type="button"
                        onClick={() => switchToDoor(other.id)}
                        className="px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-xs font-medium text-white flex items-center gap-2 transition"
                      >
                        <span
                          className="w-2.5 h-2.5 rounded-full"
                          style={{ backgroundColor: other.accent }}
                        />
                        {other.title}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                  {getProjectsForDoor(currentDoor).length > 0 ? (
                    getProjectsForDoor(currentDoor).map((project, idx) => (
                      <TiltProjectCard
                        key={project.id}
                        project={project}
                        accent={currentDoor.accent}
                        idx={idx}
                      />
                    ))
                  ) : (
                    <div className="col-span-full py-12 text-center font-mono text-sm text-white/75">
                      In progress
                    </div>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Permanent HTML-indexed project list for crawlers & SEO (exists on page load) */}
      <div className="sr-only" aria-label="Portfolio projects grouped by discipline">
        {DOORS.map((door) => (
          <section key={door.id}>
            <h3>{door.title}</h3>
            <p>{door.subtitle}</p>
            <ul>
              {getProjectsForDoor(door).map((project) => (
                <li key={project.id}>
                  <h4>{project.title}</h4>
                  <p>{project.summary}</p>
                  <p>Tools: {project.stack.join(', ')}</p>
                  {(project.liveUrl || project.repoUrl) && (
                    <a href={project.liveUrl || project.repoUrl}>
                      {project.linkLabel || 'Visit Live Site'} — {project.title}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </section>
  );
};

export default ThreeDoorsSection;
