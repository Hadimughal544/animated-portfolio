"use client";

import { useMemo, useRef } from "react";
import * as THREE from "three";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float, Lightformer } from "@react-three/drei";
import type { MotionValue } from "framer-motion";

const GOLD = "#d4af37";
const GOLD_SOFT = "#f0e0a0";

/**
 * Abstract "lens" object: a glass core wrapped in orbiting gold rings.
 * All motion is driven by elapsed time (idle drift), pointer position
 * (parallax), and the page scroll progress passed in as a MotionValue.
 */
function LensObject({ scroll }: { scroll: MotionValue<number> }) {
  const group = useRef<THREE.Group>(null);
  const ringA = useRef<THREE.Mesh>(null);
  const ringB = useRef<THREE.Mesh>(null);
  const ringC = useRef<THREE.Mesh>(null);
  const inner = useRef<THREE.Mesh>(null);
  const smoothed = useRef({ x: 0, y: 0, t: 0 });

  useFrame((state, delta) => {
    const g = group.current;
    if (!g) return;

    const time = state.clock.elapsedTime;
    const s = smoothed.current;
    // Smooth pointer + scroll so the object glides instead of snapping.
    s.x = THREE.MathUtils.lerp(s.x, state.pointer.x, Math.min(delta * 2.5, 1));
    s.y = THREE.MathUtils.lerp(s.y, state.pointer.y, Math.min(delta * 2.5, 1));
    s.t = THREE.MathUtils.lerp(s.t, scroll.get(), Math.min(delta * 4, 1));
    const t = s.t;

    // Scroll choreography: spin, tilt, drift side to side, and swell mid-page.
    g.rotation.y = time * 0.08 + t * Math.PI * 4 + s.x * 0.3;
    g.rotation.x = Math.sin(t * Math.PI) * 0.7 - s.y * 0.25;
    g.position.x = Math.sin(t * Math.PI * 2) * 2.6;
    g.position.y = Math.sin(t * Math.PI * 3) * 0.7;
    g.position.z = t * 1.8;
    g.scale.setScalar(1 + Math.sin(t * Math.PI) * 0.35);

    if (ringA.current) ringA.current.rotation.z = time * 0.3 + t * Math.PI * 2;
    if (ringB.current) ringB.current.rotation.x = time * -0.22 + t * Math.PI * 3;
    if (ringC.current) ringC.current.rotation.y = time * 0.16 + t * Math.PI;
    if (inner.current) {
      inner.current.rotation.y = time * -0.25;
      inner.current.rotation.z = time * 0.1;
    }
  });

  return (
    <Float speed={1.4} rotationIntensity={0.15} floatIntensity={0.6}>
      <group ref={group}>
        {/* Glass core (the "lens element") */}
        <mesh>
          <sphereGeometry args={[1.05, 64, 64]} />
          <meshPhysicalMaterial
            transmission={1}
            thickness={1.6}
            roughness={0.08}
            ior={1.5}
            clearcoat={1}
            attenuationColor={GOLD_SOFT}
            attenuationDistance={4}
            color="#ffffff"
          />
        </mesh>

        {/* Wireframe aperture core inside the glass */}
        <mesh ref={inner} scale={0.55}>
          <icosahedronGeometry args={[1, 1]} />
          <meshStandardMaterial
            color={GOLD}
            emissive={GOLD}
            emissiveIntensity={0.55}
            wireframe
          />
        </mesh>

        {/* Orbiting gold rings (lens barrel) */}
        <mesh ref={ringA} rotation={[Math.PI / 2.4, 0, 0]}>
          <torusGeometry args={[1.75, 0.028, 24, 160]} />
          <meshStandardMaterial color={GOLD} metalness={1} roughness={0.25} />
        </mesh>
        <mesh ref={ringB} rotation={[0, Math.PI / 3, Math.PI / 5]}>
          <torusGeometry args={[2.15, 0.02, 24, 160]} />
          <meshStandardMaterial color={GOLD_SOFT} metalness={1} roughness={0.3} />
        </mesh>
        <mesh ref={ringC} rotation={[Math.PI / 1.8, Math.PI / 6, 0]}>
          <torusGeometry args={[2.6, 0.012, 24, 160]} />
          <meshStandardMaterial
            color={GOLD}
            metalness={1}
            roughness={0.35}
            transparent
            opacity={0.7}
          />
        </mesh>
      </group>
    </Float>
  );
}

/** Slowly swirling field of gold dust around the object. */
function GoldDust({ scroll }: { scroll: MotionValue<number> }) {
  const points = useRef<THREE.Points>(null);

  const positions = useMemo(() => {
    const count = 420;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      // Shell distribution: keep dust away from the center object.
      const radius = 3.2 + Math.random() * 5.5;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      arr[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta) * 0.7;
      arr[i * 3 + 2] = radius * Math.cos(phi) * 0.6 - 1;
    }
    return arr;
  }, []);

  useFrame((state) => {
    const p = points.current;
    if (!p) return;
    const t = scroll.get();
    p.rotation.y = state.clock.elapsedTime * 0.02 + t * Math.PI;
    p.rotation.x = t * 0.4;
  });

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        color={GOLD_SOFT}
        size={0.035}
        sizeAttenuation
        transparent
        opacity={0.55}
        depthWrite={false}
      />
    </points>
  );
}

export default function HeroScene({ scroll }: { scroll: MotionValue<number> }) {
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, 7], fov: 42 }}
      gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
    >
      <ambientLight intensity={0.35} />
      <pointLight position={[6, 4, 6]} intensity={60} color={GOLD_SOFT} />
      <pointLight position={[-6, -3, 4]} intensity={35} color="#ffffff" />

      <LensObject scroll={scroll} />
      <GoldDust scroll={scroll} />

      {/* Local environment map built from light planes — no network fetch. */}
      <Environment resolution={256}>
        <Lightformer intensity={3} position={[0, 5, -9]} scale={[10, 10, 1]} />
        <Lightformer
          intensity={1.2}
          color={GOLD}
          position={[-5, 1, -1]}
          rotation-y={Math.PI / 2}
          scale={[20, 0.6, 1]}
        />
        <Lightformer
          intensity={2}
          color="#ffffff"
          position={[10, 1, 0]}
          rotation-y={-Math.PI / 2}
          scale={[20, 1, 1]}
        />
      </Environment>
    </Canvas>
  );
}
