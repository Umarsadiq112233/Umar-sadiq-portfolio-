"use client";
import { useEffect, useRef } from "react";
import { stackBalls } from "@/lib-data/data";
import BrandIcon from "./BrandIcon";

// Glossy glass bubbles that drift around the card and bounce off its walls and each other.
// Plain DOM + transforms (no WebGL); the loop runs only while the card is on screen.
const SIZES = [1.18, 0.92, 0.88, 1.06, 0.9, 1, 1.12, 0.9, 0.88, 1.04, 0.94, 0.98];

export default function TechBubbles() {
  const box = useRef<HTMLDivElement>(null);
  const items = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const el = box.current!;
    const nodes = items.current.filter(Boolean) as HTMLDivElement[];
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    type B = { x: number; y: number; vx: number; vy: number; r: number };
    let balls: B[] = [];
    let W = 0, H = 0;

    // even grid start so nothing overlaps; bubble size follows the card width
    const layout = () => {
      W = el.clientWidth; H = el.clientHeight;
      const cols = W < 640 ? 3 : 6, rows = Math.ceil(nodes.length / cols);
      const base = Math.min(W / cols, H / rows) * (W < 640 ? 0.78 : 0.66);
      balls = nodes.map((n, i) => {
        const r = (base * SIZES[i % SIZES.length]) / 2;
        const c = i % cols, row = Math.floor(i / cols);
        const old = balls[i];
        const x = old ? Math.min(Math.max(old.x, r), W - r) : ((c + 0.5) / cols) * W + (row % 2 ? 12 : -12);
        const y = old ? Math.min(Math.max(old.y, r), H - r) : ((row + 0.5) / rows) * H;
        const a = i * 2.39996, speed = 12 + (i % 4) * 4; // px per second, slow calm drift
        n.style.width = n.style.height = `${r * 2}px`;
        return { x, y, r, vx: old?.vx ?? Math.cos(a) * speed, vy: old?.vy ?? Math.sin(a) * speed };
      });
      draw();
    };
    const draw = () => balls.forEach((b, i) => { nodes[i].style.transform = `translate3d(${b.x - b.r}px, ${b.y - b.r}px, 0)`; });

    const step = (dt: number) => {
      for (const b of balls) {
        b.x += b.vx * dt; b.y += b.vy * dt;
        if (b.x < b.r) { b.x = b.r; b.vx = Math.abs(b.vx); }
        if (b.x > W - b.r) { b.x = W - b.r; b.vx = -Math.abs(b.vx); }
        if (b.y < b.r) { b.y = b.r; b.vy = Math.abs(b.vy); }
        if (b.y > H - b.r) { b.y = H - b.r; b.vy = -Math.abs(b.vy); }
      }
      // soft elastic collisions between bubbles
      for (let i = 0; i < balls.length; i++) for (let j = i + 1; j < balls.length; j++) {
        const a = balls[i], b = balls[j];
        const dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || 1, min = a.r + b.r + 6;
        if (d >= min) continue;
        const nx = dx / d, ny = dy / d, push = (min - d) / 2;
        a.x -= nx * push; a.y -= ny * push; b.x += nx * push; b.y += ny * push;
        const rel = (b.vx - a.vx) * nx + (b.vy - a.vy) * ny;
        if (rel < 0) { a.vx += rel * nx; a.vy += rel * ny; b.vx -= rel * nx; b.vy -= rel * ny; }
      }
      draw();
    };

    layout();
    const ro = new ResizeObserver(layout);
    ro.observe(el);
    if (reduce) return () => ro.disconnect();

    let raf = 0, last = 0, on = false;
    const tick = (t: number) => {
      step(Math.min((t - last) / 1000, 0.05)); last = t;
      raf = requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !on) { on = true; last = performance.now(); raf = requestAnimationFrame(tick); }
      else if (!e.isIntersecting && on) { on = false; cancelAnimationFrame(raf); }
    });
    io.observe(el);
    return () => { ro.disconnect(); io.disconnect(); cancelAnimationFrame(raf); };
  }, []);

  return (
    <div ref={box} className="panel frost relative h-[380px] w-full sm:h-[420px]" role="list" aria-label="Tech stack">
      {stackBalls.map((name, i) => (
        <div key={name} ref={(n) => { items.current[i] = n; }} className="tech-bubble" role="listitem">
          <BrandIcon name={name} className="tech-bubble-icon" />
          <span>{name}</span>
        </div>
      ))}
    </div>
  );
}
