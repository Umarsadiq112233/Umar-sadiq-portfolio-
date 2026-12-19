"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Apple } from "lucide-react";
import { profile } from "@/lib-data/data";
import Phone3DLoader from "./Phone3DLoader";
import BrandIcon from "./BrandIcon";
import SocialLinks from "./SocialLinks";

const chips = [
  { t: "Flutter", c: "-left-4 top-6", d: "0s" },
  { t: "Firebase", c: "-right-6 top-16", d: "-1.5s" },
  { t: "Supabase", c: "-left-8 bottom-24", d: "-3s" },
  { t: "Node.js", c: "right-2 -bottom-2", d: "-4.5s" },
];

export default function Hero() {
  const reduce = useReducedMotion();
  const words = profile.name.split(" ");
  const h1 = useRef<HTMLHeadingElement>(null);
  const [idx, setIdx] = useState(0);
  const rotating = ["Android", "iOS", "Flutter"];

  useEffect(() => {
    const els = h1.current?.querySelectorAll<HTMLElement>("[data-word]");
    if (!els) return;
    if (reduce) { gsap.set(els, { opacity: 1, yPercent: 0, rotate: 0, y: 0 }); return; }
    const t = gsap.to(els, { y: 0, yPercent: 0, rotate: 0, opacity: 1, duration: 1.1, ease: "power4.out", stagger: 0.16, delay: 0 });
    return () => { t.kill(); };
  }, [reduce]);

  useEffect(() => {
    if (reduce) return;
    const id = setInterval(() => setIdx((i) => (i + 1) % rotating.length), 2200);
    return () => clearInterval(id);
  }, [reduce, rotating.length]);
  const fade = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] as const },
  });

  return (
    <section id="home" className="relative grid min-h-screen w-full items-center gap-10 px-[clamp(1rem,4vw,4rem)] pb-16 pt-32 xl:grid-cols-[1.15fr_0.9fr_0.85fr]">
      <div className="text-center xl:text-left">
        <h1 ref={h1} aria-label={`${profile.name} - ${profile.title}`} className="text-6xl font-extrabold leading-[1.02] tracking-tight sm:text-7xl">
          <span className="text-shine pb-2" aria-hidden>
            {words.map((w, i) => (
              <span key={i} className="mr-[0.22em] inline-block overflow-hidden pb-[0.1em] align-bottom">
                <span data-word className="heading-gloss inline-block" style={{ transform: "translateY(115%) rotate(4deg)", opacity: 0 }}>{w}</span>
              </span>
            ))}
          </span>
          <span className="sr-only"> {profile.name} - {profile.title}</span>
        </h1>

        <motion.div
          initial={reduce ? false : { opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.9, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mt-4"
        >
          <p className="glass glass-flat inline-block rounded-full px-5 py-2 text-lg font-semibold text-[#2a2e35] sm:text-xl">
            <span className="text-shine">{profile.title}</span>
          </p>
        </motion.div>

        <motion.p {...fade(1.0)} className="mt-5 flex items-center justify-center gap-2 text-lg font-medium text-[#565d69] xl:justify-start" style={{ perspective: 600 }}>
          <span>I build</span>
          <span className="relative inline-block h-8 w-[5.4rem] text-left">
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={rotating[idx]}
                initial={reduce ? false : { rotateX: -90, opacity: 0 }}
                animate={{ rotateX: 0, opacity: 1 }}
                exit={{ rotateX: 90, opacity: 0 }}
                transition={{ duration: 0.35 }}
                className="heading-gloss absolute inset-0 font-bold"
              >
                {rotating[idx]}
              </motion.span>
            </AnimatePresence>
          </span>
          <span>apps</span>
        </motion.p>

        <motion.p {...fade(1.1)} className="mx-auto mt-6 max-w-xl text-base lg:text-lg leading-relaxed text-[#565d69] xl:mx-0">
          {profile.bio1}
        </motion.p>

        <motion.div {...fade(1.3)} className="mt-8 flex flex-wrap justify-center gap-3 xl:justify-start">
          <a href="#contact" className="btn btn-strong glass glass-hover">Hire Me <ArrowRight className="h-4 w-4" /></a>
          <a href="#projects" className="btn glass glass-hover">View Projects</a>
        </motion.div>

        <motion.div {...fade(1.45)} className="mt-6 flex justify-center xl:justify-start"><SocialLinks /></motion.div>
      </div>

      <motion.div {...fade(0.5)} className="order-last xl:order-none">
        <Phone3DLoader />
      </motion.div>

      <motion.div {...fade(0.7)} className="relative mx-auto w-full max-w-[340px]">
        <div className="anim-float-slow relative mx-auto aspect-square w-[240px] sm:w-[280px]">
          <div className="anim-spin absolute -inset-3 rounded-full bg-[conic-gradient(from_0deg,rgba(255,255,255,0.1),rgba(255,255,255,1),rgba(160,170,185,0.5),rgba(255,255,255,0.1))]" />
          <div className="glass glass-flat absolute -inset-1 rounded-full" />
          <div className="absolute inset-2 overflow-hidden rounded-full border-4 border-white/90 shadow-lg">
            <Image src={profile.photo} alt="Umar Sadiq Flutter Developer portrait" width={280} height={280} priority sizes="280px" className="h-full w-full scale-[1.12] object-cover" />
            <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(130deg,rgba(255,255,255,0.45),transparent_40%)]" />
          </div>
          {chips.map((c) => (
            <div key={c.t} className={`absolute ${c.c}`}>
              <div className="anim-float" style={{ animationDelay: c.d }}>
                <span className="glass glass-hover chip"><BrandIcon name={c.t} className="h-4 w-4" />{c.t}</span>
              </div>
            </div>
          ))}
        </div>
        <div className="anim-float mt-8 flex justify-center" style={{ animationDelay: "-2s" }}>
          <div className="glass glass-hover flex items-center gap-3 rounded-full py-2.5 pl-3 pr-6">
            <span className="grid h-10 w-10 place-items-center rounded-full bg-white/80"><Apple className="h-5 w-5" /></span>
            <span className="text-left leading-tight">
              <span className="block text-sm font-bold">{profile.publishedApp}</span>
              <span className="block text-xs text-[#565d69]">Published on App Store</span>
            </span>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
