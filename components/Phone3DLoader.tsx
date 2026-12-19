"use client";
import { useEffect, useState, type ComponentType } from "react";
import { useReducedMotion } from "framer-motion";
import Phone3D from "./Phone3D";
import { webglAvailable } from "./webgl";

type SceneProps = { onFail: () => void; onReady: () => void };

// CSS phone renders first (fast LCP). The real WebGL scene swaps in when idle,
// and we fall back to the CSS phone if WebGL is missing, slow or its context is lost.
export default function Phone3DLoader() {
  const reduce = useReducedMotion();
  const [mode, setMode] = useState<"css" | "3d">("css");
  const [ready, setReady] = useState(false);
  const [HeroScene, setScene] = useState<ComponentType<SceneProps> | null>(null);

  useEffect(() => {
    // Mobile / touch / small screens keep the lightweight CSS phone (no WebGL, no three.js download).
    const desktop = window.matchMedia("(pointer: fine) and (min-width: 1024px)").matches;
    if (reduce || !desktop || !webglAvailable()) return;
    let started = false;
    let timer = 0;
    const start = () => {
      if (started) return;
      started = true;
      cleanup();
      const run = () => { setMode("3d"); import("./HeroScene").then((m) => setScene(() => m.default)).catch(() => setMode("css")); };
      if ("requestIdleCallback" in window) window.requestIdleCallback(run, { timeout: 1500 }); else run();
    };
    const events = ["pointerdown", "pointermove", "keydown", "wheel", "touchstart"] as const;
    const cleanup = () => { clearTimeout(timer); events.forEach((e) => window.removeEventListener(e, start)); };
    const arm = () => {
      events.forEach((e) => window.addEventListener(e, start, { passive: true, once: true }));
      timer = window.setTimeout(start, 6000);
    };
    if (document.readyState === "complete") arm(); else window.addEventListener("load", arm, { once: true });
    return () => { cleanup(); window.removeEventListener("load", arm); };
  }, [reduce]);

  return (
    <div className="relative mx-auto h-[460px] w-full max-w-[560px] sm:h-[560px]">
      {(mode === "css" || !ready) && (
        <div className={`absolute inset-0 grid place-items-center ${mode === "3d" ? "pointer-events-none" : ""}`}>
          <Phone3D />
          {mode === "3d" && <span className="glass glass-flat chip anim-float absolute bottom-2">Loading 3D…</span>}
        </div>
      )}
      {mode === "css" || !HeroScene ? null : (
        <div className="absolute inset-0 cursor-grab touch-pan-y active:cursor-grabbing">
          <HeroScene onFail={() => setMode("css")} onReady={() => setReady(true)} />
        </div>
      )}
    </div>
  );
}
