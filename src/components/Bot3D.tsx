/* eslint-disable react/no-unknown-property */
import React, { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { ContactShadows } from '@react-three/drei';
import * as THREE from 'three';

export interface Bot3DProps {
  pointer: { x: number; y: number };
  napping: boolean;
  hovered: boolean;
  excited: boolean;
  waving: boolean;
  paused: boolean;
  reducedMotion: boolean;
  onWebGLFail?: () => void;
}

function RobotRig({
  pointer,
  napping,
  hovered,
  excited,
  waving,
  reducedMotion,
}: Omit<Bot3DProps, 'paused' | 'onWebGLFail'>) {
  const rootRef = useRef<THREE.Group | null>(null);
  const headRef = useRef<THREE.Group | null>(null);
  const leftEyeRef = useRef<THREE.Mesh | null>(null);
  const rightEyeRef = useRef<THREE.Mesh | null>(null);
  const leftArcRef = useRef<THREE.Mesh | null>(null);
  const rightArcRef = useRef<THREE.Mesh | null>(null);
  const mouthRef = useRef<THREE.Mesh | null>(null);
  const smileRef = useRef<THREE.Mesh | null>(null);
  const rightArmRef = useRef<THREE.Group | null>(null);
  const leftArmRef = useRef<THREE.Group | null>(null);

  const blinkState = useRef({ next: 2.8, closing: false, progress: 0 });

  const mats = useMemo(() => {
    return {
      cream: new THREE.MeshPhysicalMaterial({
        color: '#fff6e8',
        roughness: 0.2,
        metalness: 0.04,
        clearcoat: 0.88,
        clearcoatRoughness: 0.14,
      }),
      plum: new THREE.MeshStandardMaterial({
        color: '#1d1020',
        roughness: 0.35,
        metalness: 0.45,
      }),
      visor: new THREE.MeshPhysicalMaterial({
        color: '#120c16',
        roughness: 0.08,
        metalness: 0.35,
        clearcoat: 1,
        clearcoatRoughness: 0.06,
      }),
      orange: new THREE.MeshPhysicalMaterial({
        color: '#ea580c',
        roughness: 0.26,
        metalness: 0.12,
        clearcoat: 0.65,
      }),
      amber: new THREE.MeshStandardMaterial({
        color: '#fbbf24',
        emissive: '#fbbf24',
        emissiveIntensity: 0.45,
        roughness: 0.24,
        metalness: 0.65,
      }),
      tealGlow: new THREE.MeshStandardMaterial({
        color: '#5eead4',
        emissive: '#2dd4bf',
        emissiveIntensity: 2.1,
        roughness: 0.15,
      }),
      mahogany: new THREE.MeshStandardMaterial({
        color: '#6b351b',
        roughness: 0.45,
        metalness: 0.1,
      }),
      spruce: new THREE.MeshStandardMaterial({
        color: '#d99b52',
        roughness: 0.4,
        metalness: 0.08,
      }),
    };
  }, []);

  useEffect(() => {
    return () => {
      Object.values(mats).forEach((m) => m.dispose());
    };
  }, [mats]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.getElapsedTime();

    // Idle float & breathing
    if (rootRef.current) {
      if (reducedMotion) {
        rootRef.current.position.y = 0;
        rootRef.current.rotation.set(0, 0, 0);
        rootRef.current.scale.set(1, 1, 1);
      } else {
        const floatAmp = napping ? 0.025 : excited ? 0.11 : 0.055;
        const floatFreq = excited ? 5.2 : napping ? 1.2 : 2.1;
        rootRef.current.position.y = Math.sin(t * floatFreq) * floatAmp;

        const breath = 1 + Math.sin(t * 2.4) * (napping ? 0.025 : 0.015);
        rootRef.current.scale.set(breath, 1 / Math.sqrt(breath), breath);

        const wiggle = hovered ? Math.sin(t * 14) * 0.09 : excited ? Math.sin(t * 12) * 0.08 : 0;
        const napTilt = napping ? 0.14 : 0;
        rootRef.current.rotation.z = THREE.MathUtils.lerp(
          rootRef.current.rotation.z,
          wiggle + napTilt,
          1 - Math.exp(-dt * 8)
        );
      }
    }

    // Head tracks pointer or nods off when napping
    if (headRef.current) {
      const targetYaw = napping ? -0.18 : THREE.MathUtils.clamp(pointer.x * 0.48, -0.5, 0.5);
      const targetPitch = napping
        ? 0.34
        : THREE.MathUtils.clamp(-pointer.y * 0.34, -0.35, 0.35);
      const ease = 1 - Math.exp(-dt * 7);
      headRef.current.rotation.y = THREE.MathUtils.lerp(headRef.current.rotation.y, targetYaw, ease);
      headRef.current.rotation.x = THREE.MathUtils.lerp(
        headRef.current.rotation.x,
        targetPitch,
        ease
      );
    }

    // Natural blinking logic
    const bs = blinkState.current;
    bs.next -= dt;
    if (bs.next <= 0 && !bs.closing && !napping) {
      bs.closing = true;
      bs.progress = 0;
    }
    let eyeScaleY = 1;
    if (bs.closing) {
      bs.progress += dt * 9;
      eyeScaleY = bs.progress < 1 ? 1 - bs.progress : bs.progress - 1;
      if (bs.progress >= 2) {
        bs.closing = false;
        bs.next = 2.6 + Math.random() * 2.2;
        eyeScaleY = 1;
      }
    }
    eyeScaleY = THREE.MathUtils.clamp(eyeScaleY, 0.08, 1);

    const showHappy = (hovered || excited) && !napping;
    const showSleep = napping;

    if (leftEyeRef.current && rightEyeRef.current) {
      leftEyeRef.current.visible = !showHappy && !showSleep;
      rightEyeRef.current.visible = !showHappy && !showSleep;
      leftEyeRef.current.scale.y = eyeScaleY;
      rightEyeRef.current.scale.y = eyeScaleY;
      const ex = THREE.MathUtils.clamp(pointer.x * 0.06, -0.06, 0.06);
      const ey = THREE.MathUtils.clamp(pointer.y * 0.045, -0.045, 0.045);
      leftEyeRef.current.position.set(-0.2 + ex, 0.05 + ey, 0.56);
      rightEyeRef.current.position.set(0.2 + ex, 0.05 + ey, 0.56);
    }

    if (leftArcRef.current && rightArcRef.current) {
      leftArcRef.current.visible = showHappy || showSleep;
      rightArcRef.current.visible = showHappy || showSleep;
      leftArcRef.current.rotation.z = showSleep ? Math.PI : 0;
      rightArcRef.current.rotation.z = showSleep ? Math.PI : 0;
      leftArcRef.current.position.y = showSleep ? 0.06 : 0.03;
      rightArcRef.current.position.y = showSleep ? 0.06 : 0.03;
    }

    if (mouthRef.current && smileRef.current) {
      mouthRef.current.visible = !showHappy && !showSleep;
      smileRef.current.visible = showHappy;
    }

    // Waving right arm
    if (rightArmRef.current) {
      const targetZ = waving || excited
        ? 1.95 + Math.sin(t * 18) * 0.35
        : hovered
          ? 0.65 + Math.sin(t * 8) * 0.15
          : 0.15 + Math.sin(t * 2.1) * 0.06;
      rightArmRef.current.rotation.z = THREE.MathUtils.lerp(
        rightArmRef.current.rotation.z,
        targetZ,
        1 - Math.exp(-dt * 10)
      );
    }
    if (leftArmRef.current) {
      const targetZ = excited ? -0.7 - Math.sin(t * 14) * 0.2 : -0.15 - Math.sin(t * 2.1) * 0.05;
      leftArmRef.current.rotation.z = THREE.MathUtils.lerp(
        leftArmRef.current.rotation.z,
        targetZ,
        1 - Math.exp(-dt * 8)
      );
    }
  });

  return (
    <group ref={rootRef} position={[0, -0.05, 0]}>
      {/* Rounded glossy cream torso */}
      <mesh position={[0, -0.44, 0]} scale={[1.05, 0.9, 0.88]} material={mats.cream}>
        <sphereGeometry args={[0.38, 32, 24]} />
      </mesh>
      {/* Amber guitar-pick badge on chest */}
      <mesh position={[0, -0.38, 0.33]} rotation={[0, 0, Math.PI]} material={mats.amber}>
        <coneGeometry args={[0.09, 0.14, 3]} />
      </mesh>
      {/* Dark plum collar ring */}
      <mesh position={[0, -0.14, 0]} rotation={[Math.PI / 2, 0, 0]} material={mats.plum}>
        <torusGeometry args={[0.24, 0.045, 16, 36]} />
      </mesh>

      {/* Tiny acoustic guitar slung on its back */}
      <group position={[0.02, -0.36, -0.34]} rotation={[0.15, Math.PI, -0.48]} scale={0.78}>
        <mesh position={[0, -0.14, 0]} rotation={[Math.PI / 2, 0, 0]} material={mats.mahogany}>
          <cylinderGeometry args={[0.2, 0.2, 0.1, 24]} />
        </mesh>
        <mesh position={[0, -0.14, 0.05]} rotation={[Math.PI / 2, 0, 0]} material={mats.spruce}>
          <cylinderGeometry args={[0.185, 0.185, 0.02, 24]} />
        </mesh>
        <mesh position={[0, 0.08, 0]} rotation={[Math.PI / 2, 0, 0]} material={mats.mahogany}>
          <cylinderGeometry args={[0.145, 0.145, 0.1, 24]} />
        </mesh>
        <mesh position={[0, 0.04, 0.062]} rotation={[Math.PI / 2, 0, 0]} material={mats.plum}>
          <cylinderGeometry args={[0.055, 0.055, 0.02, 20]} />
        </mesh>
        <mesh position={[0, 0.04, 0.068]} material={mats.amber}>
          <torusGeometry args={[0.068, 0.008, 12, 28]} />
        </mesh>
        <mesh position={[0, 0.34, 0.02]} material={mats.mahogany}>
          <boxGeometry args={[0.06, 0.44, 0.045]} />
        </mesh>
        <mesh position={[0, 0.6, 0.02]} material={mats.plum}>
          <boxGeometry args={[0.09, 0.14, 0.045]} />
        </mesh>
      </group>

      {/* Left & Right stubby glossy arms */}
      <group ref={leftArmRef} position={[-0.4, -0.3, 0]}>
        <mesh position={[-0.08, -0.14, 0]} material={mats.cream}>
          <capsuleGeometry args={[0.085, 0.16, 12, 18]} />
        </mesh>
        <mesh position={[-0.08, -0.24, 0]} material={mats.orange}>
          <sphereGeometry args={[0.075, 16, 16]} />
        </mesh>
      </group>
      <group ref={rightArmRef} position={[0.4, -0.3, 0]}>
        <mesh position={[0.08, -0.14, 0]} material={mats.cream}>
          <capsuleGeometry args={[0.085, 0.16, 12, 18]} />
        </mesh>
        <mesh position={[0.08, -0.24, 0]} material={mats.orange}>
          <sphereGeometry args={[0.075, 16, 16]} />
        </mesh>
      </group>

      {/* Big Cute Head */}
      <group ref={headRef} position={[0, 0.25, 0]}>
        <mesh scale={[1.18, 0.94, 0.96]} material={mats.cream}>
          <sphereGeometry args={[0.52, 40, 32]} />
        </mesh>

        {/* Dark curved glass visor */}
        <mesh position={[0, 0.01, 0.34]} scale={[1.12, 0.72, 0.62]} material={mats.visor}>
          <sphereGeometry args={[0.42, 32, 24]} />
        </mesh>

        {/* Glowing teal eyes (normal round) */}
        <mesh ref={leftEyeRef} position={[-0.2, 0.05, 0.56]} material={mats.tealGlow}>
          <sphereGeometry args={[0.072, 20, 16]} />
        </mesh>
        <mesh ref={rightEyeRef} position={[0.2, 0.05, 0.56]} material={mats.tealGlow}>
          <sphereGeometry args={[0.072, 20, 16]} />
        </mesh>

        {/* Happy / sleeping curved arc eyes */}
        <mesh
          ref={leftArcRef}
          position={[-0.2, 0.03, 0.565]}
          visible={false}
          material={mats.tealGlow}
        >
          <torusGeometry args={[0.068, 0.018, 12, 24, Math.PI]} />
        </mesh>
        <mesh
          ref={rightArcRef}
          position={[0.2, 0.03, 0.565]}
          visible={false}
          material={mats.tealGlow}
        >
          <torusGeometry args={[0.068, 0.018, 12, 24, Math.PI]} />
        </mesh>

        {/* Idle mouth dot-bar & happy wide smile */}
        <mesh ref={mouthRef} position={[0, -0.11, 0.56]} material={mats.tealGlow}>
          <capsuleGeometry args={[0.015, 0.09, 8, 12]} />
        </mesh>
        <mesh
          ref={smileRef}
          position={[0, -0.09, 0.565]}
          rotation={[0, 0, Math.PI]}
          visible={false}
          material={mats.tealGlow}
        >
          <torusGeometry args={[0.085, 0.018, 12, 24, Math.PI]} />
        </mesh>

        {/* Orange Headphones */}
        <mesh position={[0, 0.06, 0]} rotation={[0, 0, 0]} material={mats.orange}>
          <torusGeometry args={[0.62, 0.058, 16, 48, Math.PI]} />
        </mesh>
        {/* Left & Right earcups */}
        {[-0.63, 0.63].map((x) => (
          <group key={x} position={[x, 0.02, 0]}>
            <mesh rotation={[0, 0, Math.PI / 2]} material={mats.plum}>
              <cylinderGeometry args={[0.19, 0.19, 0.13, 24]} />
            </mesh>
            <mesh
              position={[x > 0 ? 0.068 : -0.068, 0, 0]}
              rotation={[0, Math.PI / 2, 0]}
              material={mats.amber}
            >
              <torusGeometry args={[0.12, 0.018, 12, 28]} />
            </mesh>
            <mesh
              position={[x > 0 ? 0.055 : -0.055, 0, 0]}
              rotation={[0, 0, Math.PI / 2]}
              material={mats.orange}
            >
              <cylinderGeometry args={[0.09, 0.09, 0.04, 20]} />
            </mesh>
          </group>
        ))}

        {/* Small antenna on top */}
        <mesh position={[0, 0.68, -0.04]} material={mats.plum}>
          <cylinderGeometry args={[0.018, 0.025, 0.18, 12]} />
        </mesh>
        <mesh position={[0, 0.78, -0.04]} material={mats.amber}>
          <sphereGeometry args={[0.048, 16, 16]} />
        </mesh>
      </group>
    </group>
  );
}

