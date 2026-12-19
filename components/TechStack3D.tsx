"use client";
import { useEffect, useRef, useState, type ComponentType } from "react";
import { useReducedMotion } from "framer-motion";
import { webglAvailable } from "./webgl";

type BallsProps = { active: boolean; onFail: () => void; onReady: () => void };

// Mounts the 3D canvas only when near the viewport; pauses rendering when off-screen.
export default function TechStack3D() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);
  const [visible, setVisible] = useState(false);
  const [ok, setOk] = useState(true);
  const [ready, setReady] = useState(false);
  const [TechBalls, setBalls] = useState<ComponentType<BallsProps> | null>(null);

  useEffect(() => {
    if (reduce || !webglAvailable() || !window.matchMedia("(pointer: fine) and (min-width: 768px)").matches) { setOk(false); return; }
    const el = ref.current!;
    const io = new IntersectionObserver(([e]) => { setVisible(e.isIntersecting); if (e.isIntersecting) setNear(true); }, { rootMargin: "200px" });
    io.observe(el);
    return () => io.disconnect();
  }, [reduce]);

  useEffect(() => {
    if (!near || TechBalls) return;
    import("./TechBalls").then((m) => setBalls(() => m.default)).catch(() => setOk(false));
  }, [near, TechBalls]);

  if (!ok) return null;
  return (
    <div ref={ref} className="glass glass-flat mb-10 h-[340px] w-full rounded-[2.5rem] sm:h-[420px]" aria-label="Floating 3D tech stack">
      {!ready && (
        <div className="absolute inset-0 z-10 grid place-items-center">
          <span className="glass glass-flat chip anim-float">Loading 3D tech stack…</span>
        </div>
      )}
      {near && TechBalls && <TechBalls active={visible} onFail={() => setOk(false)} onReady={() => setReady(true)} />}
    </div>
  );
}
