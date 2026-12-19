"use client";
import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";
import Phone3D from "./Phone3D";
import { webglAvailable } from "./three-utils";

const HeroScene = dynamic(() => import("./HeroScene"), { ssr: false });

// CSS phone renders first (fast LCP). The real WebGL scene swaps in when idle,
// and we fall back to the CSS phone if WebGL is missing, slow or its context is lost.
export default function Phone3DLoader() {
  const reduce = useReducedMotion();
  const [mode, setMode] = useState<"css" | "3d">("css");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (reduce || !webglAvailable()) return;
    let t = 0;
    const go = () => { t = window.setTimeout(() => setMode("3d"), 300); };
    if (document.readyState === "complete") go(); else window.addEventListener("load", go, { once: true });
    return () => { clearTimeout(t); window.removeEventListener("load", go); };
  }, [reduce]);

  return (
    <div className="relative mx-auto h-[460px] w-full max-w-[560px] sm:h-[560px]">
      {(mode === "css" || !ready) && (
        <div className={`absolute inset-0 grid place-items-center ${mode === "3d" ? "pointer-events-none" : ""}`}>
          <Phone3D />
          {mode === "3d" && <span className="glass glass-flat chip anim-float absolute bottom-2">Loading 3D…</span>}
        </div>
      )}
      {mode === "css" ? null : (
        <div className="absolute inset-0 cursor-grab touch-pan-y active:cursor-grabbing">
          <HeroScene onFail={() => setMode("css")} onReady={() => setReady(true)} />
        </div>
      )}
    </div>
  );
}
