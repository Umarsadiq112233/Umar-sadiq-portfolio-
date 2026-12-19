"use client";
import { motion, useScroll, useSpring } from "framer-motion";
import { ArrowUp } from "lucide-react";
import { profile } from "@/lib-data/data";
import SocialLinks from "./SocialLinks";

export default function Footer() {
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 28 });
  return (
    <footer className="w-full px-[clamp(1rem,4vw,4rem)] pb-8 pt-10">
      <div className="glass glass-flat flex flex-wrap items-center justify-between gap-4 rounded-[2rem] px-6 py-5">
        <p className="text-sm font-medium text-[#565d69]">© {new Date().getFullYear()} {profile.name} · {profile.location}</p>
        <div className="flex items-center gap-3">
          <SocialLinks size="h-11 w-11" />
          <button
            type="button"
            aria-label="Back to top"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="glass glass-hover relative grid h-12 w-12 place-items-center rounded-full"
          >
            <svg viewBox="0 0 48 48" className="absolute inset-0 -rotate-90" aria-hidden>
              <circle cx="24" cy="24" r="21" fill="none" stroke="#d6dbe3" strokeWidth="3" />
              <motion.circle cx="24" cy="24" r="21" fill="none" stroke="#565d69" strokeWidth="3" strokeLinecap="round" style={{ pathLength: progress }} />
            </svg>
            <ArrowUp className="relative h-5 w-5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
