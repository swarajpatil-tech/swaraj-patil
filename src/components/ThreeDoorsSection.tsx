import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '@/data/portfolio';
import { REFERO_DESIGNS } from '@/data/showcaseMedia';
import { ScrollPortalShowcase, type ScrollPortalSlide } from '@/components/ScrollPortalShowcase';
import { GraphicDesignShowcase } from '@/components/GraphicDesignShowcase';

export type DoorId = 'uiux' | 'web' | 'graphic' | 'ai';

interface DoorConfig {
  id: DoorId;
  plateTop: string;
  plateBottom: string;
  title: string;
  eyebrow: string;
  subtitle: string;
  doorColor: string;
  doorDarkColor: string;
  pageBg: string;
  bullets: string[];
  projectIds: string[];
}

const DOORS: DoorConfig[] = [
  {
    id: 'uiux',
    plateTop: 'UI/UX',
    plateBottom: 'DESIGN',
    title: 'UI/UX Design',
    eyebrow: 'BEST-IN-CLASS INTERFACES & EDITORIAL SYSTEMS',
    subtitle: 'Curated web & product design studies sourced from refero.design/p/best-web-designs.',
    doorColor: '#5c7254',
    doorDarkColor: '#3e4f38',
    pageBg: 'linear-gradient(155deg, #0d1d14 0%, #162f20 55%, #1e422b 100%)',
    bullets: [
      'Typography hierarchy & calm editorial grids',
      'High-converting hero & navigation patterns',
      'Dark/light theme tokens & contrast balance',
      'Interactive scroll-driven case studies',
    ],
    projectIds: [],
  },
  {
    id: 'web',
    plateTop: 'WEB',
    plateBottom: 'DEVELOPER',
    title: 'Web Development',
    eyebrow: 'FAST, HIGH-CONVERTING CLIENT WEBSITES',
    subtitle: 'School portals, luxury storefronts, advisory sites & 39 Nashik business demos.',
    doorColor: '#9c4e26',
    doorDarkColor: '#6f3518',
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
    eyebrow: '56 FONTS IN USE SPECIMENS ON 4 ROPES',
    subtitle: 'Clothespin-on-a-wire scroll gallery featuring 14 editorial prints per rope.',
    doorColor: '#563949',
    doorDarkColor: '#3a2531',
    pageBg: 'linear-gradient(155deg, #1b1218 0%, #312029 55%, #4a313e 100%)',
    bullets: [
      'Editorial typography & print layouts',
      'Real-world identity & packaging systems',
      'Exhibition posters & cultural archive',
      'Horizontal scroll clothesline gallery',
    ],
    projectIds: [],
  },
  {
    id: 'ai',
    plateTop: 'AI &',
    plateBottom: 'AUTOMATION',
    title: 'AI & Automation',
    eyebrow: 'INTELLIGENT WORKFLOWS & SPATIAL AI BUILDS',
    subtitle: 'AI command centers, browser-local image synthesis, 3D apps & Gemini studios.',
    doorColor: '#243554',
    doorDarkColor: '#18243a',
    pageBg: 'linear-gradient(155deg, #061421 0%, #0b263d 55%, #0f3f63 100%)',
    bullets: [
      'Multi-LLM AI agents & voice-driven interfaces',
      '100% browser-local canvas & vision processing',
      'Prompt-to-3D WebGL synthesis with GLB export',
      'Automated WhatsApp, Sheets & webhook pipelines',
    ],
    projectIds: [
      'jarvis-ai-workspace',
      'physica360',
      'pureframe-studio',
      'swaraj-pro-tennis',
      'swaraj-pro-web-suite',
    ],
  },
];

const DARK_BG_MAP = [
  '#0b1526',
  '#0d231d',
  '#231226',
  '#24190c',
  '#15142b',
  '#261215',
  '#0c2026',
  '#1b1628',
  '#1c1f14',
];

function projectsToSlides(items: ProjectItem[]): ScrollPortalSlide[] {
  return items.map((p, i) => ({
    id: p.id,
    tag: `${String(i + 1).padStart(2, '0')} · ${p.status}`,
    title: p.title,
    desc: p.summary,
    stack: p.stack,
    url: p.liveUrl || p.repoUrl,
    urlLabel: p.linkLabel || 'Visit Live Site',
    image: p.image,
    bg: DARK_BG_MAP[i % DARK_BG_MAP.length],
    accent: p.accentHex,
    glow: `${p.accentHex}3d`,
    glowSoft: `${p.accentHex}1c`,
    metric: p.metrics[0]?.value || p.status,
    metricSub: p.metrics[0]?.label ? `${p.metrics[0].label} · ${p.tagline.slice(0, 34)}` : p.shortTitle,
  }));
}

function getProjectsForDoor(door: DoorConfig): ProjectItem[] {
  return door.projectIds
    .map((id) => PROJECTS.find((p) => p.id === id))
    .filter((p): p is ProjectItem => Boolean(p));
}

