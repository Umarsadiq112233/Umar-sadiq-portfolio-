"use client";
import { useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Billboard, Environment, Float, Lightformer } from "@react-three/drei";
import * as THREE from "three";
import { stackBalls } from "@/lib-data/data";
import { badgeTexture } from "./three-utils";

function Ball({ name, position, i }: { name: string; position: [number, number, number]; i: number }) {
  const mesh = useRef<THREE.Group>(null!);
  const [hover, setHover] = useState(false);
  const tex = useMemo(() => badgeTexture(name, 256), [name]);
  useFrame((_, dt) => {
    mesh.current.scale.setScalar(THREE.MathUtils.damp(mesh.current.scale.x, hover ? 1.22 : 1, 8, dt));
    mesh.current.rotation.y += dt * 0.4;
  });
  return (
    <Float speed={1.1 + (i % 4) * 0.25} rotationIntensity={0.2} floatIntensity={1.4} position={position}>
      <group ref={mesh} onPointerOver={(e) => { e.stopPropagation(); setHover(true); document.body.style.cursor = "pointer"; }} onPointerOut={() => { setHover(false); document.body.style.cursor = ""; }}>
        <mesh>
          <sphereGeometry args={[0.78, 48, 48]} />
          <meshPhysicalMaterial color="#eef1f5" roughness={0.05} metalness={0.1} clearcoat={1} clearcoatRoughness={0.04} transparent opacity={0.5} envMapIntensity={1.5} />
        </mesh>
      </group>
      <Billboard>
        <mesh position={[0, 0, 0.8]}>
          <planeGeometry args={[1.1, 1.1]} />
          <meshBasicMaterial map={tex} transparent toneMapped={false} depthWrite={false} />
        </mesh>
      </Billboard>
    </Float>
  );
}

function Rig({ children }: { children: React.ReactNode }) {
  const g = useRef<THREE.Group>(null!);
  useFrame((s, dt) => {
    g.current.rotation.y = THREE.MathUtils.damp(g.current.rotation.y, s.pointer.x * 0.35, 3, dt);
    g.current.rotation.x = THREE.MathUtils.damp(g.current.rotation.x, -s.pointer.y * 0.2, 3, dt);
  });
  return <group ref={g}>{children}</group>;
}

export default function TechBalls({ active, onFail, onReady }: { active: boolean; onFail: () => void; onReady: () => void }) {
  const positions = useMemo(() => {
    const cols = 6;
    return stackBalls.map((_, i) => {
      const r = Math.floor(i / cols), c = i % cols;
      const x = (c - (cols - 1) / 2) * 2.35 + (r % 2 ? 0.6 : -0.3);
      const y = (0.5 - r) * 2.2 + Math.sin(i * 1.7) * 0.25;
      return [x, y, Math.cos(i * 2.1) * 0.8] as [number, number, number];
    });
  }, []);
  return (
    <Canvas
      frameloop={active ? "always" : "never"}
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 8.5], fov: 40 }}
      gl={{ antialias: true, alpha: true }}
      onCreated={({ gl }) => { gl.domElement.addEventListener("webglcontextlost", onFail); onReady(); }}
      aria-hidden
    >
      <ambientLight intensity={1} />
      <directionalLight position={[3, 5, 5]} intensity={1.4} />
      <Environment resolution={128}>
        <Lightformer form="rect" intensity={2.2} position={[0, 5, -4]} scale={[12, 4, 1]} />
        <Lightformer form="rect" intensity={1.4} position={[-5, 1, 3]} scale={[3, 8, 1]} />
        <Lightformer form="rect" intensity={1.4} position={[5, 1, 3]} scale={[3, 8, 1]} />
      </Environment>
      <Rig>
        {stackBalls.map((n, i) => <Ball key={n} name={n} position={positions[i]} i={i} />)}
      </Rig>
    </Canvas>
  );
}
