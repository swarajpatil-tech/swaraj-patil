/* eslint-disable react/no-unknown-property */
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ExternalLink, X, Cpu, Globe, Smartphone } from 'lucide-react';
import * as THREE from 'three';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { PROJECTS, type ProjectItem } from '@/data/portfolio';
import AnimatedContent from '@/components/AnimatedContent';

export type DoorId = 'apps' | 'web' | 'ai';

interface DoorConfig {
  id: DoorId;
  number: string;
  title: string;
  subtitle: string;
  accent: string;
  glow: string;
  darkAccent: string;
  xPos: number;
  icon: typeof Smartphone;
  projectIds: string[];
}

const DOORS: DoorConfig[] = [
  {
    id: 'apps',
    number: '01',
    title: 'App Development',
    subtitle: 'Interactive web apps, 3D games & browser tools',
    accent: '#10b981', // Green
    glow: 'rgba(16, 185, 129, 0.35)',
    darkAccent: '#064e3b',
    xPos: -2.45,
    icon: Smartphone,
    projectIds: ['swaraj-pro-tennis', 'swaraj-pro-web-suite'],
  },
  {
    id: 'web',
    number: '02',
    title: 'Web Development',
    subtitle: 'Client websites, storefronts & Nashik demos',
    accent: '#ea580c', // Orange
    glow: 'rgba(234, 88, 12, 0.35)',
    darkAccent: '#7c2d12',
    xPos: 0,
    icon: Globe,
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
    id: 'ai',
    number: '03',
    title: 'AI & Automation Lab',
    subtitle: 'AI workspaces, local vision & 3D AI studios',
    accent: '#3b82f6', // Blue
    glow: 'rgba(59, 130, 246, 0.38)',
    darkAccent: '#1e3a8a',
    xPos: 2.45,
    icon: Cpu,
    projectIds: ['jarvis-ai-workspace', 'physica360', 'pureframe-studio'],
  },
];

function getProjectsForDoor(door: DoorConfig): ProjectItem[] {
  return door.projectIds
    .map((id) => PROJECTS.find((p) => p.id === id))
    .filter((p): p is ProjectItem => Boolean(p));
}

function canUseWebGL(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl2') || canvas.getContext('webgl'))
    );
  } catch {
    return false;
  }
}

