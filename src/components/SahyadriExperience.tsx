import React, { Suspense, useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Expand,
  ExternalLink,
  Guitar,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  Palette,
  Smartphone,
  Star,
  X,
} from 'lucide-react';
import {
  CREDENTIALS,
  GALLERY_ITEMS,
  GalleryItem,
  PROFILE,
  PROJECTS,
  ProjectCategory,
  ProjectItem,
  SERVICES,
  SKILL_GROUPS,
} from '@/data/portfolio';
import { GuitarStringDivider } from '@/components/GuitarStringDivider';
import { MagneticButton } from '@/components/MagneticButton';
import AnimatedContent from '@/components/AnimatedContent';
import {
  StackMarqueeStrip,
  AutomationShowcase,
  SystemProfileTerminal,
  HonorsTimeline,
  ScopeEstimator,
  SocialNarrative,
  ResumeButton,
} from '@/components/NetlifyClonedSections';
import { ResumeModal } from '@/components/ResumeModal';
import { ModelShowcaseSection } from '@/components/ModelShowcaseSection';
import { ThreeDoorsSection } from '@/components/ThreeDoorsSection';
import type { CircularCarouselItem } from '@/components/CircularCarousel';

// Lazy-load heavy 3D / WebGL React Bits components for smooth mobile performance
const Lanyard = React.lazy(() => import('@/components/Lanyard'));
const CircularCarousel = React.lazy(() => import('@/components/CircularCarousel'));

const SERVICE_PREVIEWS = [
  './images/proj-school.webp',
  './images/proj-madly.webp',
  './images/proj-market.webp',
  './images/proj-watch.webp',
];

function MarqueeGhost({ word }: { word: string }) {
  return (
    <div className="pointer-events-none select-none overflow-hidden -mb-6 sm:-mb-10 opacity-[0.07]">
      <div
        className="font-head font-extrabold uppercase text-[14vw] leading-none whitespace-nowrap tracking-tighter"
        style={{
          color: 'transparent',
          WebkitTextStroke: '1.5px var(--ink)',
        }}
      >
        {word} Â· {word} Â· {word}
      </div>
    </div>
  );
}

/** Simple visibility gate so 3D scenes only mount near viewport */
function InViewGate({ children, heightClass = 'h-[460px]' }: { children: React.ReactNode; heightClass?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setVisible(true);
          io.disconnect();
        }
      },
      { rootMargin: '250px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className={`relative w-full ${heightClass}`}>
      {visible ? (
        children
      ) : (
        <div className="w-full h-full rounded-3xl bg-[var(--bg-alt)] border border-[var(--line)] flex items-center justify-center font-mono text-xs text-[var(--ink-soft)]">
          Loading interactive 3Dâ€¦
        </div>
      )}
    </div>
  );
}

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.14 },
  transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const },
};

interface SahyadriExperienceProps {
  theme: 'light' | 'dark';
  soundEnabled: boolean;
}