const UIUX_SLIDES: ScrollPortalSlide[] = REFERO_DESIGNS.map((r, i) => ({
  id: r.domain,
  tag: `${String(i + 1).padStart(2, '0')} · ${r.tag}`,
  title: r.title,
  desc: r.desc,
  stack: r.stack,
  url: r.url,
  urlLabel: 'Visit Website',
  image: r.image,
  bg: r.bg,
  accent: r.accent,
  glow: r.glow,
  glowSoft: r.glowSoft,
  metric: r.metric,
  metricSub: r.metricSub,
}));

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
      aria-label={`Open ${door.title}`}
      animate={{
        opacity: isDimmed ? 0.14 : 1,
        scale: isDimmed ? 0.94 : isFocused ? 1.03 : 1,
        filter: isDimmed ? 'blur(1.5px)' : 'blur(0px)',
      }}
      transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
      className="relative group outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] rounded-t-full cursor-pointer"
      style={{ perspective: '1300px' }}
    >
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

      <div
        className="relative w-[78px] h-[196px] sm:w-[160px] sm:h-[355px] lg:w-[218px] lg:h-[448px] p-[5px] sm:p-[11px] pb-0 transition-shadow duration-300"
        style={{
          borderRadius: '999px 999px 0 0',
          background: `linear-gradient(180deg, ${frameColor} 0%, ${
            theme === 'dark' ? '#24201d' : '#e7e2da'
          } 100%)`,
          boxShadow: frameShadow,
        }}
      >
        <div
          className="relative w-full h-full overflow-hidden"
          style={{
            borderRadius: '999px 999px 0 0',
            background: door.pageBg,
            boxShadow: 'inset 0 12px 32px rgba(0,0,0,0.65)',
          }}
        >
          <motion.div
            animate={{ rotateY: isOpening ? -84 : isFocused ? -7 : 0 }}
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
            <div
              className="mt-[28%] sm:mt-[31%] w-[82%] py-1.5 sm:py-2.5 px-1 sm:px-2 text-center shadow-lg border border-[#8f6c2a]/40 relative"
              style={{
                background:
                  'linear-gradient(135deg, #f3e1a6 0%, #c9a155 48%, #f1dc99 76%, #b2873d 100%)',
                boxShadow: '0 6px 14px rgba(0,0,0,0.38), inset 0 1px 0 rgba(255,255,255,0.65)',
              }}
            >
              <span className="absolute left-1 top-1/2 -translate-y-1/2 w-1 h-1 rounded-full bg-[#6d501f]/70" />
              <span className="absolute right-1 top-1/2 -translate-y-1/2 w-1 h-1 rounded-full bg-[#6d501f]/70" />
              <div className="font-head font-extrabold text-[6.5px] sm:text-[11px] lg:text-[12px] leading-tight tracking-[0.06em] text-[#2a1d08] uppercase">
                {door.plateTop}
                <br />
                {door.plateBottom}
              </div>
            </div>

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

            <div className="absolute right-[10%] top-[60%] flex flex-col items-center gap-1.5 sm:gap-3">
              <div className="relative flex items-center">
                <div
                  className="w-5 sm:w-12 h-1.5 sm:h-3.5 rounded-full shadow-md -mr-1.5 sm:-mr-2 z-10"
                  style={{
                    background: 'linear-gradient(180deg, #f6e4aa 0%, #c89f53 55%, #8f6b29 100%)',
                    boxShadow: '0 4px 8px rgba(0,0,0,0.45)',
                  }}
                />
                <div
                  className="w-3 h-3 sm:w-6 sm:h-6 rounded-full shadow-md"
                  style={{
                    background:
                      'radial-gradient(circle at 35% 35%, #faecc0 0%, #b88e42 65%, #75561f 100%)',
                  }}
                />
              </div>
              <div
                className="w-1.5 h-3 sm:w-3.5 sm:h-6 rounded-full flex items-center justify-center shadow"
                style={{ background: 'linear-gradient(135deg, #f3e0a4 0%, #b98f43 100%)' }}
              >
                <span className="w-[1.5px] sm:w-[2px] h-1 sm:h-2.5 bg-[#1a1306] rounded-full" />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.button>
  );
}