/* 3D Door Mesh inside Three.js Canvas */
function DoorMesh({
  door,
  hovered,
  isOpening,
  onHover,
  onOpen,
  reducedMotion,
}: {
  door: DoorConfig;
  hovered: boolean;
  isOpening: boolean;
  onHover: (id: DoorId | null) => void;
  onOpen: (id: DoorId) => void;
  reducedMotion: boolean;
}) {
  const hingeRef = useRef<THREE.Group | null>(null);
  const lightMatRef = useRef<THREE.MeshStandardMaterial | null>(null);
  const targetAngle = isOpening ? -1.85 : hovered ? -0.24 : 0;

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    if (hingeRef.current) {
      if (reducedMotion) {
        hingeRef.current.rotation.y = targetAngle;
      } else {
        hingeRef.current.rotation.y = THREE.MathUtils.lerp(
          hingeRef.current.rotation.y,
          targetAngle,
          1 - Math.exp(-dt * (isOpening ? 4.8 : 7.5))
        );
      }
    }
    if (lightMatRef.current) {
      const targetIntensity = isOpening ? 2.8 : hovered ? 1.5 : 0.7;
      lightMatRef.current.emissiveIntensity = THREE.MathUtils.lerp(
        lightMatRef.current.emissiveIntensity,
        targetIntensity,
        1 - Math.exp(-dt * 6)
      );
    }
  });

  const frameMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#1b1922',
        metalness: 0.72,
        roughness: 0.32,
      }),
    []
  );

  return (
    <group position={[door.xPos, 0, 0]}>
      {/* Outer door frame */}
      <mesh position={[-0.9, 0, 0]} material={frameMat}>
        <boxGeometry args={[0.16, 3.3, 0.34]} />
      </mesh>
      <mesh position={[0.9, 0, 0]} material={frameMat}>
        <boxGeometry args={[0.16, 3.3, 0.34]} />
      </mesh>
      <mesh position={[0, 1.62, 0]} material={frameMat}>
        <boxGeometry args={[1.96, 0.16, 0.36]} />
      </mesh>
      <mesh position={[0, -1.62, 0]} material={frameMat}>
        <boxGeometry args={[2.02, 0.12, 0.42]} />
      </mesh>

      {/* Glowing portal backdrop behind the door */}
      <mesh position={[0, 0, -0.14]}>
        <planeGeometry args={[1.66, 3.12]} />
        <meshStandardMaterial
          ref={lightMatRef}
          color={door.darkAccent}
          emissive={door.accent}
          emissiveIntensity={0.7}
          roughness={0.25}
          metalness={0.2}
        />
      </mesh>

      {/* Accent header strip */}
      <mesh position={[0, 1.46, 0.16]}>
        <boxGeometry args={[1.55, 0.06, 0.06]} />
        <meshStandardMaterial
          color={door.accent}
          emissive={door.accent}
          emissiveIntensity={hovered || isOpening ? 2.2 : 1.1}
        />
      </mesh>

      {/* Swinging door slab pivoted on left hinge */}
      <group ref={hingeRef} position={[-0.82, 0, 0.08]}>
        <mesh
          position={[0.82, 0, 0]}
          onClick={(e) => {
            e.stopPropagation();
            onOpen(door.id);
          }}
          onPointerOver={(e) => {
            e.stopPropagation();
            document.body.style.cursor = 'pointer';
            onHover(door.id);
          }}
          onPointerOut={() => {
            document.body.style.cursor = '';
            onHover(null);
          }}
        >
          <boxGeometry args={[1.62, 3.06, 0.12]} />
          <meshStandardMaterial
            color={door.darkAccent}
            metalness={0.48}
            roughness={0.34}
            emissive={door.accent}
            emissiveIntensity={hovered ? 0.25 : 0.08}
          />
        </mesh>

        {/* Recessed decorative panel */}
        <mesh position={[0.82, 0.42, 0.075]}>
          <boxGeometry args={[1.22, 1.18, 0.03]} />
          <meshStandardMaterial color="#121118" metalness={0.55} roughness={0.45} />
        </mesh>
        <mesh position={[0.82, -0.68, 0.075]}>
          <boxGeometry args={[1.22, 0.78, 0.03]} />
          <meshStandardMaterial color="#121118" metalness={0.55} roughness={0.45} />
        </mesh>

        {/* Vertical neon accent line */}
        <mesh position={[0.82, 0.42, 0.095]}>
          <boxGeometry args={[0.05, 0.72, 0.02]} />
          <meshStandardMaterial
            color={door.accent}
            emissive={door.accent}
            emissiveIntensity={hovered || isOpening ? 2.4 : 1.3}
          />
        </mesh>

        {/* Metallic handle */}
        <mesh position={[1.44, -0.05, 0.11]}>
          <cylinderGeometry args={[0.045, 0.045, 0.42, 18]} />
          <meshStandardMaterial color="#f5f5f5" metalness={0.95} roughness={0.18} />
        </mesh>
      </group>
    </group>
  );
}

/* Camera rig that fits all 3 doors even on portrait phones and flies through the opened door */
function DoorsCameraRig({
  activeDoor,
  hoveredDoor,
  reducedMotion,
}: {
  activeDoor: DoorId | null;
  hoveredDoor: DoorId | null;
  reducedMotion: boolean;
}) {
  const { camera, size } = useThree();
  const goalPos = useMemo(() => new THREE.Vector3(0, 0.12, 8.6), []);
  const goalLook = useMemo(() => new THREE.Vector3(0, 0, 0), []);
  const curLook = useMemo(() => new THREE.Vector3(0, 0, 0), []);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    const aspect = size.width / Math.max(size.height, 1);
    // Keep all three doors (-3.4 to +3.4 wide) cleanly visible on portrait phones
    const fovRad = ((camera as THREE.PerspectiveCamera).fov * Math.PI) / 180;
    const baseZ = Math.max(7.6, (4.05 / (Math.tan(fovRad / 2) * Math.max(aspect, 0.45))) * 0.96);

    if (activeDoor) {
      const target = DOORS.find((d) => d.id === activeDoor);
      const tx = target ? target.xPos : 0;
      goalPos.set(tx, 0.02, -0.4);
      goalLook.set(tx, 0, -4.5);
    } else if (hoveredDoor) {
      const target = DOORS.find((d) => d.id === hoveredDoor);
      const tx = target ? target.xPos * 0.18 : 0;
      goalPos.set(tx, 0.15, baseZ - 0.35);
      goalLook.set(target ? target.xPos * 0.12 : 0, 0, 0);
    } else {
      goalPos.set(0, 0.15, baseZ);
      goalLook.set(0, 0, 0);
    }

    if (reducedMotion) {
      camera.position.copy(goalPos);
      curLook.copy(goalLook);
    } else {
      const ease = 1 - Math.exp(-dt * (activeDoor ? 4.2 : 5.5));
      camera.position.lerp(goalPos, ease);
      curLook.lerp(goalLook, ease);
    }
    camera.lookAt(curLook);
  });

  return null;
}

