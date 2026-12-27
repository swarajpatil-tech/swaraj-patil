import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ExternalLink, X } from 'lucide-react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { PROJECTS, type ProjectItem } from '@/data/portfolio';
import AnimatedContent from '@/components/AnimatedContent';

export type DoorId = 'apps' | 'web' | 'ai';

interface DoorConfig {
  id: DoorId;
  name: string;
  subtitle: string;
  colorHex: number;
  frameColorHex: number;
  portalGlowHex: number;
  cssAccent: string;
  positionX: number;
  pageBg: string;
  accentTextClass: string;
  badgeBgClass: string;
  projectIds: string[];
}

const DOOR_CONFIGS: DoorConfig[] = [
  {
    id: 'apps',
    name: 'App Development',
    subtitle: 'Interactive web apps, 3D games & browser tools',
    colorHex: 0x678a39,
    frameColorHex: 0x5d7e32,
    portalGlowHex: 0xa7f36b,
    cssAccent: '#678a39',
    positionX: -2.15,
    pageBg: 'linear-gradient(145deg, #0d1f14 0%, #1a3520 52%, #244729 100%)',
    accentTextClass: 'text-lime-300',
    badgeBgClass: 'bg-lime-400/20 border-lime-300/30 text-lime-200',
    projectIds: ['swaraj-pro-tennis', 'swaraj-pro-web-suite'],
  },
  {
    id: 'web',
    name: 'Web Development',
    subtitle: 'Client websites, storefronts & Nashik demos',
    colorHex: 0xf49231,
    frameColorHex: 0xe68222,
    portalGlowHex: 0xffd080,
    cssAccent: '#f49231',
    positionX: 0,
    pageBg: 'linear-gradient(145deg, #241207 0%, #4a230b 52%, #7c3a10 100%)',
    accentTextClass: 'text-amber-300',
    badgeBgClass: 'bg-amber-400/20 border-amber-300/30 text-amber-200',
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
    name: 'AI & Automation Lab',
    subtitle: 'AI workspaces, local vision & 3D AI studios',
    colorHex: 0x2ec3f4,
    frameColorHex: 0x1fb2e3,
    portalGlowHex: 0x99ebff,
    cssAccent: '#2ec3f4',
    positionX: 2.15,
    pageBg: 'linear-gradient(145deg, #061826 0%, #0b324e 52%, #0e527a 100%)',
    accentTextClass: 'text-sky-300',
    badgeBgClass: 'bg-sky-400/20 border-sky-300/30 text-sky-200',
    projectIds: ['jarvis-ai-workspace', 'physica360', 'pureframe-studio'],
  },
];

function getProjectsForDoor(door: DoorConfig): ProjectItem[] {
  return door.projectIds
    .map((id) => PROJECTS.find((p) => p.id === id))
    .filter((p): p is ProjectItem => Boolean(p));
}

/* Procedural PBR wood grain bump & roughness maps (identical to doors.html) */
function createWoodBumpAndRoughness() {
  const size = 512;
  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = size;
  bumpCanvas.height = size;
  const bCtx = bumpCanvas.getContext('2d')!;

  const roughCanvas = document.createElement('canvas');
  roughCanvas.width = size;
  roughCanvas.height = size;
  const rCtx = roughCanvas.getContext('2d')!;

  bCtx.fillStyle = '#808080';
  bCtx.fillRect(0, 0, size, size);
  rCtx.fillStyle = '#909090';
  rCtx.fillRect(0, 0, size, size);

  for (let i = 0; i < 650; i++) {
    const x = Math.random() * size;
    const w = 1 + Math.random() * 2.5;
    const alpha = 0.03 + Math.random() * 0.06;
    const shade = Math.random() > 0.5 ? 255 : 0;
    bCtx.fillStyle = `rgba(${shade},${shade},${shade},${alpha})`;
    bCtx.fillRect(x, 0, w, size);

    const rShade = 120 + Math.floor(Math.random() * 55);
    rCtx.fillStyle = `rgba(${rShade},${rShade},${rShade},${alpha * 1.6})`;
    rCtx.fillRect(x, 0, w, size);
  }

  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  bumpMap.wrapS = bumpMap.wrapT = THREE.RepeatWrapping;
  bumpMap.repeat.set(1, 2);

  const roughnessMap = new THREE.CanvasTexture(roughCanvas);
  roughnessMap.wrapS = roughnessMap.wrapT = THREE.RepeatWrapping;
  roughnessMap.repeat.set(1, 2);

  return { bumpMap, roughnessMap };
}

