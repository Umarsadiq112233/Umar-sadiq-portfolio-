"use client";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { experience } from "@/lib-data/data";
import SectionHeading from "./SectionHeading";
import Tilt from "./Tilt";

export default function Experience() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 55%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 90, damping: 28 });

  return (
    <section id="experience" className="w-full px-[clamp(1rem,4vw,4rem)] py-24">
      <SectionHeading eyebrow="Experience" title="Where I've worked" />
      <div ref={ref} className="relative mx-auto max-w-6xl">
        <span className="absolute bottom-0 left-4 top-0 w-[3px] rounded bg-white/70 md:left-1/2 md:-translate-x-1/2" aria-hidden />
        <motion.span
          className="absolute bottom-0 left-4 top-0 w-[3px] origin-top rounded bg-gradient-to-b from-[#9aa2af] to-[#565d69] md:left-1/2 md:-translate-x-1/2"
          style={{ scaleY: reduce ? 1 : scaleY }}
          aria-hidden
        />
        <div className="space-y-10">
          {experience.map((e, i) => {
            const left = i % 2 === 0;
            return (
              <div key={e.title + e.company} className="relative pl-12 md:grid md:grid-cols-2 md:pl-0">
                <span className="glass glass-flat absolute left-4 top-8 h-6 w-6 -translate-x-1/2 rounded-full md:left-1/2" aria-hidden />
                <motion.div
                  className={left ? "md:pr-14" : "md:col-start-2 md:pl-14"}
                  initial={reduce ? false : { opacity: 0, x: left ? -70 : 70 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                >
                  <Tilt max={5}>
                    <div className="glass glass-hover rounded-[2rem] p-8">
                      <span className="glass glass-flat chip text-xs">{e.period}</span>
                      <h3 className="mt-4 text-2xl font-bold">{e.title}</h3>
                      <p className="mt-1 font-medium text-[#3b4048]">{e.company}</p>
                    </div>
                  </Tilt>
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