/* 3D-Tilt Project Card */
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
    setTilt({ rx: -ny * 8, ry: nx * 10 });
  };

  const reset = () => setTilt({ rx: 0, ry: 0 });

  const targetUrl = project.liveUrl || project.repoUrl;

  return (
    <motion.article
      ref={cardRef}
      initial={{ opacity: 0, y: 28, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.45, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      style={{
        transform: `perspective(950px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        transition: 'transform 0.16s ease-out',
      }}
      className="group rounded-[22px] overflow-hidden bg-[var(--card)] border border-[var(--line)] hover:border-white/25 shadow-xl flex flex-col"
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-zinc-950">
        <img
          src={project.image}
          alt={`${project.title} screenshot`}
          width={640}
          height={400}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <span
          className="absolute top-3 left-3 px-2.5 py-1 rounded-full font-mono text-[10px] font-bold uppercase tracking-wider text-white shadow"
          style={{ backgroundColor: accent }}
        >
          {project.status}
        </span>
      </div>
      <div className="p-5 flex flex-col flex-1">
        <h3 className="font-head font-bold text-lg text-[var(--ink)] mb-1.5">{project.title}</h3>
        <p className="text-xs text-[var(--ink-soft)] leading-relaxed mb-3 flex-1">
          {project.tagline}
        </p>
        <div className="flex flex-wrap gap-1.5 mb-4">
          {project.stack.slice(0, 4).map((tool) => (
            <span
              key={tool}
              className="px-2.5 py-0.5 rounded-full bg-[var(--bg-alt)] border border-[var(--line)] font-mono text-[10px] text-[var(--ink-soft)]"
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
            className="inline-flex items-center justify-center gap-1.5 w-full py-2.5 rounded-full font-bold text-xs text-white transition-opacity hover:opacity-90"
            style={{ backgroundColor: accent }}
          >
            {project.linkLabel || 'Visit Live Site'} <ExternalLink className="w-3.5 h-3.5" />
          </a>
        ) : (
          <span className="inline-flex items-center justify-center w-full py-2.5 rounded-full border border-[var(--line)] font-mono text-[11px] text-[var(--ink-soft)]">
            {project.status === 'In Deployment' ? 'In deployment' : 'In progress'}
          </span>
        )}
      </div>
    </motion.article>
  );
}

export const ThreeDoorsSection: React.FC<{ theme?: 'dark' | 'light' }> = ({
  theme = 'dark',
}) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [inView, setInView] = useState(true);
  const [webglOk, setWebglOk] = useState(true);
  const [hoveredDoor, setHoveredDoor] = useState<DoorId | null>(null);
  const [openingDoor, setOpeningDoor] = useState<DoorId | null>(null);
  const [activeDoor, setActiveDoor] = useState<DoorId | null>(null);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    setWebglOk(canUseWebGL());
    setReducedMotion(
      typeof window !== 'undefined' &&
        Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches)
    );
  }, []);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => setInView(entries.some((e) => e.isIntersecting)),
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const openDoor = (id: DoorId) => {
    if (openingDoor || activeDoor) return;
    if (reducedMotion || !webglOk) {
      setActiveDoor(id);
      return;
    }
    setOpeningDoor(id);
    window.setTimeout(() => {
      setActiveDoor(id);
      setOpeningDoor(null);
    }, 620);
  };

  const closeDoor = () => {
    setActiveDoor(null);
    setOpeningDoor(null);
    setHoveredDoor(null);
  };

  const currentDoor = activeDoor ? DOORS.find((d) => d.id === activeDoor) ?? null : null;

  return (
    <section
      id="doors"
      ref={sectionRef}
      className="relative py-20 sm:py-28 px-5 sm:px-8 max-w-[1220px] mx-auto"
    >
      <AnimatedContent distance={48} duration={0.8} blur={5} stagger={0.08} className="mb-10">
        <span className="sah-label mb-3">// CHOOSE A DOOR</span>
        <h2 className="sah-h2 max-w-4xl">
          Three Disciplines. <span className="text-[var(--accent)]">One Builder.</span>
        </h2>
        <p className="text-sm text-[var(--ink-soft)] mt-3 max-w-2xl">
          Pick a door to step inside — explore shipped mobile &amp; web apps, client websites, or
          AI &amp; automation experiments.
        </p>
      </AnimatedContent>

      {/* Interactive Stage: 3D Doors (with automatic CSS fallback if WebGL fails) */}
      <div
        className="relative rounded-[28px] border border-[var(--line)] overflow-hidden shadow-2xl"
        style={{
          background:
            theme === 'dark'
              ? 'radial-gradient(circle at 50% 25%, rgba(139,92,246,0.12) 0%, #0d0c12 52%, #060608 100%)'
              : 'radial-gradient(circle at 50% 25%, rgba(234,88,12,0.1) 0%, #f4eee4 58%, #e8dfd2 100%)',
        }}
      >
        {webglOk ? (
          <div className="relative w-full h-[360px] sm:h-[460px]">
            <Canvas
              frameloop={inView ? 'always' : 'demand'}
              dpr={[1, 2]}
              camera={{ fov: 38, position: [0, 0.15, 8.6], near: 0.05, far: 50 }}
              gl={{ antialias: true, alpha: true }}
              onCreated={({ gl }) => {
                gl.domElement.addEventListener('webglcontextlost', (ev) => {
                  ev.preventDefault();
                  setWebglOk(false);
                });
              }}
            >
              <ambientLight intensity={theme === 'dark' ? 0.55 : 0.9} />
              <directionalLight position={[4, 6, 6]} intensity={1.15} />
              <pointLight position={[-3, 1, 2.5]} intensity={1.6} color="#10b981" distance={8} />
              <pointLight position={[0, 1, 2.5]} intensity={1.6} color="#ea580c" distance={8} />
              <pointLight position={[3, 1, 2.5]} intensity={1.6} color="#3b82f6" distance={8} />
              <DoorsCameraRig
                activeDoor={openingDoor ?? activeDoor}
                hoveredDoor={hoveredDoor}
                reducedMotion={reducedMotion}
              />
              {DOORS.map((door) => (
                <DoorMesh
                  key={door.id}
                  door={door}
                  hovered={hoveredDoor === door.id}
                  isOpening={openingDoor === door.id || activeDoor === door.id}
                  onHover={setHoveredDoor}
                  onOpen={openDoor}
                  reducedMotion={reducedMotion}
                />
              ))}
              {/* Subtle stage floor */}
              <mesh position={[0, -1.7, 0]} rotation={[-Math.PI / 2, 0, 0]}>
                <planeGeometry args={[18, 12]} />
                <meshStandardMaterial
                  color={theme === 'dark' ? '#09090d' : '#ded5c8'}
                  roughness={0.6}
                  metalness={0.35}
                />
              </mesh>
            </Canvas>

            {/* Portrait-safe 3-door click labels right beneath the 3D doors */}
            <div className="grid grid-cols-3 gap-2 sm:gap-4 px-3 sm:px-6 pb-5 pt-1 -mt-[82px] sm:-mt-[92px] relative z-10">
              {DOORS.map((door) => {
                const Icon = door.icon;
                const count = getProjectsForDoor(door).length;
                return (
                  <button
                    key={door.id}
                    type="button"
                    onClick={() => openDoor(door.id)}
                    onMouseEnter={() => setHoveredDoor(door.id)}
                    onMouseLeave={() => setHoveredDoor(null)}
                    className="group text-left p-2.5 sm:p-4 rounded-2xl bg-[var(--card)]/90 backdrop-blur-md border border-[var(--line)] hover:border-white/30 transition-all shadow-lg"
                    style={{
                      borderColor: hoveredDoor === door.id ? door.accent : undefined,
                      boxShadow:
                        hoveredDoor === door.id ? `0 8px 28px -8px ${door.glow}` : undefined,
                    }}
                  >
                    <div className="flex items-center justify-between gap-1 mb-1">
                      <span
                        className="inline-flex items-center gap-1 font-mono text-[9px] sm:text-[10px] font-bold uppercase"
                        style={{ color: door.accent }}
                      >
                        <Icon className="w-3 h-3 shrink-0" />
                        <span className="hidden sm:inline">{door.number}</span>
                      </span>
                      <span className="font-mono text-[9px] sm:text-[10px] text-[var(--ink-soft)]">
                        {count}
                      </span>
                    </div>
                    <div className="font-head font-bold text-[11px] sm:text-base text-[var(--ink)] leading-tight truncate">
                      {door.title}
                    </div>
                    <p className="hidden sm:block text-[11px] text-[var(--ink-soft)] mt-0.5 line-clamp-1">
                      {door.subtitle}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        ) : (
          /* Clean 3-Card Fallback if WebGL fails */
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-5 sm:p-8">
            {DOORS.map((door) => {
              const Icon = door.icon;
              const count = getProjectsForDoor(door).length;
              return (
                <button
                  key={door.id}
                  type="button"
                  onClick={() => openDoor(door.id)}
                  className="text-left p-6 rounded-2xl bg-[var(--card)] border-2 transition-transform hover:-translate-y-1 shadow-lg"
                  style={{ borderColor: door.accent }}
                >
                  <div className="flex items-center justify-between mb-4">
                    <span
                      className="w-10 h-10 rounded-xl flex items-center justify-center text-white"
                      style={{ backgroundColor: door.accent }}
                    >
                      <Icon className="w-5 h-5" />
                    </span>
                    <span className="font-mono text-xs font-bold text-[var(--ink-soft)]">
                      {count} builds
                    </span>
                  </div>
                  <h3 className="font-head font-extrabold text-xl text-[var(--ink)] mb-1">
                    {door.title}
                  </h3>
                  <p className="text-xs text-[var(--ink-soft)] leading-relaxed">{door.subtitle}</p>
                </button>
              );
            })}
          </div>
        )}

        {/* SEO-COMPLETE PROJECT DRAWER: Every door's cards & links ALWAYS exist in HTML DOM */}
        <AnimatePresence>
          {currentDoor && (
            <motion.div
              key={currentDoor.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 z-20 bg-[var(--bg)]/95 backdrop-blur-xl flex flex-col overflow-hidden"
            >
              <div className="flex items-center justify-between gap-3 px-5 py-4 border-b border-[var(--line)] shrink-0">
                <button
                  type="button"
                  onClick={closeDoor}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[var(--card)] border border-[var(--line)] hover:border-[var(--accent)] font-mono text-xs font-bold text-[var(--ink)] transition-colors"
                >
                  <ArrowLeft className="w-3.5 h-3.5" /> Back
                </button>
                <div className="flex items-center gap-2 min-w-0">
                  <span
                    className="w-2.5 h-2.5 rounded-full shrink-0"
                    style={{ backgroundColor: currentDoor.accent }}
                  />
                  <span className="font-head font-bold text-sm sm:text-base text-[var(--ink)] truncate">
                    {currentDoor.title}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={closeDoor}
                  aria-label="Close door view"
                  className="w-8 h-8 rounded-full bg-[var(--card)] border border-[var(--line)] flex items-center justify-center text-[var(--ink)] hover:border-[var(--accent)] transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto p-5 sm:p-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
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
                    <div className="col-span-full py-12 text-center font-mono text-sm text-[var(--ink-soft)]">
                      In progress
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Permanent HTML-indexed project list for crawlers & SEO (exists on page load before any click) */}
      <div className="sr-only" aria-label="All portfolio project categories by discipline">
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
