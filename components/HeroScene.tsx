"use client";
import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { ContactShadows, Environment, Float, Lightformer, PerformanceMonitor, PresentationControls, RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import { badgeTexture, screenTexture } from "./three-utils";

const glass = { color: "#eef1f5", roughness: 0.06, metalness: 0.1, clearcoat: 1, clearcoatRoughness: 0.05, transparent: true, opacity: 0.55, envMapIntensity: 1.4 } as const;

function Phone({ pointer }: { pointer: React.MutableRefObject<{ x: number; y: number }> }) {
  const group = useRef<THREE.Group>(null!);
  const tex = useMemo(() => screenTexture(), []);
  useFrame((s, dt) => {
    const t = s.clock.elapsedTime;
    const g = group.current;
    const ty = Math.sin(t * 0.45) * 0.5 + pointer.current.x * 0.45;
    const tx = pointer.current.y * -0.25 + Math.sin(t * 0.3) * 0.05;
    g.rotation.y = THREE.MathUtils.damp(g.rotation.y, ty, 3, dt);
    g.rotation.x = THREE.MathUtils.damp(g.rotation.x, tx, 3, dt);
  });
  return (
    <group ref={group}>
      <RoundedBox args={[1.6, 3.2, 0.24]} radius={0.22} smoothness={6}>
        <meshPhysicalMaterial {...glass} />
      </RoundedBox>
      <mesh position={[0, 0, 0.125]}>
        <planeGeometry args={[1.46, 3.02]} />
        <meshBasicMaterial map={tex} transparent toneMapped={false} />
      </mesh>
      <mesh position={[0, 0, -0.125]} rotation={[0, Math.PI, 0]}>
        <planeGeometry args={[1.2, 2.6]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={0.12} />
      </mesh>
    </group>
  );
}

const icons: { t: string; p: [number, number, number]; s: number }[] = [
  { t: "Flutter", p: [-1.7, 1.1, 0.8], s: 0.7 },
  { t: "Firebase", p: [1.7, 1.4, 0.4], s: 0.72 },
  { t: "Supabase", p: [-1.9, -0.6, 0.3], s: 0.7 },
  { t: "Node.js", p: [1.9, -0.4, 0.9], s: 0.7 },
  { t: "iOS", p: [-1.3, -1.9, 1.0], s: 0.62 },
  { t: "Android", p: [1.3, -1.9, 0.6], s: 0.66 },
];

function Icon({ t, p, s, i }: { t: string; p: [number, number, number]; s: number; i: number }) {
  const tex = useMemo(() => badgeTexture(t, 256), [t]);
  return (
    <Float speed={1.2 + i * 0.15} rotationIntensity={0.4} floatIntensity={1.1} position={p}>
      <RoundedBox args={[s, s, 0.2]} radius={0.16} smoothness={5}>
        <meshPhysicalMaterial {...glass} opacity={0.6} />
      </RoundedBox>
      <mesh position={[0, 0, 0.11]}>
        <planeGeometry args={[s * 0.92, s * 0.92]} />
        <meshBasicMaterial map={tex} transparent toneMapped={false} />
      </mesh>
    </Float>
  );
}

export default function HeroScene({ onFail, onReady }: { onFail: () => void; onReady: () => void }) {
  const pointer = useRef({ x: 0, y: 0 });
  const slow = useRef(0);

  useEffect(() => {
    const move = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      pointer.current.x = (e.clientX / window.innerWidth - 0.5) * 2;
      pointer.current.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, []);

  return (
    <Canvas
      dpr={[1, 1.6]}
      camera={{ position: [0, 0, 11], fov: 36 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      onCreated={({ gl }) => { gl.domElement.addEventListener("webglcontextlost", onFail); onReady(); }}
      aria-hidden
    >
      <PerformanceMonitor flipflops={3} onDecline={() => { if (++slow.current > 2) onFail(); }} />
      <ambientLight intensity={0.9} />
      <directionalLight position={[3, 5, 4]} intensity={1.6} />
      <Environment resolution={128}>
        <Lightformer form="rect" intensity={2.2} position={[0, 5, -4]} scale={[12, 4, 1]} />
        <Lightformer form="rect" intensity={1.4} position={[-5, 1, 3]} scale={[3, 8, 1]} />
        <Lightformer form="rect" intensity={1.4} position={[5, 1, 3]} scale={[3, 8, 1]} />
        <Lightformer form="ring" intensity={1.5} position={[0, 0, 6]} scale={4} />
      </Environment>
      <PresentationControls global speed={1.4} polar={[-0.15, 0.15]} azimuth={[-0.6, 0.6]} snap>
        <Float speed={1.4} rotationIntensity={0.15} floatIntensity={0.9}>
          <Phone pointer={pointer} />
        </Float>
        {icons.map((ic, i) => <Icon key={ic.t} {...ic} i={i} />)}
      </PresentationControls>
      <ContactShadows position={[0, -2.6, 0]} opacity={0.3} scale={9} blur={2.8} far={4} color="#59606c" />
    </Canvas>
  );
}
