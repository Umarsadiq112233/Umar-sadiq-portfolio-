"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { stats } from "@/lib-data/data";
import Reveal from "./Reveal";
import Tilt from "./Tilt";

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    gsap.registerPlugin(ScrollTrigger);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { el.textContent = String(value); return; }
    const o = { v: 0 };
    const t = gsap.to(o, {
      v: value, duration: 1.8, ease: "power2.out",
      onUpdate: () => { el.textContent = String(Math.round(o.v)); },
      scrollTrigger: { trigger: el, start: "top 90%", once: true },
    });
    return () => { t.scrollTrigger?.kill(); t.kill(); };
  }, [value]);
  return <><span ref={ref}>0</span>{suffix}</>;
}

export default function Stats() {
  return (
    <section aria-label="Highlights" className="w-full px-[clamp(1rem,4vw,4rem)] py-10">
      <div className="grid gap-5 sm:grid-cols-3">
        {stats.map((s, i) => (
          <Reveal key={s.label} delay={i * 0.1}>
            <Tilt max={6}>
              <div className="glass glass-hover rounded-[2rem] p-8 text-center">
                <p className="heading-gloss text-6xl font-extrabold"><Counter value={s.value} suffix={s.suffix} /></p>
                <p className="mt-2 font-medium text-[#565d69]">{s.label}</p>
              </div>
            </Tilt>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
