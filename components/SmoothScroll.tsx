"use client";
import { useEffect, useRef } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function SmoothScroll() {
  const glow = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(pointer: fine)").matches;
    let lenis: Lenis | null = null;
    let tick: ((t: number) => void) | null = null;

    // Touch devices already have native momentum scrolling; Lenis would only add main-thread work.
    if (!reduce && fine) {
      lenis = new Lenis({ duration: 1.15, smoothWheel: true, anchors: { offset: -80 } });
      lenis.on("scroll", ScrollTrigger.update);
      tick = (t) => lenis!.raf(t * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
    }

    let onMove: ((e: PointerEvent) => void) | null = null;
    if (!reduce && fine && glow.current) {
      const el = glow.current;
      gsap.set(el, { xPercent: -50, yPercent: -50, opacity: 0 });
      const qx = gsap.quickTo(el, "x", { duration: 0.6, ease: "power3.out" });
      const qy = gsap.quickTo(el, "y", { duration: 0.6, ease: "power3.out" });
      onMove = (e) => { qx(e.clientX); qy(e.clientY); gsap.to(el, { opacity: 1, duration: 0.4, overwrite: "auto" }); };
      window.addEventListener("pointermove", onMove, { passive: true });
    }

    return () => {
      if (onMove) window.removeEventListener("pointermove", onMove);
      if (tick) gsap.ticker.remove(tick);
      lenis?.destroy();
    };
  }, []);

  return (
    <div
      ref={glow}
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 -z-10 h-80 w-80 rounded-full opacity-0 will-change-transform"
      style={{ background: "radial-gradient(circle, rgba(255,255,255,0.75) 0%, rgba(255,255,255,0.25) 40%, transparent 70%)" }}
    />
  );
}