const Bot3D: React.FC<Bot3DProps> = ({
  pointer,
  napping,
  hovered,
  excited,
  waving,
  paused,
  reducedMotion,
  onWebGLFail,
}) => {
  return (
    <Canvas
      frameloop={paused ? 'never' : 'always'}
      dpr={[1, 2]}
      camera={{ position: [0, 0.18, 3.15], fov: 36, near: 0.1, far: 30 }}
      gl={{ antialias: true, alpha: true }}
      onCreated={({ gl }) => {
        gl.domElement.addEventListener('webglcontextlost', (e) => {
          e.preventDefault();
          onWebGLFail?.();
        });
      }}
      style={{ width: '100%', height: '100%', pointerEvents: 'none' }}
    >
      <ambientLight intensity={0.95} />
      <directionalLight position={[3, 5, 4]} intensity={1.35} color="#fff7ed" />
      <pointLight position={[-2.5, 1.5, 2.5]} intensity={1.2} color="#2dd4bf" distance={8} />
      <pointLight position={[2.2, -0.5, 1.5]} intensity={0.9} color="#fbbf24" distance={6} />
      <RobotRig
        pointer={pointer}
        napping={napping}
        hovered={hovered}
        excited={excited}
        waving={waving}
        reducedMotion={reducedMotion}
      />
      <ContactShadows
        position={[0, -0.88, 0]}
        opacity={0.42}
        scale={2.4}
        blur={2.2}
        far={2}
        color="#1d1020"
      />
    </Canvas>
  );
};

export default Bot3D;
