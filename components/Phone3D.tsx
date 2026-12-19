"use client";
import { motion, useReducedMotion, useSpring } from "framer-motion";
import { Dumbbell, Flame, Database, Code2, Smartphone, Zap, Activity, Timer, User } from "lucide-react";
import { useEffect } from "react";

const icons = [
  { I: Dumbbell, pos: "left-[-18%] top-[8%]", d: "0s", z: 70 },
  { I: Flame, pos: "right-[-20%] top-[16%]", d: "-1.5s", z: 90 },
  { I: Database, pos: "left-[-26%] top-[46%]", d: "-3s", z: 50 },
  { I: Code2, pos: "right-[-24%] top-[50%]", d: "-4.5s", z: 80 },
  { I: Smartphone, pos: "left-[-10%] bottom-[6%]", d: "-2s", z: 100 },
  { I: Zap, pos: "right-[-12%] bottom-[8%]", d: "-5.5s", z: 60 },
];

const SLABS = [-12, -8, -4, 0, 4, 8, 12];

export default function Phone3D() {
  const reduce = useReducedMotion();
  const rx = useSpring(0, { stiffness: 90, damping: 18 });
  const ry = useSpring(0, { stiffness: 90, damping: 18 });

  useEffect(() => {
    if (reduce) return;
    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      ry.set((e.clientX / window.innerWidth - 0.5) * 30);
      rx.set(-(e.clientY / window.innerHeight - 0.5) * 22);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [reduce, rx, ry]);

  return (
    <div className="relative mx-auto h-[440px] w-[280px] sm:h-[500px] sm:w-[310px]" style={{ perspective: 1300 }} aria-hidden>
      <div className="anim-glow absolute left-1/2 top-1/2 h-[120%] w-[140%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.95),rgba(200,208,220,0.35)_50%,transparent_70%)]" />
      <motion.div className="absolute inset-0" style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }}>
        <div className="anim-sway absolute inset-0" style={{ transformStyle: "preserve-3d" }}>
          {/* body thickness */}
          {SLABS.map((z) => (
            <div
              key={z}
              className="absolute inset-0 rounded-[2.6rem]"
              style={{
                transform: `translateZ(${z}px)`,
                background: "linear-gradient(135deg, rgba(255,255,255,0.55), rgba(190,198,210,0.35))",
                border: "1.5px solid rgba(255,255,255,0.85)",
                boxShadow: z === 0 ? "0 30px 60px rgba(90,100,120,0.25)" : undefined,
              }}
            />
          ))}
          {/* front screen */}
          <div
            className="absolute inset-[9px] overflow-hidden rounded-[2.2rem] border border-white/90"
            style={{
              transform: "translateZ(13px)",
              background: "linear-gradient(160deg, #fbfbfd, #e4e8ee 60%, #f3f4f7)",
              boxShadow: "inset 0 0 30px rgba(255,255,255,0.9)",
            }}
          >
            <div className="mx-auto mt-2.5 h-5 w-24 rounded-full bg-[#2a2e35]/85" />
            <div className="px-4 pt-4">
              <p className="text-[11px] font-medium text-[#565d69]">Welcome back</p>
              <p className="text-lg font-bold text-[#2a2e35]">Bull Fitness</p>
              <div className="relative mx-auto my-5 grid h-32 w-32 place-items-center">
                <svg viewBox="0 0 100 100" className="absolute inset-0 -rotate-90">
                  <circle cx="50" cy="50" r="42" fill="none" stroke="#d6dbe3" strokeWidth="9" />
                  <circle cx="50" cy="50" r="42" fill="none" stroke="#6b7480" strokeWidth="9" strokeLinecap="round" strokeDasharray="190 264" />
                </svg>
                <Dumbbell className="h-9 w-9 text-[#3b4048]" />
              </div>
              <div className="grid grid-cols-3 gap-2">
                {[Activity, Timer, User].map((I, i) => (
                  <div key={i} className="grid h-14 place-items-center rounded-2xl border border-white bg-white/70 shadow-sm">
                    <I className="h-5 w-5 text-[#3b4048]" />
                  </div>
                ))}
              </div>
              <div className="mt-3 h-11 rounded-full border border-white bg-gradient-to-b from-white to-[#dfe3ea] text-center text-sm font-semibold leading-[2.75rem] text-[#2a2e35] shadow">
                Start Workout
              </div>
            </div>
            {/* glass reflection */}
            <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(115deg,rgba(255,255,255,0.7)_0%,rgba(255,255,255,0)_38%)]" />
          </div>
          {/* floating app icons */}
          {icons.map(({ I, pos, d, z }, i) => (
            <div key={i} className={`absolute ${pos}`} style={{ transform: `translateZ(${z}px)`, transformStyle: "preserve-3d" }}>
              <div className="anim-float" style={{ animationDelay: d, animationDuration: `${5 + (i % 3)}s` }}>
                <div className="glass glass-flat grid h-14 w-14 place-items-center rounded-[1.1rem] sm:h-16 sm:w-16">
                  <I className="h-6 w-6 text-[#3b4048] sm:h-7 sm:w-7" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
