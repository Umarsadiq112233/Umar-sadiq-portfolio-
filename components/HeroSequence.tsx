"use client";
import { useEffect, useRef } from "react";

// Scroll-driven frame animation on a transparent canvas.
// The frames are the 96 supplied files, byte for byte (1280x720, already transparent). Do not re-process them.
// They are cached for a year: put replacements in a new folder.
const BASE = "/hero-frames/muse-v1";
const COUNT = 96;
const WIDTH = 1280, HEIGHT = 720;
const url = (i: number) => `${BASE}/frame-${String(i + 1).padStart(4, "0")}.webp`;

export default function HeroSequence() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const posterRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    const track = canvas?.closest<HTMLElement>("[data-hero-track]");
    if (!canvas || !ctx || !track) return;
    // Reduced motion: keep the static poster and download nothing else.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const count = COUNT;
    canvas.width = WIDTH;
    canvas.height = HEIGHT;
    // Frames are transparent: "copy" replaces the previous one in the same single drawImage.
    ctx.globalCompositeOperation = "copy";

    const frames: (HTMLImageElement | undefined)[] = new Array(count);
    let target = 0, current = 0, drawn = -1, raf = 0, last = 0, stopped = false;

    const progress = () => {
      const range = track.offsetHeight - (track.firstElementChild as HTMLElement).offsetHeight;
      // Pinned: play across the pinned distance. Not pinned (short screens): play while it scrolls away.
      const p = range > 100 ? -track.getBoundingClientRect().top / range : window.scrollY / (window.innerHeight * 0.6);
      return Math.min(1, Math.max(0, p));
    };

    // Closest frame that has already arrived, so early scrolling still animates.
    const nearest = (i: number) => {
      for (let d = 0; d < count; d++) {
        if (frames[i - d]) return i - d;
        if (frames[i + d]) return i + d;
      }
      return -1;
    };

    const tick = (now: number) => {
      const dt = last ? Math.min(now - last, 50) : 16.7;
      last = now;
      current += (target - current) * (1 - Math.pow(0.86, dt / 16.7));
      if (Math.abs(target - current) < 0.05) current = target;
      const i = nearest(Math.round(current));
      if (i >= 0 && i !== drawn) {
        ctx.drawImage(frames[i]!, 0, 0);
        // Hide the poster, or it would show through the transparent parts.
        if (drawn < 0 && posterRef.current) posterRef.current.style.opacity = "0";
        drawn = i;
        canvas.dataset.frame = String(i);
      }
      if (current !== target) raf = requestAnimationFrame(tick);
      else { raf = 0; last = 0; }
    };
    const kick = () => { if (!raf) raf = requestAnimationFrame(tick); };
    const onScroll = () => { target = progress() * (count - 1); kick(); };

    // Every 8th frame (and the last) first, then fill the gaps.
    const all = Array.from({ length: count }, (_, i) => i);
    const first = all.filter((i) => i % 8 === 0 || i === count - 1);
    const queue = [...first, ...all.filter((i) => !first.includes(i))];
    const next = () => {
      const i = queue.shift();
      if (i === undefined || stopped) return;
      const img = new Image();
      img.decoding = "async";
      img.src = url(i);
      img.decode().then(() => { frames[i] = img; kick(); }).catch(() => {}).finally(next);
    };

    let started = false, timer = 0;
    const start = () => {
      if (started) return;
      started = true;
      for (let n = 0; n < 4; n++) next();
    };
    const afterLoad = () => { timer = window.setTimeout(start, 200); };
    if (document.readyState === "complete") afterLoad(); else window.addEventListener("load", afterLoad, { once: true });
    window.addEventListener("scroll", start, { passive: true, once: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    target = current = progress() * (count - 1);

    return () => {
      stopped = true;
      clearTimeout(timer);
      cancelAnimationFrame(raf);
      window.removeEventListener("load", afterLoad);
      window.removeEventListener("scroll", start);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // No box, border, background or mask: only the frame's own pixels sit on the page, anchored to the bottom.
  // The 16:9 frame is sized so the person and phone (x 115-1050 of 1280) fill the column; its empty
  // transparent margins may extend past it, so nothing visible is cut off.
  const frame = "pointer-events-none absolute bottom-0 left-1/2 aspect-video w-[min(134cqw,177.78cqh)] max-w-none -translate-x-[45.5%]";
  return (
    <div className="hero-visual relative min-h-[200px] w-full flex-1 lg:h-full">
      <div className="absolute inset-x-0 bottom-0 top-0 [container-type:size] lg:right-10 lg:top-20">
        {/* soft glass circle behind the person, positioned in the frame's own coordinates */}
        <div className={frame} aria-hidden>
          <span className="hero-orb lg:hidden" />
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img ref={posterRef} src={url(0)} alt="Umar Sadiq presenting his mobile app projects on a large smartphone" width={WIDTH} height={HEIGHT} fetchPriority="high" className={frame} />
        <canvas ref={canvasRef} width={WIDTH} height={HEIGHT} aria-hidden className={frame} />
      </div>
    </div>
  );
}