/* Procedural plaster wall & floor texture (identical to doors.html) */
function createFloorAndWallTextures() {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#e8ebee';
  ctx.fillRect(0, 0, size, size);

  for (let i = 0; i < 2400; i++) {
    const x = Math.random() * size;
    const y = Math.random() * size;
    const r = 1 + Math.random() * 2.5;
    const v = 225 + Math.floor(Math.random() * 25);
    ctx.fillStyle = `rgba(${v},${v},${v},0.06)`;
    ctx.fillRect(x, y, r, r);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 3);
  return tex;
}

function createBeveledPanelFrame(
  width: number,
  height: number,
  border: number,
  depth: number,
  material: THREE.Material
) {
  const shape = new THREE.Shape();
  shape.moveTo(-width / 2, -height / 2);
  shape.lineTo(width / 2, -height / 2);
  shape.lineTo(width / 2, height / 2);
  shape.lineTo(-width / 2, height / 2);
  shape.closePath();

  const inner = new THREE.Path();
  inner.moveTo(-width / 2 + border, -height / 2 + border);
  inner.lineTo(width / 2 - border, -height / 2 + border);
  inner.lineTo(width / 2 - border, height / 2 - border);
  inner.lineTo(-width / 2 + border, height / 2 - border);
  inner.closePath();
  shape.holes.push(inner);

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelThickness: 0.018,
    bevelSize: 0.015,
    bevelSegments: 3,
  });
  const mesh = new THREE.Mesh(geo, material);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
}

function canUseWebGL(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const c = document.createElement('canvas');
    return Boolean(window.WebGLRenderingContext && (c.getContext('webgl2') || c.getContext('webgl')));
  } catch {
    return false;
  }
}

