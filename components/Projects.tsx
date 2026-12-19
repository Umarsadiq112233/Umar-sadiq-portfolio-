"use client";
import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import type { PointerEvent } from "react";
import { ExternalLink, ChevronDown, ChevronUp } from "lucide-react";
import { projects, INITIAL_PROJECTS, type Project } from "@/lib-data/data";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

function Card({ p }: { p: Project }) {
  const reduce = useReducedMotion();
  const nx = useMotionValue(0.5);
  const ny = useMotionValue(0.5);
  const px = useMotionValue(-300);
  const py = useMotionValue(-300);
  const sx = useSpring(nx, { stiffness: 160, damping: 18 });
  const sy = useSpring(ny, { stiffness: 160, damping: 18 });
  const rotateY = useTransform(sx, [0, 1], [-9, 9]);
  const rotateX = useTransform(sy, [0, 1], [9, -9]);
  const imgX = useTransform(sx, [0, 1], [14, -14]);
  const imgY = useTransform(sy, [0, 1], [10, -10]);
  const glowX = useTransform(px, (v) => v - 140);
  const glowY = useTransform(py, (v) => v - 140);

  const move = (e: PointerEvent<HTMLDivElement>) => {
    if (reduce || e.pointerType === "touch") return;
    const r = e.currentTarget.getBoundingClientRect();
    nx.set((e.clientX - r.left) / r.width);
    ny.set((e.clientY - r.top) / r.height);
    px.set(e.clientX - r.left);
    py.set(e.clientY - r.top);
  };
  const leave = () => { nx.set(0.5); ny.set(0.5); px.set(-300); py.set(-300); };

  const body = (
    <motion.div
      onPointerMove={move}
      onPointerLeave={leave}
      style={{ rotateX, rotateY, transformPerspective: 1000 }}
      className="glass glass-hover flex h-full flex-col rounded-[2rem] p-3 will-change-transform"
    >
      <motion.span
        aria-hidden
        className="pointer-events-none absolute left-0 top-0 z-[2] h-[280px] w-[280px] rounded-full"
        style={{ x: glowX, y: glowY, background: "radial-gradient(circle, rgba(255,255,255,0.85), rgba(255,255,255,0.3) 45%, transparent 70%)" }}
      />
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[1.5rem] bg-gradient-to-br from-white to-slate-300">
        <motion.div className="absolute -inset-3" style={{ x: imgX, y: imgY }}>
          <Image
            src={p.image}
            alt={`${p.title} app preview`}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover object-top"
            loading="lazy"
          />
        </motion.div>
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(130deg,rgba(255,255,255,0.35),transparent_45%)]" />
      </div>
      <div className="flex flex-1 flex-col p-3 pt-4">
        <h3 className="flex items-center justify-between gap-2 text-xl font-bold">
          {p.title}
          {p.link && <ExternalLink className="h-4 w-4 shrink-0 text-[#565d69]" aria-hidden />}
        </h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-[#565d69]">{p.description}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {p.tags.map((t) => <span key={t} className="glass glass-flat chip !px-3 !py-1 text-xs">{t}</span>)}
        </div>
      </div>
    </motion.div>
  );
  return p.link ? (
    <a href={p.link} target="_blank" rel="noopener noreferrer" aria-label={`${p.title} on GitHub`} className="block h-full rounded-[2rem]">{body}</a>
  ) : body;
}

const grid = "grid gap-6 sm:grid-cols-2 lg:grid-cols-3";

export default function Projects() {
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(false);
  const first = projects.slice(0, INITIAL_PROJECTS);
  const rest = projects.slice(INITIAL_PROJECTS);

  return (
    <section id="projects" className="w-full px-[clamp(1rem,4vw,4rem)] py-24">
      <SectionHeading eyebrow="Projects" title="Selected work" />
      <div className={grid}>
        {first.map((p, i) => (
          <Reveal key={p.title} delay={(i % 3) * 0.08} className="h-full">
            <Card p={p} />
          </Reveal>
        ))}
      </div>

      <AnimatePresence initial={false}>
        {open && (
          <div id="more-projects" className={`${grid} mt-6`}>
            {rest.map((p, i) => (
              <motion.div
                key={p.title}
                className="h-full"
                initial={reduce ? false : { opacity: 0, y: 40, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 20, transition: { duration: 0.2 } }}
                transition={{ duration: 0.55, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              >
                <Card p={p} />
              </motion.div>
            ))}
          </div>
        )}
      </AnimatePresence>

      {rest.length > 0 && (
        <div className="mt-10 flex justify-center">
          <button
            type="button"
            aria-expanded={open}
            aria-controls="more-projects"
            onClick={() => setOpen((o) => !o)}
            className="btn btn-strong glass glass-hover"
          >
            {open ? <>View Less <ChevronUp className="h-4 w-4" /></> : <>View More <ChevronDown className="h-4 w-4" /></>}
          </button>
        </div>
      )}
    </section>
  );
}
