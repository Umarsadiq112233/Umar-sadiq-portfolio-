"use client";
import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { webglAvailable } from "./three-utils";

const TechBalls = dynamic(() => import("./TechBalls"), { ssr: false });

// Mounts the 3D canvas only when near the viewport; pauses rendering when off-screen.
export default function TechStack3D() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);
  const [visible, setVisible] = useState(false);
  const [ok, setOk] = useState(true);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (reduce || !webglAvailable()) { setOk(false); return; }
    const el = ref.current!;
    const io = new IntersectionObserver(([e]) => { setVisible(e.isIntersecting); if (e.isIntersecting) setNear(true); }, { rootMargin: "200px" });
    io.observe(el);
    return () => io.disconnect();
  }, [reduce]);

  if (!ok) return null;
  return (
    <div ref={ref} className="glass glass-flat mb-10 h-[340px] w-full rounded-[2.5rem] sm:h-[420px]" aria-label="Floating 3D tech stack">
      {!ready && (
        <div className="absolute inset-0 z-10 grid place-items-center">
          <span className="glass glass-flat chip anim-float">Loading 3D tech stack…</span>
        </div>
      )}
      {near && <TechBalls active={visible} onFail={() => setOk(false)} onReady={() => setReady(true)} />}
    </div>
  );
}