export const SahyadriExperience: React.FC<SahyadriExperienceProps> = ({ theme, soundEnabled }) => {
  const [activeService, setActiveService] = useState<number | null>(null);
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });
  const [projCat, setProjCat] = useState<ProjectCategory>('All');
  const [activeProjId, setActiveProjId] = useState<string>(PROJECTS[0].id);
  const [caseStudy, setCaseStudy] = useState<ProjectItem | null>(null);
  const [lightbox, setLightbox] = useState<GalleryItem | null>(null);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [inqName, setInqName] = useState('');
  const [inqContact, setInqContact] = useState('');
  const [inqArea, setInqArea] = useState('Web Design & Engineering');
  const [inqNote, setInqNote] = useState('');

  useEffect(() => {
    if (!caseStudy && !lightbox) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setCaseStudy(null);
        setLightbox(null);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [caseStudy, lightbox]);

  const filteredProjects =
    projCat === 'All' ? PROJECTS : PROJECTS.filter((p) => p.category === projCat);
  const activeProj =
    filteredProjects.find((p) => p.id === activeProjId) || filteredProjects[0];

  const carouselItems: CircularCarouselItem[] = GALLERY_ITEMS.map((g) => ({
    src: g.image,
    alt: g.title,
    title: g.title,
    subtitle: g.category,
  }));

  const fadeBg = theme === 'dark' ? '#0b1022' : '#faf6f0';
  const mainCert = CREDENTIALS[0];

  return (
    <>
      {/* Production Stack & Creative Arsenal Marquee (from swarajpatil1.netlify.app) */}
      <StackMarqueeStrip />

      {/* // 01 â€” ABOUT + REAL 3D LANYARD (Full unclipped view!) */}
      <section id="about" className="relative py-20 sm:py-28 px-5 sm:px-8 max-w-[1220px] mx-auto overflow-visible">
        <MarqueeGhost word="ABOUT" />
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center relative z-10">
          {/* Installed @react-bits Lanyard (real Three.js physics â€” full unclipped view!) */}
          <div className="lg:col-span-5">
            <InViewGate heightClass="h-[580px] sm:h-[660px]">
              <Suspense
                fallback={
                  <div className="w-full h-full rounded-3xl bg-[var(--bg-alt)] flex items-center justify-center font-mono text-xs text-[var(--ink-soft)]">
                    Loading 3D Lanyardâ€¦
                  </div>
                }
              >
                <Lanyard
                  frontImage="./images/swaraj-night.webp"
                  backImage="./images/lanyard-back.svg"
                  strapImage="./images/lanyard-strap.svg"
                  strapColor="#3b1638"
                  orientation="portrait"
                  finish="glossy"
                  metal="gold"
                  interactive
                  breeze={0.25}
                  size={0.54}
                  strapLength={0.34}
                  anchor="center"
                  className="overflow-visible"
                />
              </Suspense>
            </InViewGate>
            <p className="text-center font-mono text-[11px] text-[var(--ink-soft)] mt-2">
              â†³ drag, swing, stretch &amp; flip the full 3D lanyard
            </p>
          </div>

          <AnimatedContent distance={54} duration={0.85} blur={6} tilt={6} stagger={0.07} className="lg:col-span-7 space-y-6">
            <span className="sah-label">// 01 â€” ABOUT ME</span>
            <h2 className="sah-h2">
              Code, design &amp; acoustic <span className="text-[var(--accent)]">guitar.</span>
            </h2>
            <p className="text-base text-[var(--ink-soft)] leading-[1.72] max-w-xl">
              Iâ€™m <strong className="text-[var(--ink)]">{PROFILE.fullName}</strong> â€” a 16-year-old
              Grade 10 student in Nashik, Maharashtra, India. Self-taught web developer, UI/UX
              designer, and AI agent developer. <strong className="text-[var(--ink)]">Trinity Certified
              acoustic guitarist</strong> and <strong className="text-[var(--ink)]">Grade B</strong> in
              the Intermediate Drawing Exam.
            </p>
            <p className="text-sm sm:text-base text-[var(--ink-soft)] leading-[1.7] max-w-xl">
              I build mainly from a phone, with occasional laptop access â€” turning big ideas into
              memorable sites and automations. Currently{' '}
              <strong className="text-[var(--accent)]">available for freelance work.</strong>
            </p>

            {/* Sound-wave bars near guitar mention */}
            <div className="flex flex-wrap items-center gap-4 p-4 rounded-2xl bg-[var(--card)] border border-[var(--line)] max-w-lg">
              <Guitar className="w-5 h-5 text-[var(--accent)] shrink-0" />
              <div className="flex items-end gap-1 h-7">
                {[0.4, 0.9, 0.55, 1, 0.65, 0.85, 0.45, 0.95, 0.5, 0.75].map((h, i) => (
                  <span
                    key={i}
                    className="w-1 rounded-full bg-[var(--accent)] animate-pulse"
                    style={{ height: `${h * 100}%`, animationDelay: `${i * 0.12}s` }}
                  />
                ))}
              </div>
              <span className="font-mono text-[11px] text-[var(--ink-soft)]">
                Trinity Certified Acoustic Guitarist
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              {[
                { icon: MapPin, label: 'Nashik, Maharashtra' },
                { icon: Palette, label: 'Grade B Drawing' },
                { icon: Smartphone, label: 'Phone-First Builder' },
              ].map((c) => {
                const Icon = c.icon;
                return (
                  <span
                    key={c.label}
                    className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-[var(--card)] border border-[var(--line)] text-xs font-semibold text-[var(--ink)]"
                  >
                    <Icon className="w-3.5 h-3.5 text-[var(--accent)]" /> {c.label}
                  </span>
                );
              })}
              <ResumeButton onClick={() => setResumeOpen(true)} />
            </div>
          </AnimatedContent>
        </div>
      </section>

      <GuitarStringDivider noteFreq={110.0} noteLabel="A2" soundEnabled={soundEnabled} />

      {/* // 02 â€” SERVICES (Cursor-Following Preview Image on Hover!) */}
      <section
        id="services"
        className="relative py-20 sm:py-28 px-5 sm:px-8 max-w-[1220px] mx-auto"
        onMouseMove={(e) => setCursorPos({ x: e.clientX, y: e.clientY })}
      >
        <MarqueeGhost word="SERVICES" />
        <AnimatedContent distance={48} duration={0.8} blur={5} stagger={0.08} className="relative z-10 mb-12">
          <span className="sah-label mb-3">// 02 â€” SERVICES</span>
          <h2 className="sah-h2">
            Digital presence that <span className="text-[var(--accent)]">stands out.</span>
          </h2>
        </AnimatedContent>

        <AnimatedContent
          distance={46}
          duration={0.78}
          ease="expo.out"
          stagger={0.09}
          className="relative z-10 divide-y divide-[var(--line)] border-y border-[var(--line)]"
        >
          {SERVICES.map((svc, idx) => (
            <div
              key={svc.id}
              onMouseEnter={() => setActiveService(idx)}
              onMouseLeave={() => setActiveService(null)}
              className="group py-7 sm:py-9 flex flex-col md:flex-row md:items-center justify-between gap-4 cursor-pointer transition-colors hover:bg-[var(--bg-alt)]/50 px-2 sm:px-4"
            >
              <div className="flex items-baseline gap-4">
                <span className="font-mono text-xs font-bold text-[var(--accent)]">0{idx + 1}</span>
                <h3 className="font-head font-extrabold text-2xl sm:text-4xl text-[var(--ink)] group-hover:translate-x-2 transition-transform">
                  {svc.title}
                </h3>
              </div>
              <p className="text-sm text-[var(--ink-soft)] max-w-md">{svc.description}</p>
            </div>
          ))}
        </AnimatedContent>

        {/* Cursor-following floating preview thumbnail (desktop fine-pointer) */}
        {activeService !== null && (
          <div
            className="pointer-events-none fixed z-40 hidden lg:block w-60 aspect-[16/10] rounded-2xl overflow-hidden shadow-2xl border border-white/25 transition-opacity duration-200"
            style={{
              left: cursorPos.x + 24,
              top: cursorPos.y - 70,
            }}
          >
            <img
              src={SERVICE_PREVIEWS[activeService % SERVICE_PREVIEWS.length]}
              alt="Service preview"
              className="w-full h-full object-cover"
            />
          </div>
        )}

        {/* Skills row */}
        <AnimatedContent distance={42} duration={0.75} stagger={0.08} className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {SKILL_GROUPS.map((g) => (
            <div key={g.label} className="p-5 rounded-2xl bg-[var(--card)] border border-[var(--line)]">
              <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--accent)] font-bold mb-3">
                {g.label}
              </div>
              <div className="flex flex-wrap gap-1.5">
                {g.skills.map((sk) => (
                  <span key={sk} className="px-2.5 py-1 rounded-full bg-[var(--bg-alt)] text-[11px] font-medium text-[var(--ink)]">
                    {sk}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </AnimatedContent>
      </section>

      <GuitarStringDivider noteFreq={146.83} noteLabel="D3" soundEnabled={soundEnabled} />

      {/* Interactive Three-Door 3D Project Section (App Dev / Web Dev / AI & Automation Lab) */}
      <ThreeDoorsSection theme={theme} />

      {/* // 04 â€” PROJECTS (Dynamic Glow + Tilted Browser-Window Mockup!) */}
      <section
        id="work"
        className="relative py-24 sm:py-32 px-5 sm:px-8 overflow-hidden transition-all duration-700"
        style={{ background: activeProj.glowGradient }}
      >
        <AnimatedContent distance={52} duration={0.85} blur={4} className="max-w-[1220px] mx-auto relative z-10">
          <MarqueeGhost word={activeProj.watermark} />
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <span className="sah-label mb-3">// 03 â€” PROJECTS ({PROJECTS.length} BUILDS)</span>
              <h2 className="sah-h2">
                Selected <span style={{ color: activeProj.accentHex }}>work.</span>
              </h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {(['All', 'Websites', 'E-Commerce', '3D & Audio', 'AI & Tools'] as ProjectCategory[]).map(
                (cat) => (
                  <button
                    key={cat}
                    onClick={() => {
                      setProjCat(cat);
                      const list = cat === 'All' ? PROJECTS : PROJECTS.filter((p) => p.category === cat);
                      if (list.length) setActiveProjId(list[0].id);
                    }}
                    className={`px-4 py-1.5 rounded-full text-xs font-bold border transition-all ${
                      projCat === cat
                        ? 'bg-[var(--ink)] text-[var(--bg)] border-[var(--ink)]'
                        : 'bg-[var(--card)]/80 border-[var(--line)] text-[var(--ink)]'
                    }`}
                  >
                    {cat}
                  </button>
                )
              )}
            </div>
          </div>

          <div className="grid lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 space-y-2 max-h-[540px] overflow-y-auto no-scrollbar pr-1">
              {filteredProjects.map((p) => {
                const active = p.id === activeProj.id;
                return (
                  <button
                    key={p.id}
                    onClick={() => setActiveProjId(p.id)}
                    onMouseEnter={() => setActiveProjId(p.id)}
                    className={`w-full text-left p-4 rounded-2xl border transition-all flex items-center justify-between gap-3 ${
                      active
                        ? 'bg-[var(--card)] border-[var(--accent)] shadow-lg'
                        : 'bg-[var(--card)]/55 border-[var(--line)] hover:bg-[var(--card)]'
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs font-bold" style={{ color: p.accentHex }}>
                          {p.index}
                        </span>
                        <span className="font-head font-bold text-base text-[var(--ink)] truncate">
                          {p.title}
                        </span>
                      </div>
                      <p className="text-xs text-[var(--ink-soft)] mt-1 line-clamp-1">{p.tagline}</p>
                    </div>
                    <ArrowRight className="w-4 h-4 shrink-0 text-[var(--ink-soft)]" />
                  </button>
                );
              })}
            </div>

            {/* Tilted Browser-Window Mockup reacting to hover */}
            <div className="lg:col-span-7 sticky top-24">
              <div
                onClick={() => setCaseStudy(activeProj)}
                className="group cursor-pointer rounded-[26px] overflow-hidden bg-[#101018] text-white border border-white/15 shadow-2xl transition-transform duration-500 [transform:perspective(1200px)_rotateX(3deg)_rotateY(-4deg)] hover:[transform:perspective(1200px)_rotateX(0deg)_rotateY(0deg)]"
              >
                <div className="flex items-center justify-between px-4 py-3 bg-white/[0.05] border-b border-white/10">
                  <div className="flex gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-400" />
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-300" />
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                  </div>
                  <span className="font-mono text-[10px] text-white/60 uppercase">
                    {activeProj.status} Â· Link coming soon
                  </span>
                </div>
                <div className="aspect-[16/9] overflow-hidden bg-black">
                  <img
                    src={activeProj.image}
                    alt={activeProj.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <div className="p-6 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <h3 className="font-head font-extrabold text-3xl">{activeProj.title}</h3>
                    {(activeProj.repoUrl || activeProj.liveUrl) && (
                      <a
                        href={activeProj.repoUrl || activeProj.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white text-[#0e0e18] hover:bg-[#ea580c] hover:text-white font-bold text-xs transition-colors shadow-lg"
                      >
                        {activeProj.linkLabel || 'Visit Live Site'}
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                  <p className="text-sm text-white/80 leading-relaxed">{activeProj.summary}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {activeProj.stack.map((t) => (
                      <span key={t} className="px-3 py-1 rounded-full bg-white/10 text-xs">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </AnimatedContent>
      </section>

      <GuitarStringDivider noteFreq={196.0} noteLabel="G3" soundEnabled={soundEnabled} />

      {/* Unified Workflow Automation & Owner Dashboard (MagicBento) */}
      <AutomationShowcase theme={theme} />

      {/* Interactive 3D Models Showcase (React Bits ModelViewer) */}
      <ModelShowcaseSection theme={theme} />

      {/* // 05 â€” ROLLING GALLERY (Installed @react-bits CircularCarousel!) */}
      <section id="gallery" className="relative py-20 sm:py-28 overflow-hidden">
        <AnimatedContent distance={44} duration={0.8} stagger={0.08} className="max-w-[1220px] mx-auto px-5 sm:px-8 mb-6">
          <span className="sah-label mb-3">// 04 â€” GALLERY</span>
          <h2 className="sah-h2">
            Rolling <span className="text-[var(--accent)]">archive.</span>
          </h2>
          <p className="mt-2 font-mono text-xs text-[var(--ink-soft)]">
            â†³ drag to spin Â· click any shot to enlarge in lightbox
          </p>
        </AnimatedContent>

        <InViewGate heightClass="h-[460px] sm:h-[520px]">
          <Suspense fallback={null}>
            <CircularCarousel
              items={carouselItems}
              preset="cylinder"
              captions
              draggable
              fadeColor={fadeBg}
              autoplay="drift"
              cardWidth={280}
              aspectRatio={1.35}
              cornerRadius={18}
              onItemClick={(item) => {
                const found = GALLERY_ITEMS.find((g) => g.image === item.src);
                if (found) setLightbox(found);
              }}
            />
          </Suspense>
        </InViewGate>
      </section>

      <GuitarStringDivider noteFreq={246.94} noteLabel="B3" soundEnabled={soundEnabled} />

      {/* // 06 â€” RECOGNITION */}
      <section id="recognition" className="py-20 sm:py-28 px-5 sm:px-8 max-w-[1220px] mx-auto">
        <AnimatedContent distance={44} duration={0.8} blur={5} stagger={0.08}>
          <span className="sah-label mb-3">// 05 â€” RECOGNITION</span>
          <h2 className="sah-h2 mb-12">
            Honors &amp; <span className="text-[var(--accent)]">certificates.</span>
          </h2>
        </AnimatedContent>

        <motion.div
          {...fadeUp}
          className="mb-8 rounded-[28px] overflow-hidden bg-[var(--card)] border-2 border-[var(--accent)] shadow-xl grid lg:grid-cols-12"
        >
          <button
            onClick={() =>
              setLightbox({
                id: mainCert.id,
                title: mainCert.title,
                category: 'Certificates',
                image: mainCert.image,
                caption: mainCert.description,
              })
            }
            className="lg:col-span-6 relative bg-white overflow-hidden group text-left"
          >
            <img src={mainCert.image} alt={mainCert.title} loading="lazy" className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500" />
            <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--accent)] text-white font-mono text-[10px] font-bold uppercase shadow">
              <Star className="w-3 h-3 fill-current" /> Main Spotlight
            </span>
          </button>
          <div className="lg:col-span-6 p-8 flex flex-col justify-center space-y-4">
            <span className="font-mono text-xs font-bold text-[var(--accent)]">{mainCert.date}</span>
            <h3 className="font-head font-extrabold text-2xl sm:text-3xl text-[var(--ink)]">
              Godavari Foundation â€” Key Certificate of Excellence
            </h3>
            <p className="text-sm text-[var(--ink-soft)] leading-relaxed">{mainCert.description}</p>
            <div>
              <MagneticButton
                onClick={() =>
                  setLightbox({
                    id: mainCert.id,
                    title: mainCert.title,
                    category: 'Certificates',
                    image: mainCert.image,
                    caption: mainCert.description,
                  })
                }
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[var(--accent)] text-white font-bold text-xs uppercase"
              >
                <Expand className="w-3.5 h-3.5" /> View Full Certificate
              </MagneticButton>
            </div>
          </div>
        </motion.div>

        <AnimatedContent distance={48} duration={0.8} stagger={0.1} className="grid md:grid-cols-3 gap-5">
          {CREDENTIALS.slice(1).map((cred) => (
            <button
              key={cred.id}
              onClick={() =>
                setLightbox({
                  id: cred.id,
                  title: cred.title,
                  category: 'Certificates',
                  image: cred.image,
                  caption: cred.description,
                })
              }
              className="text-left rounded-[22px] overflow-hidden bg-[var(--card)] border border-[var(--line)] hover:border-[var(--accent)] transition-all"
            >
              <div className="aspect-[16/10] bg-zinc-900 overflow-hidden">
                <img src={cred.image} alt={cred.title} loading="lazy" className="w-full h-full object-cover" />
              </div>
              <div className="p-5">
                <div className="flex items-center gap-1.5 font-mono text-[10px] font-bold text-[var(--accent)] mb-1">
                  <Award className="w-3.5 h-3.5" /> {cred.date}
                </div>
                <h4 className="font-head font-bold text-base text-[var(--ink)]">{cred.title}</h4>
              </div>
            </button>
          ))}
        </AnimatedContent>
      </section>

      {/* System Profile Terminal, Timeline, Estimator & Social Narrative (from swarajpatil1.netlify.app) */}
      <SystemProfileTerminal />
      <HonorsTimeline />
      <ScopeEstimator />
      <SocialNarrative />

      {/* // 07 â€” CONTACT + HUGE "SWARAJ" WORDMARK FOOTER */}
      <footer id="contact" className="relative bg-[#1a0818] text-white pt-24 pb-6 px-5 sm:px-8 overflow-hidden">
        <div className="max-w-[1220px] mx-auto text-center">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-amber-300">
            // 06 â€” CONTACT
          </span>
          <h2 className="font-head font-extrabold text-[clamp(2.5rem,7vw,5rem)] leading-[0.98] mt-3 mb-8">
            Letâ€™s build <span className="text-[#fb923c]">yours.</span>
          </h2>

          <div className="grid sm:grid-cols-3 gap-4 max-w-3xl mx-auto mb-10">
            <a href={PROFILE.whatsappUrl} target="_blank" rel="noreferrer" className="p-5 rounded-2xl bg-white/[0.06] border border-white/10 hover:border-emerald-400 flex flex-col items-center gap-2 transition-colors">
              <MessageCircle className="w-6 h-6 text-emerald-400" />
              <span className="font-mono text-[10px] text-white/60 uppercase">WhatsApp</span>
              <span className="font-bold text-sm">{PROFILE.phoneDisplay}</span>
            </a>
            <a href={`mailto:${PROFILE.email}`} className="p-5 rounded-2xl bg-white/[0.06] border border-white/10 hover:border-[#fb923c] flex flex-col items-center gap-2 transition-colors">
              <Mail className="w-6 h-6 text-[#fb923c]" />
              <span className="font-mono text-[10px] text-white/60 uppercase">Email</span>
              <span className="font-bold text-sm break-all">{PROFILE.email}</span>
            </a>
            <a href={PROFILE.instagramUrl} target="_blank" rel="noreferrer" className="p-5 rounded-2xl bg-white/[0.06] border border-white/10 hover:border-pink-400 flex flex-col items-center gap-2 transition-colors">
              <Instagram className="w-6 h-6 text-pink-400" />
              <span className="font-mono text-[10px] text-white/60 uppercase">Instagram</span>
              <span className="font-bold text-sm">{PROFILE.instagramHandle}</span>
            </a>
          </div>

          {/* Direct Inquiry Form (cloned from swarajpatil1.netlify.app) */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              const msg = `Hi Swaraj! Name: ${inqName} | Contact: ${inqContact} | Area: ${inqArea} | Brief: ${inqNote}`;
              window.open(`https://wa.me/${PROFILE.phoneRaw}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer');
            }}
            className="max-w-2xl mx-auto mb-14 p-6 sm:p-8 rounded-[26px] bg-white/[0.05] border border-white/12 text-left space-y-4"
          >
            <div className="grid sm:grid-cols-2 gap-4">
              <input
                required
                value={inqName}
                onChange={(e) => setInqName(e.target.value)}
                placeholder="Your name *"
                className="w-full px-4 py-3 rounded-xl bg-black/30 border border-white/15 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-[#fb923c]"
              />
              <input
                required
                value={inqContact}
                onChange={(e) => setInqContact(e.target.value)}
                placeholder="Email or phone *"
                className="w-full px-4 py-3 rounded-xl bg-black/30 border border-white/15 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-[#fb923c]"
              />
            </div>
            <div className="flex flex-wrap gap-2">
              {['Web Design & Engineering', 'AI & Technology', 'Creative Visuals & Media', 'Other Collaboration'].map((area) => (
                <button
                  type="button"
                  key={area}
                  onClick={() => setInqArea(area)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-colors ${
                    inqArea === area
                      ? 'bg-[#ea580c] border-[#ea580c] text-white'
                      : 'bg-white/[0.04] border-white/15 text-white/75 hover:border-white/40'
                  }`}
                >
                  {area}
                </button>
              ))}
            </div>
            <textarea
              required
              rows={3}
              value={inqNote}
              onChange={(e) => setInqNote(e.target.value)}
              placeholder="Tell me about what you'd like to build together..."
              className="w-full px-4 py-3 rounded-xl bg-black/30 border border-white/15 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-[#fb923c] resize-none"
            />
            <button
              type="submit"
              className="w-full py-3.5 rounded-full bg-[#ea580c] hover:bg-[#f97316] text-white font-bold text-sm transition-colors shadow-lg"
            >
              Send Direct Inquiry via WhatsApp â†’
            </button>
          </form>

          <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row justify-between text-xs text-white/55 mb-4">
            <span>Â© 2026 {PROFILE.fullName} Â· Nashik, India</span>
            <span>Code Ã— Guitar Â· Sahyadri Sessions</span>
          </div>

          {/* Huge SWARAJ wordmark in the footer */}
          <div className="font-head font-extrabold uppercase text-[21vw] leading-[0.82] tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-[#ea580c] via-[#fb7185]/70 to-[#1a0818] select-none">
            SWARAJ
          </div>
        </div>
      </footer>

      {/* Case Study Modal */}
      {caseStudy && (
        <div className="fixed inset-0 z-[95] bg-black/80 backdrop-blur-lg flex items-center justify-center p-4" onClick={() => setCaseStudy(null)}>
          <div className="relative max-w-3xl w-full max-h-[90vh] overflow-y-auto rounded-[28px] bg-[#160b20] text-white border border-white/15" onClick={(e) => e.stopPropagation()}>
            <button onClick={() => setCaseStudy(null)} aria-label="Close modal" className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-black/70 hover:bg-[#ea580c] flex items-center justify-center">
              <X className="w-5 h-5" />
            </button>
            <img src={caseStudy.image} alt={caseStudy.title} className="w-full aspect-[16/9] object-cover" />
            <div className="p-6 sm:p-8 space-y-5">
              <div>
                <p className="font-mono text-xs text-amber-300 uppercase">
                  {caseStudy.index} Â· {caseStudy.category} Â· {caseStudy.liveNote}
                </p>
                <h3 className="font-head font-extrabold text-3xl mt-1">{caseStudy.title}</h3>
                <p className="text-sm text-white/80 mt-2">{caseStudy.summary}</p>
              </div>
              <div className="flex flex-wrap gap-2">
                {caseStudy.liveUrl && (
                  <a
                    href={caseStudy.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#ea580c] hover:bg-[#f97316] text-white font-bold text-xs transition-colors"
                  >
                    Visit Live Site <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
                {caseStudy.repoUrl && (
                  <a
                    href={caseStudy.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-white/15 hover:bg-white/25 text-white font-bold text-xs transition-colors"
                  >
                    View GitHub Repo <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
              <div className="flex flex-wrap gap-1.5">
                {caseStudy.stack.map((t) => (
                  <span key={t} className="px-3 py-1 rounded-full bg-white/10 text-xs inline-flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3 text-emerald-400" /> {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Lightbox Modal */}
      {lightbox && (
        <div className="fixed inset-0 z-[95] bg-black/85 backdrop-blur-lg flex items-center justify-center p-4" onClick={() => setLightbox(null)}>
          <div className="relative max-w-4xl w-full rounded-[24px] overflow-hidden bg-[#0e0e18] border border-white/15" onClick={(e) => e.stopPropagation()}>
            <button onClick={() => setLightbox(null)} aria-label="Close lightbox" className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-black/70 hover:bg-[#ea580c] text-white flex items-center justify-center">
              <X className="w-5 h-5" />
            </button>
            <div className="bg-black flex items-center justify-center max-h-[75vh]">
              <img src={lightbox.image} alt={lightbox.title} className="max-h-[75vh] w-full object-contain" />
            </div>
            <div className="p-5 text-white border-t border-white/10">
              <h4 className="font-head font-bold text-lg">{lightbox.title}</h4>
              <p className="text-sm text-white/70 mt-1">{lightbox.caption}</p>
            </div>
          </div>
        </div>
      )}
      <ResumeModal isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />
    </>
  );
};
