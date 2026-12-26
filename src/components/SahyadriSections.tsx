import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Expand,
  Globe,
  Guitar,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  Palette,
  RotateCcw,
  Smartphone,
  Sparkles,
  Star,
  Workflow,
  BarChart3,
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
} from '../data/portfolio';
import { HangingIdCard } from './HangingIdCard';
import { SpotlightCard } from './SpotlightCard';
import { MagneticButton } from './MagneticButton';
import { GuitarStringDivider } from './GuitarStringDivider';

const SERVICE_ICONS = {
  globe: Globe,
  workflow: Workflow,
  chart: BarChart3,
  sparkles: Sparkles,
};

function CountUp({ target, suffix = '' }: { target: number; suffix?: string }) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    const start = performance.now();
    const dur = 950;
    let raf = 0;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / dur);
      const eased = 1 - Math.pow(1 - t, 3);
      setVal(Math.round(target * eased));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target]);
  return (
    <span>
      {val}
      {suffix}
    </span>
  );
}

const fadeUp = {
  initial: { opacity: 0, y: 26 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.16 },
  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
};

export const SahyadriSections: React.FC<{ soundEnabled: boolean }> = ({ soundEnabled }) => {
  const [projCat, setProjCat] = useState<ProjectCategory>('All');
  const [flippedIds, setFlippedIds] = useState<Record<string, boolean>>({});
  const [caseStudy, setCaseStudy] = useState<ProjectItem | null>(null);
  const [galFilter, setGalFilter] = useState<'All' | 'Portraits' | 'Certificates' | 'Builds'>('All');
  const [lightbox, setLightbox] = useState<GalleryItem | null>(null);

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
  const filteredGallery =
    galFilter === 'All' ? GALLERY_ITEMS : GALLERY_ITEMS.filter((g) => g.category === galFilter);
  const mainCert = CREDENTIALS[0];

  return (
    <>
      {/* ABOUT */}
      <section id="about" className="py-20 sm:py-28 px-5 sm:px-8 max-w-[1180px] mx-auto">
        <div className="grid lg:grid-cols-[0.88fr_1.12fr] gap-12 lg:gap-16 items-center">
          <HangingIdCard />

          <motion.div {...fadeUp} className="space-y-6">
            <span className="sah-label">About Me</span>
            <h2 className="sah-h2">
              Building bold sites from the{' '}
              <span className="text-[var(--accent)]">hills</span> of Nashik.
            </h2>
            <p className="text-base text-[var(--ink-soft)] leading-[1.72] max-w-xl">
              I’m <strong className="text-[var(--ink)] font-bold">{PROFILE.fullName}</strong>, a
              16-year-old Grade 10 student, self-taught web developer, UI/UX designer, and AI agent
              developer in Nashik, Maharashtra, India. I’m a{' '}
              <strong className="text-[var(--ink)]">Trinity Certified acoustic guitarist</strong>{' '}
              and scored <strong className="text-[var(--ink)]">Grade B</strong> in the
              Intermediate Drawing Exam.
            </p>
            <p className="text-sm sm:text-base text-[var(--ink-soft)] leading-[1.7] max-w-xl">
              I build mainly from a phone, with occasional laptop access — proving that great taste,
              strong fundamentals, and AI-assisted speed matter far more than expensive gear.
              Currently <strong className="text-[var(--accent)]">available for freelance work</strong>.
            </p>

            {/* Count-up stats */}
            <div className="grid grid-cols-3 gap-3 pt-1 max-w-md">
              {[
                { n: 10, s: '+', label: 'Creations' },
                { n: 16, s: '', label: 'Years Old' },
                { n: 4, s: '', label: 'Honors' },
              ].map((st) => (
                <div
                  key={st.label}
                  className="p-3.5 rounded-2xl bg-[var(--card)] border border-[var(--line)] text-center"
                >
                  <div className="font-head font-extrabold text-3xl text-[var(--accent)]">
                    <CountUp target={st.n} suffix={st.s} />
                  </div>
                  <div className="font-mono text-[10px] uppercase tracking-wider text-[var(--ink-soft)] mt-0.5">
                    {st.label}
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-2.5 pt-1">
              {[
                { icon: MapPin, label: 'Nashik, Maharashtra' },
                { icon: Guitar, label: 'Trinity Acoustic Guitarist' },
                { icon: Palette, label: 'Grade B Drawing' },
                { icon: Smartphone, label: 'Phone-First Builder' },
              ].map((chip) => {
                const Icon = chip.icon;
                return (
                  <span
                    key={chip.label}
                    className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-[var(--card)] border border-[var(--line)] text-xs font-semibold text-[var(--ink)]"
                  >
                    <Icon className="w-3.5 h-3.5 text-[var(--accent)]" />
                    {chip.label}
                  </span>
                );
              })}
            </div>
          </motion.div>
        </div>
      </section>

      <GuitarStringDivider noteFreq={82.41} noteLabel="E2" soundEnabled={soundEnabled} />

      {/* SERVICES */}
      <section id="services" className="py-20 sm:py-28 px-5 sm:px-8 max-w-[1180px] mx-auto">
        <motion.div {...fadeUp} className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <span className="sah-label mb-3">Services</span>
            <h2 className="sah-h2">
              Work that makes clients <span className="text-[var(--accent)]">stand out.</span>
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[var(--ink-soft)] max-w-md">
            Fast sites, automated workflows, real-time dashboards, and memorable UI/UX that turn
            visitors into confident customers.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
          {SERVICES.map((svc, idx) => {
            const Icon = SERVICE_ICONS[svc.icon];
            return (
              <motion.div
                key={svc.id}
                {...fadeUp}
                transition={{ duration: 0.55, delay: idx * 0.06 }}
              >
                <SpotlightCard className="h-full rounded-[24px] bg-[var(--card)] border border-[var(--line)] p-6 flex flex-col justify-between shadow-sm hover:border-[var(--accent)]">
                  <div>
                    <div className="w-11 h-11 rounded-2xl bg-[var(--accent-soft)] text-[var(--accent)] flex items-center justify-center mb-5">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="font-head font-bold text-lg text-[var(--ink)] leading-snug mb-2">
                      {svc.title}
                    </h3>
                    <p className="text-sm text-[var(--ink-soft)] leading-relaxed">
                      {svc.description}
                    </p>
                  </div>
                  <div className="mt-5 pt-3 border-t border-[var(--line)] flex flex-wrap gap-1.5">
                    {svc.highlights.map((h) => (
                      <span
                        key={h}
                        className="text-[11px] font-medium text-[var(--ink-soft)] bg-[var(--bg-alt)] px-2.5 py-1 rounded-full"
                      >
                        {h}
                      </span>
                    ))}
                  </div>
                </SpotlightCard>
              </motion.div>
            );
          })}
        </div>
      </section>

      <GuitarStringDivider noteFreq={110.0} noteLabel="A2" soundEnabled={soundEnabled} />

      {/* SKILLS */}
      <section id="skills" className="py-20 sm:py-28 px-5 sm:px-8 max-w-[1180px] mx-auto">
        <motion.div {...fadeUp} className="mb-12">
          <span className="sah-label mb-3">Skills &amp; Stack</span>
          <h2 className="sah-h2">
            Tools behind the <span className="text-[var(--accent)]">craft.</span>
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {SKILL_GROUPS.map((group, idx) => (
            <motion.div
              key={group.label}
              {...fadeUp}
              transition={{ duration: 0.55, delay: idx * 0.06 }}
              className="p-6 rounded-[24px] bg-[var(--card)] border border-[var(--line)]"
            >
              <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--accent)] font-bold mb-4">
                0{idx + 1} · {group.label}
              </h3>
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1.5 rounded-full text-xs font-semibold bg-[var(--bg-alt)] text-[var(--ink)] border border-[var(--line)] hover:border-[var(--accent)] transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <GuitarStringDivider noteFreq={146.83} noteLabel="D3" soundEnabled={soundEnabled} />

      {/* PROJECTS */}
      <section
        id="projects"
        className="py-20 sm:py-28 px-5 sm:px-8"
        style={{ backgroundColor: 'var(--bg-alt)' }}
      >
        <div className="max-w-[1180px] mx-auto">
          <motion.div
            {...fadeUp}
            className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12"
          >
            <div>
              <span className="sah-label mb-3">Projects (10 Builds)</span>
              <h2 className="sah-h2">
                Selected <span className="text-[var(--accent)]">work.</span>
              </h2>
              <p className="mt-2 font-mono text-xs text-[var(--ink-soft)]">
                ↳ tap any card to flip for details · live links coming soon
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {(['All', 'Websites', 'E-Commerce', '3D & Audio', 'AI & Tools'] as ProjectCategory[]).map(
                (cat) => (
                  <button
                    key={cat}
                    onClick={() => setProjCat(cat)}
                    className={`px-4 py-2 rounded-full text-xs font-bold border transition-all active:scale-95 ${
                      projCat === cat
                        ? 'bg-[var(--accent)] border-[var(--accent)] text-white shadow-md'
                        : 'bg-[var(--card)] border-[var(--line)] text-[var(--ink)] hover:border-[var(--accent)]'
                    }`}
                  >
                    {cat}
                  </button>
                )
              )}
            </div>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project) => {
              const flipped = !!flippedIds[project.id];
              return (
                <div key={project.id} className="perspective-1200 h-[400px]">
                  <div
                    onClick={() =>
                      setFlippedIds((prev) => ({ ...prev, [project.id]: !prev[project.id] }))
                    }
                    className={`relative w-full h-full preserve-3d transition-transform duration-700 cursor-pointer ${
                      flipped ? 'rotate-y-180' : ''
                    }`}
                  >
                    {/* FRONT */}
                    <div
                      className={`absolute inset-0 backface-hidden rounded-[24px] overflow-hidden bg-[var(--card)] border border-[var(--line)] shadow-sm flex flex-col ${
                        flipped ? 'pointer-events-none' : 'pointer-events-auto'
                      }`}
                    >
                      <div className="relative aspect-[16/10] w-full overflow-hidden bg-zinc-900">
                        <img
                          src={project.image}
                          alt={project.title}
                          loading="lazy"
                          className="w-full h-full object-cover"
                        />
                        <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-black/70 text-white font-mono text-[10px] uppercase tracking-wider">
                          {project.index} · {project.category}
                        </span>
                      </div>
                      <div className="p-5 flex-1 flex flex-col justify-between">
                        <div>
                          <h3 className="font-head font-extrabold text-xl text-[var(--ink)] leading-tight">
                            {project.title}
                          </h3>
                          <p className="text-xs text-[var(--ink-soft)] mt-1.5 line-clamp-2">
                            {project.tagline}
                          </p>
                        </div>
                        <div className="flex items-center justify-between pt-3 border-t border-[var(--line)] text-[11px] font-mono">
                          <span className="text-[var(--accent)] font-bold">Link coming soon</span>
                          <span className="text-[var(--ink-soft)]">Tap to flip ↻</span>
                        </div>
                      </div>
                    </div>

                    {/* BACK */}
                    <div
                      className={`absolute inset-0 backface-hidden rotate-y-180 rounded-[24px] overflow-hidden bg-[#180c24] text-white border border-white/15 p-6 flex flex-col justify-between shadow-xl ${
                        flipped ? 'pointer-events-auto' : 'pointer-events-none'
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between font-mono text-[10px] text-white/60 mb-3">
                          <span className="text-amber-300 font-bold">
                            {project.status} · Link coming soon
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <RotateCcw className="w-3 h-3" /> Back
                          </span>
                        </div>
                        <h3 className="font-head font-extrabold text-2xl text-white leading-tight mb-2">
                          {project.title}
                        </h3>
                        <p className="text-xs text-white/80 leading-relaxed mb-4">
                          {project.summary}
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          {project.stack.map((t) => (
                            <span
                              key={t}
                              className="px-2.5 py-1 rounded-full bg-white/10 text-[10px] font-semibold text-white/90"
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setCaseStudy(project);
                        }}
                        className="w-full py-2.5 rounded-full bg-[#ea580c] hover:bg-[#f97316] text-white font-bold text-xs uppercase tracking-wider inline-flex items-center justify-center gap-1.5 transition-colors"
                      >
                        Full Details <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <GuitarStringDivider noteFreq={196.0} noteLabel="G3" soundEnabled={soundEnabled} />

      {/* RECOGNITION */}
      <section id="recognition" className="py-20 sm:py-28 px-5 sm:px-8 max-w-[1180px] mx-auto">
        <motion.div {...fadeUp} className="mb-12">
          <span className="sah-label mb-3">Recognition</span>
          <h2 className="sah-h2">
            Key <span className="text-[var(--accent)]">honors.</span>
          </h2>
        </motion.div>

        {/* Large Animated Spotlight: Godavari Foundation */}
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
            <img
              src={mainCert.image}
              alt={mainCert.title}
              loading="lazy"
              className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
            />
            <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--accent)] text-white font-mono text-[10px] font-bold uppercase tracking-wider shadow">
              <Star className="w-3 h-3 fill-current" /> Main Certificate
            </span>
          </button>
          <div className="lg:col-span-6 p-7 sm:p-10 flex flex-col justify-center space-y-4">
            <span className="font-mono text-xs font-bold text-[var(--accent)] uppercase tracking-wider">
              {mainCert.date}
            </span>
            <h3 className="font-head font-extrabold text-2xl sm:text-3xl text-[var(--ink)] leading-tight">
              Godavari Foundation — Key Certificate of Excellence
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
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[var(--accent)] text-white font-bold text-xs uppercase tracking-wider"
              >
                <Expand className="w-3.5 h-3.5" /> Inspect Certificate
              </MagneticButton>
            </div>
          </div>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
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
              className="text-left rounded-[22px] overflow-hidden bg-[var(--card)] border border-[var(--line)] hover:border-[var(--accent)] hover:-translate-y-1 transition-all flex flex-col"
            >
              <div className="aspect-[16/10] overflow-hidden bg-zinc-900">
                <img
                  src={cred.image}
                  alt={cred.title}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-5 flex-1">
                <div className="flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase text-[var(--accent)] mb-1">
                  <Award className="w-3.5 h-3.5" /> {cred.date}
                </div>
                <h4 className="font-head font-bold text-base text-[var(--ink)]">{cred.title}</h4>
              </div>
            </button>
          ))}
        </div>
      </section>

      <GuitarStringDivider noteFreq={246.94} noteLabel="B3" soundEnabled={soundEnabled} />

      {/* GALLERY */}
      <section id="gallery" className="py-20 sm:py-28 px-5 sm:px-8 max-w-[1180px] mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <span className="sah-label mb-3">Gallery</span>
            <h2 className="sah-h2">
              Photos &amp; <span className="text-[var(--accent)]">archive.</span>
            </h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {(['All', 'Portraits', 'Certificates', 'Builds'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setGalFilter(tab)}
                className={`px-4 py-2 rounded-full text-xs font-bold border transition-all ${
                  galFilter === tab
                    ? 'bg-[var(--accent)] border-[var(--accent)] text-white'
                    : 'bg-[var(--card)] border-[var(--line)] text-[var(--ink)]'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredGallery.map((item) => (
            <button
              key={item.id}
              onClick={() => setLightbox(item)}
              className="group text-left rounded-[20px] overflow-hidden bg-[var(--card)] border border-[var(--line)] hover:border-[var(--accent)] hover:-translate-y-1 transition-all"
            >
              <div className="aspect-[4/3] overflow-hidden bg-zinc-900 relative">
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-4">
                <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--accent)] font-bold">
                  {item.category}
                </span>
                <h4 className="font-head font-bold text-sm text-[var(--ink)] mt-0.5">{item.title}</h4>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <footer
        id="contact"
        className="relative bg-[#070a1c] text-white pt-24 pb-10 px-5 sm:px-8 overflow-hidden"
      >
        <div className="max-w-[1180px] mx-auto text-center">
          <span className="inline-flex px-4 py-1.5 rounded-full bg-white/10 font-mono text-[11px] uppercase tracking-[0.18em] text-amber-300 mb-5">
            Sahyadri Sessions · Contact
          </span>
          <h2 className="font-head font-extrabold text-[clamp(2.6rem,7vw,5.4rem)] leading-[0.98] tracking-tight mb-5">
            Let’s build <span className="text-[#2dd4bf]">yours.</span>
          </h2>
          <p className="text-base text-white/75 max-w-xl mx-auto mb-10">
            Available for freelance websites, business dashboards, and automated WhatsApp workflows.
            Reach out directly — I reply quickly.
          </p>

          <div className="grid sm:grid-cols-3 gap-4 max-w-3xl mx-auto mb-16">
            <a
              href={PROFILE.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="p-5 rounded-2xl bg-white/[0.06] border border-white/10 hover:border-emerald-400 transition-colors flex flex-col items-center gap-2"
            >
              <MessageCircle className="w-6 h-6 text-emerald-400" />
              <span className="font-mono text-[10px] uppercase tracking-wider text-white/60">WhatsApp</span>
              <span className="font-bold text-sm">{PROFILE.phoneDisplay}</span>
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              className="p-5 rounded-2xl bg-white/[0.06] border border-white/10 hover:border-[#fb923c] transition-colors flex flex-col items-center gap-2"
            >
              <Mail className="w-6 h-6 text-[#fb923c]" />
              <span className="font-mono text-[10px] uppercase tracking-wider text-white/60">Email</span>
              <span className="font-bold text-sm break-all">{PROFILE.email}</span>
            </a>
            <a
              href={PROFILE.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="p-5 rounded-2xl bg-white/[0.06] border border-white/10 hover:border-pink-400 transition-colors flex flex-col items-center gap-2"
            >
              <Instagram className="w-6 h-6 text-pink-400" />
              <span className="font-mono text-[10px] uppercase tracking-wider text-white/60">Instagram</span>
              <span className="font-bold text-sm">{PROFILE.instagramHandle}</span>
            </a>
          </div>

          <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/50">
            <span>© 2026 {PROFILE.fullName} · Nashik, Maharashtra, India</span>
            <span>Sahyadri Sessions — Code &amp; Guitar</span>
          </div>
        </div>
      </footer>

      {/* Case Study Modal */}
      {caseStudy && (
        <div
          className="fixed inset-0 z-[95] bg-black/80 backdrop-blur-lg flex items-center justify-center p-4"
          onClick={() => setCaseStudy(null)}
        >
          <div
            className="relative max-w-3xl w-full max-h-[90vh] overflow-y-auto rounded-[28px] bg-[#130c20] text-white border border-white/15 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setCaseStudy(null)}
              aria-label="Close modal"
              className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-black/70 hover:bg-[#ea580c] text-white flex items-center justify-center"
            >
              <X className="w-5 h-5" />
            </button>
            <img src={caseStudy.image} alt={caseStudy.title} className="w-full aspect-[16/9] object-cover" />
            <div className="p-6 sm:p-8 space-y-5">
              <div>
                <p className="font-mono text-xs text-amber-300 uppercase tracking-wider">
                  {caseStudy.index} · {caseStudy.category} · Link coming soon
                </p>
                <h3 className="font-head font-extrabold text-3xl sm:text-4xl mt-1">{caseStudy.title}</h3>
                <p className="text-sm text-white/80 mt-2 leading-relaxed">{caseStudy.summary}</p>
              </div>
              <div className="grid sm:grid-cols-2 gap-3">
                {caseStudy.intervention.map((step, i) => (
                  <div key={step} className="p-3.5 rounded-xl bg-white/[0.05] border border-white/10 text-xs flex gap-2.5">
                    <span className="font-mono font-bold text-[#2dd4bf]">0{i + 1}</span>
                    <span>{step}</span>
                  </div>
                ))}
              </div>
              <div className="flex flex-wrap gap-1.5 pt-2">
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
        <div
          className="fixed inset-0 z-[95] bg-black/85 backdrop-blur-lg flex items-center justify-center p-4"
          onClick={() => setLightbox(null)}
        >
          <div
            className="relative max-w-4xl w-full rounded-[24px] overflow-hidden bg-[#0e0e18] border border-white/15 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setLightbox(null)}
              aria-label="Close lightbox"
              className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-black/70 hover:bg-[#ea580c] text-white flex items-center justify-center"
            >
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
    </>
  );
};