/* 3D-Tilt Project Card inside the opened portal world */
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
      transition={{ duration: 0.45, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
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

interface DoorEntity {
  id: DoorId;
  config: DoorConfig;
  hingeGroup: THREE.Group;
  currentAngle: number;
  targetAngle: number;
}

export const ThreeDoorsSection: React.FC<{ theme?: 'dark' | 'light' }> = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [webglOk, setWebglOk] = useState(true);
  const [activeDoor, setActiveDoor] = useState<DoorId | null>(null);
  const [veilBg, setVeilBg] = useState<string | null>(null);
  const [tooltip, setTooltip] = useState<{
    visible: boolean;
    x: number;
    y: number;
    text: string;
    color: string;
  }>({ visible: false, x: 0, y: 0, text: '', color: '#678a39' });

  const inViewRef = useRef(true);
  const openDoorFnRef = useRef<(id: DoorId) => void>(() => {});
  const closeDoorFnRef = useRef<() => void>(() => {});
  const isTransitioningRef = useRef(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const obs = new IntersectionObserver(
      (entries) => {
        inViewRef.current = entries.some((e) => e.isIntersecting);
      },
      { threshold: 0.05 }
    );
    obs.observe(section);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;
    if (!canUseWebGL()) {
      setWebglOk(false);
      return;
    }

    const reducedMotion = Boolean(
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    );

    const width = container.clientWidth || 800;
    const height = container.clientHeight || 500;

    // 1. Scene, Studio Fog & Camera
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xe5e9ed);
    scene.fog = new THREE.Fog(0xe5e9ed, 12, 34);

    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 100);

    const getBaseCamPos = (w: number, h: number) => {
      const aspect = w / Math.max(h, 1);
      // Fit all 3 doors (-2.9 to +2.9 wide) cleanly even on portrait phones
      const z = aspect < 1 ? Math.max(10.8, 6.2 / aspect) : Math.max(7.4, 7.6);
      const y = aspect < 1 ? 1.45 : 1.52;
      return new THREE.Vector3(0, y, z);
    };
    const baseTarget = new THREE.Vector3(0, 1.32, 0);
    camera.position.copy(getBaseCamPos(width, height));
    camera.lookAt(baseTarget);

    // 2. Renderer + RoomEnvironment HDRI + ACES Filmic Tone Mapping
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    } catch {
      setWebglOk(false);
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.04;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      setWebglOk(false);
    };
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();
    pmremGenerator.dispose();

    // 3. Subtle Unreal Bloom Post-Processing (exact doors.html settings)
    const composer = new EffectComposer(renderer);
    composer.addPass(new RenderPass(scene, camera));
    const bloomPass = new UnrealBloomPass(
      new THREE.Vector2(width, height),
      0.16,
      0.45,
      0.92
    );
    composer.addPass(bloomPass);
    composer.addPass(new OutputPass());

    // 4. Three-Point Studio Lighting with Soft PCF Shadows
    scene.add(new THREE.HemisphereLight(0xffffff, 0xcbd5e1, 0.85));

    const keyLight = new THREE.DirectionalLight(0xfffcf5, 1.45);
    keyLight.position.set(4.5, 7.2, 6.8);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(2048, 2048);
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 22;
    keyLight.shadow.camera.left = -6;
    keyLight.shadow.camera.right = 6;
    keyLight.shadow.camera.top = 5;
    keyLight.shadow.camera.bottom = -2;
    keyLight.shadow.bias = -0.0004;
    keyLight.shadow.radius = 4;
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xdceeff, 0.55);
    fillLight.position.set(-5.5, 3.8, 5.0);
    scene.add(fillLight);

    const rimLight = new THREE.DirectionalLight(0xffffff, 0.4);
    rimLight.position.set(0, 4.5, -5.0);
    scene.add(rimLight);

    // 5. Studio Architecture (Real Extruded Wall Cutouts + Glossy Clearcoat Floor)
    const plasterTex = createFloorAndWallTextures();
    const { bumpMap: woodBump, roughnessMap: woodRough } = createWoodBumpAndRoughness();

    const wallShape = new THREE.Shape();
    wallShape.moveTo(-14, 0);
    wallShape.lineTo(14, 0);
    wallShape.lineTo(14, 8);
    wallShape.lineTo(-14, 8);
    wallShape.closePath();

    const openingW = 1.24;
    const openingH = 2.66;
    DOOR_CONFIGS.forEach((cfg) => {
      const hole = new THREE.Path();
      hole.moveTo(cfg.positionX - openingW / 2, 0);
      hole.lineTo(cfg.positionX + openingW / 2, 0);
      hole.lineTo(cfg.positionX + openingW / 2, openingH);
      hole.lineTo(cfg.positionX - openingW / 2, openingH);
      hole.closePath();
      wallShape.holes.push(hole);
    });

    const wallGeo = new THREE.ExtrudeGeometry(wallShape, { depth: 0.24, bevelEnabled: false });
    const wallMat = new THREE.MeshPhysicalMaterial({
      color: 0xe6e9ec,
      map: plasterTex,
      roughness: 0.88,
      metalness: 0.0,
    });
    const wallMesh = new THREE.Mesh(wallGeo, wallMat);
    wallMesh.position.z = -0.24;
    wallMesh.receiveShadow = true;
    wallMesh.castShadow = true;
    scene.add(wallMesh);

    const floorGeo = new THREE.PlaneGeometry(40, 26);
    const floorMat = new THREE.MeshPhysicalMaterial({
      color: 0xd9e0e6,
      roughness: 0.22,
      metalness: 0.05,
      clearcoat: 0.55,
      clearcoatRoughness: 0.18,
    });
    const floorMesh = new THREE.Mesh(floorGeo, floorMat);
    floorMesh.rotation.x = -Math.PI / 2;
    floorMesh.position.z = 6;
    floorMesh.receiveShadow = true;
    scene.add(floorMesh);

    // 6. Sculpted Chrome Hardware (LatheGeometry Doorknob + Deadbolt Plate)
    const chromeMat = new THREE.MeshPhysicalMaterial({
      color: 0xf4f6f8,
      metalness: 0.96,
      roughness: 0.14,
      clearcoat: 0.4,
    });

    const knobPoints = [
      new THREE.Vector2(0.001, 0),
      new THREE.Vector2(0.022, 0.0),
      new THREE.Vector2(0.024, 0.015),
      new THREE.Vector2(0.018, 0.032),
      new THREE.Vector2(0.036, 0.048),
      new THREE.Vector2(0.046, 0.068),
      new THREE.Vector2(0.044, 0.088),
      new THREE.Vector2(0.028, 0.104),
      new THREE.Vector2(0.001, 0.109),
    ];
    const knobLatheGeo = new THREE.LatheGeometry(knobPoints, 32);

    const plateGeo = new THREE.CylinderGeometry(0.052, 0.055, 0.012, 32);
    plateGeo.rotateX(Math.PI / 2);

    // 7. Build the 3 Procedural Doors
    const doorEntities: DoorEntity[] = [];
    const interactiveMeshes: THREE.Mesh[] = [];

    DOOR_CONFIGS.forEach((cfg) => {
      const root = new THREE.Group();
      root.position.set(cfg.positionX, 0, 0);
      scene.add(root);

      const doorMat = new THREE.MeshPhysicalMaterial({
        color: cfg.colorHex,
        roughness: 0.34,
        metalness: 0.02,
        clearcoat: 0.28,
        clearcoatRoughness: 0.25,
        bumpMap: woodBump,
        bumpScale: 0.008,
        roughnessMap: woodRough,
      });
      const frameMat = new THREE.MeshPhysicalMaterial({
        color: cfg.frameColorHex,
        roughness: 0.38,
        metalness: 0.02,
        clearcoat: 0.22,
        bumpMap: woodBump,
        bumpScale: 0.006,
      });

      // Outer Architectural Casing (Beveled Extrude)
      const outerFrameShape = new THREE.Shape();
      const fw = 1.48;
      const fh = 2.82;
      outerFrameShape.moveTo(-fw / 2, 0);
      outerFrameShape.lineTo(fw / 2, 0);
      outerFrameShape.lineTo(fw / 2, fh);
      outerFrameShape.lineTo(-fw / 2, fh);
      outerFrameShape.closePath();

      const innerHole = new THREE.Path();
      innerHole.moveTo(-0.62, 0);
      innerHole.lineTo(0.62, 0);
      innerHole.lineTo(0.62, 2.66);
      innerHole.lineTo(-0.62, 2.66);
      innerHole.closePath();
      outerFrameShape.holes.push(innerHole);

      const casingGeo = new THREE.ExtrudeGeometry(outerFrameShape, {
        depth: 0.14,
        bevelEnabled: true,
        bevelThickness: 0.02,
        bevelSize: 0.018,
        bevelSegments: 3,
      });
      const casing = new THREE.Mesh(casingGeo, frameMat);
      casing.position.z = -0.04;
      casing.castShadow = true;
      casing.receiveShadow = true;
      root.add(casing);

      // Glowing Portal Backing Plane inside the doorway recess
      const portalGeo = new THREE.PlaneGeometry(1.24, 2.66);
      const portalMat = new THREE.MeshStandardMaterial({
        color: cfg.portalGlowHex,
        emissive: cfg.portalGlowHex,
        emissiveIntensity: 1.45,
        roughness: 0.2,
      });
      const portalPlane = new THREE.Mesh(portalGeo, portalMat);
      portalPlane.position.set(0, 1.33, -0.22);
      root.add(portalPlane);

      // Hinged Door Leaf Pivot (Right edge hinge so left-side knob swings open)
      const hingeGroup = new THREE.Group();
      hingeGroup.position.set(0.6, 0, -0.02);
      root.add(hingeGroup);

      const leafW = 1.2;
      const leafH = 2.64;
      const leafD = 0.07;

      const slabShape = new THREE.Shape();
      slabShape.moveTo(-leafW, 0);
      slabShape.lineTo(0, 0);
      slabShape.lineTo(0, leafH);
      slabShape.lineTo(-leafW, leafH);
      slabShape.closePath();

      const slabGeo = new THREE.ExtrudeGeometry(slabShape, {
        depth: leafD,
        bevelEnabled: true,
        bevelThickness: 0.008,
        bevelSize: 0.006,
        bevelSegments: 2,
      });
      const slabMesh = new THREE.Mesh(slabGeo, doorMat);
      slabMesh.position.z = -leafD / 2;
      slabMesh.castShadow = true;
      slabMesh.receiveShadow = true;
      slabMesh.userData.doorId = cfg.id;
      hingeGroup.add(slabMesh);
      interactiveMeshes.push(slabMesh);

      // 3 Molded Beveled Recessed Panels (tall top + 2 lower wide)
      const panelTop = createBeveledPanelFrame(0.84, 1.42, 0.06, 0.02, doorMat);
      panelTop.position.set(-leafW / 2, 1.72, leafD / 2 + 0.004);
      hingeGroup.add(panelTop);

      const panelMid = createBeveledPanelFrame(0.84, 0.3, 0.055, 0.02, doorMat);
      panelMid.position.set(-leafW / 2, 0.68, leafD / 2 + 0.004);
      hingeGroup.add(panelMid);

      const panelLow = createBeveledPanelFrame(0.84, 0.3, 0.055, 0.02, doorMat);
      panelLow.position.set(-leafW / 2, 0.28, leafD / 2 + 0.004);
      hingeGroup.add(panelLow);

      // Sculpted Metallic Hardware (Left side of door leaf)
      const hwGroup = new THREE.Group();
      hwGroup.position.set(-leafW + 0.145, 1.12, leafD / 2 + 0.008);
      hingeGroup.add(hwGroup);

      hwGroup.add(new THREE.Mesh(plateGeo, chromeMat));
      const knob = new THREE.Mesh(knobLatheGeo, chromeMat);
      knob.rotation.x = Math.PI / 2;
      knob.castShadow = true;
      hwGroup.add(knob);

      const lowerPlate = new THREE.Mesh(plateGeo, chromeMat);
      lowerPlate.position.set(0, -0.145, 0);
      lowerPlate.scale.setScalar(0.86);
      hwGroup.add(lowerPlate);

      const keyhole = new THREE.Mesh(new THREE.BoxGeometry(0.018, 0.042, 0.025), chromeMat);
      keyhole.position.set(0, -0.145, 0.015);
      hwGroup.add(keyhole);

      doorEntities.push({
        id: cfg.id,
        config: cfg,
        hingeGroup,
        currentAngle: 0,
        targetAngle: 0,
      });
    });

    // 8. Raycasting, Camera Fly-Through & Portal Transitions
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    const camGoalPos = getBaseCamPos(width, height).clone();
    const camGoalTarget = baseTarget.clone();
    const camCurTarget = baseTarget.clone();
    let hoveredDoorId: DoorId | null = null;
    let isPortalOpen = false;
    const timeouts: number[] = [];

    const openDoorPortal = (doorId: DoorId) => {
      if (isTransitioningRef.current) return;
      const entity = doorEntities.find((d) => d.id === doorId);
      if (!entity) return;

      isTransitioningRef.current = true;
      isPortalOpen = true;
      setTooltip((t) => ({ ...t, visible: false }));

      doorEntities.forEach((d) => {
        d.targetAngle = d.id === doorId ? -Math.PI * 0.56 : 0;
      });
      camGoalPos.set(entity.config.positionX, 1.38, 1.75);
      camGoalTarget.set(entity.config.positionX, 1.35, -0.5);

      if (reducedMotion) {
        entity.currentAngle = entity.targetAngle;
        entity.hingeGroup.rotation.y = entity.currentAngle;
        camera.position.copy(camGoalPos);
        camCurTarget.copy(camGoalTarget);
        setActiveDoor(doorId);
        isTransitioningRef.current = false;
        return;
      }

      timeouts.push(
        window.setTimeout(() => setVeilBg(entity.config.pageBg), 420),
        window.setTimeout(() => {
          setActiveDoor(doorId);
          setVeilBg(null);
          isTransitioningRef.current = false;
        }, 780)
      );
    };

    const closePortal = () => {
      isPortalOpen = false;
      setActiveDoor(null);
      setVeilBg(null);
      isTransitioningRef.current = false;
      doorEntities.forEach((d) => {
        d.targetAngle = 0;
      });
      camGoalPos.copy(getBaseCamPos(container.clientWidth || 800, container.clientHeight || 500));
      camGoalTarget.copy(baseTarget);
    };

    openDoorFnRef.current = openDoorPortal;
    closeDoorFnRef.current = closePortal;

    const onPointerMove = (e: PointerEvent) => {
      if (isPortalOpen) {
        setTooltip((t) => ({ ...t, visible: false }));
        return;
      }
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);

      const hits = raycaster.intersectObjects(interactiveMeshes, false);
      if (hits.length > 0) {
        const doorId = hits[0].object.userData.doorId as DoorId;
        const cfg = DOOR_CONFIGS.find((c) => c.id === doorId)!;
        hoveredDoorId = doorId;
        renderer.domElement.style.cursor = 'pointer';
        doorEntities.forEach((d) => {
          d.targetAngle = d.id === doorId ? -0.1 : 0;
        });
        setTooltip({
          visible: true,
          x: e.clientX + 16,
          y: e.clientY + 14,
          text: `Open ${cfg.name}`,
          color: cfg.cssAccent,
        });
      } else {
        hoveredDoorId = null;
        renderer.domElement.style.cursor = 'default';
        doorEntities.forEach((d) => {
          d.targetAngle = 0;
        });
        setTooltip((t) => ({ ...t, visible: false }));
      }
    };

    const onPointerLeave = () => {
      hoveredDoorId = null;
      setTooltip((t) => ({ ...t, visible: false }));
      if (!isPortalOpen) {
        doorEntities.forEach((d) => {
          d.targetAngle = 0;
        });
      }
    };

    const onClick = () => {
      if (hoveredDoorId && !isPortalOpen) {
        openDoorPortal(hoveredDoorId);
      }
    };

    renderer.domElement.addEventListener('pointermove', onPointerMove);
    renderer.domElement.addEventListener('pointerleave', onPointerLeave);
    renderer.domElement.addEventListener('click', onClick);

    const onResize = () => {
      const w = container.clientWidth || 800;
      const h = container.clientHeight || 500;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      composer.setSize(w, h);
      if (!isPortalOpen) {
        camGoalPos.copy(getBaseCamPos(w, h));
      }
    };
    const resizeObs = new ResizeObserver(onResize);
    resizeObs.observe(container);

    // 9. Animation Loop (automatically pauses when off-screen!)
    let raf = 0;
    const animate = () => {
      raf = requestAnimationFrame(animate);
      if (!inViewRef.current) return;

      doorEntities.forEach((d) => {
        if (reducedMotion) {
          d.currentAngle = d.targetAngle;
        } else {
          d.currentAngle += (d.targetAngle - d.currentAngle) * 0.085;
        }
        d.hingeGroup.rotation.y = d.currentAngle;
      });

      if (reducedMotion) {
        camera.position.copy(camGoalPos);
        camCurTarget.copy(camGoalTarget);
      } else {
        camera.position.lerp(camGoalPos, 0.07);
        camCurTarget.lerp(camGoalTarget, 0.07);
      }
      camera.lookAt(camCurTarget);
      composer.render();
    };
    animate();

    return () => {
      cancelAnimationFrame(raf);
      timeouts.forEach((t) => window.clearTimeout(t));
      resizeObs.disconnect();
      renderer.domElement.removeEventListener('pointermove', onPointerMove);
      renderer.domElement.removeEventListener('pointerleave', onPointerLeave);
      renderer.domElement.removeEventListener('click', onClick);
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
      envTarget.dispose();
      plasterTex.dispose();
      woodBump.dispose();
      woodRough.dispose();
      composer.dispose();
      renderer.dispose();
    };
  }, []);

  const currentDoor = activeDoor ? DOOR_CONFIGS.find((d) => d.id === activeDoor) ?? null : null;

  const switchToDoor = (nextId: DoorId) => {
    setActiveDoor(null);
    window.setTimeout(() => openDoorFnRef.current(nextId), 240);
  };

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
          Click any door to swing it open, step through the portal, and explore the projects inside.
        </p>
      </AnimatedContent>

      {/* Studio 3D Viewport Container */}
      <div className="relative rounded-[28px] overflow-hidden border border-[var(--line)] shadow-2xl bg-[#e5e9ed]">
        {webglOk ? (
          <div className="relative w-full h-[380px] sm:h-[520px] lg:h-[580px]">
            <div ref={mountRef} className="w-full h-full" />

            {/* Clean Glassmorphic Door Labels (portrait-phone friendly, zero clutter) */}
            <div className="absolute bottom-3 left-3 right-3 sm:bottom-5 sm:left-1/2 sm:right-auto sm:-translate-x-1/2 z-10 grid grid-cols-3 sm:flex items-center gap-1.5 sm:gap-2 p-1.5 rounded-2xl bg-white/70 backdrop-blur-xl border border-white/80 shadow-xl">
              {DOOR_CONFIGS.map((door) => (
                <button
                  key={door.id}
                  type="button"
                  onClick={() => openDoorFnRef.current(door.id)}
                  className="px-2 sm:px-4 py-2 rounded-xl text-[11px] sm:text-xs font-semibold text-slate-900 hover:bg-white transition-all flex items-center justify-center gap-1.5 whitespace-nowrap truncate"
                >
                  <span
                    className="w-2.5 h-2.5 rounded-full shrink-0 shadow-inner"
                    style={{ backgroundColor: door.cssAccent }}
                  />
                  <span className="truncate">{door.name}</span>
                </button>
              ))}
            </div>
          </div>
        ) : (
          /* Clean 3-Card Fallback if WebGL fails */
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-5 sm:p-8 bg-[var(--card)]">
            {DOOR_CONFIGS.map((door) => (
              <button
                key={door.id}
                type="button"
                onClick={() => setActiveDoor(door.id)}
                className="text-left p-6 rounded-2xl border-2 bg-[var(--bg)] hover:-translate-y-1 transition-transform shadow-lg"
                style={{ borderColor: door.cssAccent }}
              >
                <span
                  className="inline-block w-3 h-3 rounded-full mb-3"
                  style={{ backgroundColor: door.cssAccent }}
                />
                <h3 className="font-head font-extrabold text-xl text-[var(--ink)] mb-1">
                  {door.name}
                </h3>
                <p className="text-xs text-[var(--ink-soft)] leading-relaxed">{door.subtitle}</p>
              </button>
            ))}
          </div>
        )}

        {/* Portal Flash Veil (matches doors.html transition) */}
        <AnimatePresence>
          {veilBg && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.36 }}
              className="absolute inset-0 z-20 pointer-events-none"
              style={{ background: veilBg }}
            />
          )}
        </AnimatePresence>

        {/* Opened Portal Overlay (inside the section, smooth scale-in) */}
        <AnimatePresence>
          {currentDoor && (
            <motion.div
              key={currentDoor.id}
              initial={{ opacity: 0, scale: 1.04 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.03 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="absolute inset-0 z-30 flex flex-col overflow-hidden"
              style={{ background: currentDoor.pageBg }}
            >
              <div className="flex items-center justify-between gap-3 px-4 sm:px-6 py-4 border-b border-white/15 shrink-0">
                <button
                  type="button"
                  onClick={() => closeDoorFnRef.current()}
                  className="px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs font-medium backdrop-blur-md transition flex items-center gap-1.5"
                >
                  <ArrowLeft className="w-3.5 h-3.5" /> Back
                </button>
                <span
                  className={`px-3 py-1 rounded-full border text-[11px] font-medium tracking-wide uppercase truncate ${currentDoor.badgeBgClass}`}
                >
                  {currentDoor.name}
                </span>
                <button
                  type="button"
                  onClick={() => closeDoorFnRef.current()}
                  aria-label="Close door view"
                  className="w-9 h-9 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white flex items-center justify-center transition"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-5 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                  <div>
                    <h3 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                      <span className={currentDoor.accentTextClass}>{currentDoor.name}</span>
                    </h3>
                    <p className="text-xs sm:text-sm text-white/75 mt-1">{currentDoor.subtitle}</p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {DOOR_CONFIGS.filter((d) => d.id !== currentDoor.id).map((other) => (
                      <button
                        key={other.id}
                        type="button"
                        onClick={() => switchToDoor(other.id)}
                        className="px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-[11px] font-medium text-white flex items-center gap-1.5 transition"
                      >
                        <span
                          className="w-2 h-2 rounded-full"
                          style={{ backgroundColor: other.cssAccent }}
                        />
                        {other.name}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {getProjectsForDoor(currentDoor).length > 0 ? (
                    getProjectsForDoor(currentDoor).map((project, idx) => (
                      <TiltProjectCard
                        key={project.id}
                        project={project}
                        accent={currentDoor.cssAccent}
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
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Glassmorphic Hover Tooltip (identical to doors.html) */}
      {tooltip.visible && (
        <div
          className="fixed z-40 pointer-events-none rounded-xl px-3 py-1.5 text-xs font-medium text-slate-900 bg-white/80 backdrop-blur-lg border border-white shadow-lg flex items-center gap-2"
          style={{ left: tooltip.x, top: tooltip.y }}
        >
          <span
            className="w-2.5 h-2.5 rounded-full"
            style={{ backgroundColor: tooltip.color }}
          />
          <span>{tooltip.text}</span>
        </div>
      )}

      {/* Permanent HTML-indexed project list for crawlers & SEO (exists on page load) */}
      <div className="sr-only" aria-label="Portfolio projects grouped by discipline">
        {DOOR_CONFIGS.map((door) => (
          <section key={door.id}>
            <h3>{door.name}</h3>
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