export const ThreeDoorsSection: React.FC<{
  theme?: 'dark' | 'light';
  onDoorChange?: (doorTitle: string | null) => void;
}> = ({ theme = 'dark', onDoorChange }) => {
  const [focusedDoor, setFocusedDoor] = useState<DoorId | null>(null);
  const [openingDoor, setOpeningDoor] = useState<DoorId | null>(null);
  const [activeDoor, setActiveDoor] = useState<DoorId | null>(null);
  const [zoomVeilBg, setZoomVeilBg] = useState<string | null>(null);

  const focusedConfig = useMemo(
    () => (focusedDoor ? DOORS.find((d) => d.id === focusedDoor) ?? null : null),
    [focusedDoor]
  );

  const zoomOrigin = useMemo(() => {
    if (openingDoor === 'uiux') return '16% 58%';
    if (openingDoor === 'web') return '39% 58%';
    if (openingDoor === 'graphic') return '61% 58%';
    if (openingDoor === 'ai') return '84% 58%';
    return '50% 58%';
  }, [openingDoor]);

  const webSlides = useMemo(
    () => projectsToSlides(getProjectsForDoor(DOORS.find((d) => d.id === 'web')!)),
    []
  );
  const aiSlides = useMemo(
    () => projectsToSlides(getProjectsForDoor(DOORS.find((d) => d.id === 'ai')!)),
    []
  );

  const handleOpen = (id: DoorId) => {
    if (openingDoor || activeDoor) return;
    const cfg = DOORS.find((d) => d.id === id)!;
    setFocusedDoor(id);
    setOpeningDoor(id);
    onDoorChange?.(cfg.title);
    window.setTimeout(() => setZoomVeilBg(cfg.pageBg), 360);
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
    onDoorChange?.(null);
  };

  return (
    <section
      id="doors"
      onMouseLeave={() => {
        if (!activeDoor && !openingDoor) setFocusedDoor(null);
      }}
      className="relative w-full overflow-hidden pt-14 sm:pt-24 transition-colors duration-500"
      style={{ backgroundColor: 'var(--bg)' }}
    >
      <div className="max-w-[1220px] mx-auto px-5 sm:px-8 text-center mb-8 sm:mb-12">
        <span className="sah-label mb-3">// PROJECTS</span>
        <h2 className="sah-h2">
          Magic happens <span className="text-[var(--accent)]">behind the doors.</span>
        </h2>
        <p className="text-xs sm:text-sm text-[var(--ink-soft)] mt-2.5 max-w-xl mx-auto">
          Tap any door to zoom straight through into scroll-driven showcases.
        </p>
      </div>

      <div className="relative w-full overflow-hidden">
        <motion.div
          animate={openingDoor ? { scale: 4.4, opacity: 0.92 } : { scale: 1, opacity: 1 }}
          transition={{
            duration: openingDoor ? 0.78 : 0.45,
            ease: openingDoor ? [0.55, 0.05, 0.35, 1] : [0.16, 1, 0.3, 1],
          }}
          style={{ transformOrigin: zoomOrigin }}
          className="max-w-[1280px] mx-auto px-2 sm:px-8 flex items-end justify-center gap-2 sm:gap-6 lg:gap-9 relative z-10 will-change-transform"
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

          <AnimatePresence>
            {focusedConfig && !activeDoor && !openingDoor && (
              <motion.div
                key={focusedConfig.id}
                initial={{ opacity: 0, x: 18 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 12 }}
                transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                className="hidden xl:block absolute z-20 pointer-events-none max-w-[290px]"
                style={{
                  right: focusedConfig.id === 'ai' || focusedConfig.id === 'graphic' ? undefined : '2%',
                  left: focusedConfig.id === 'ai' || focusedConfig.id === 'graphic' ? '2%' : undefined,
                  top: '26%',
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

        <div
          className="w-full h-3 sm:h-4 transition-colors duration-500"
          style={{
            background:
              theme === 'dark'
                ? 'linear-gradient(180deg, #2b2724 0%, #161412 100%)'
                : 'linear-gradient(180deg, #f3f1ed 0%, #dcd7ce 100%)',
          }}
        />
        <div
          className="w-full h-10 sm:h-16 transition-colors duration-500"
          style={{
            background:
              theme === 'dark'
                ? 'linear-gradient(180deg, rgba(200,135,75,0.12) 0%, var(--bg) 100%)'
                : 'linear-gradient(180deg, rgba(234,88,12,0.14) 0%, var(--bg) 100%)',
          }}
        />
      </div>

      {/* Threshold zoom veil */}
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

      {/* Scroll.html-powered showcases for UI/UX, Web Dev, AI & Automation + Clothespin Gallery for Graphic Design */}
      {activeDoor === 'uiux' && (
        <ScrollPortalShowcase
          heading="UI/UX Design Showcase"
          slides={UIUX_SLIDES}
          onClose={handleClose}
        />
      )}
      {activeDoor === 'web' && (
        <ScrollPortalShowcase
          heading="Web Development Builds"
          slides={webSlides}
          onClose={handleClose}
        />
      )}
      {activeDoor === 'ai' && (
        <ScrollPortalShowcase
          heading="AI & Automation Lab"
          slides={aiSlides}
          onClose={handleClose}
        />
      )}
      {activeDoor === 'graphic' && <GraphicDesignShowcase onClose={handleClose} />}

      {/* SEO-Complete DOM index always present on page load */}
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
