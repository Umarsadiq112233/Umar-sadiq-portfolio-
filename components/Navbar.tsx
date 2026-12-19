"use client";
import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { navLinks, profile } from "@/lib-data/data";

export default function Navbar() {
  const reduce = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const last = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      if (y > last.current + 6 && y > 200) setHidden(true);
      else if (y < last.current - 6 || y < 200) setHidden(false);
      last.current = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const els = navLinks.map((l) => document.getElementById(l.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    els.forEach((el) => io.observe(el));
    // sections below the fold mount lazily — observe them as they appear
    const mo = new MutationObserver(() => {
      navLinks.forEach((l) => { const el = document.getElementById(l.id); if (el) io.observe(el); });
    });
    mo.observe(document.body, { childList: true, subtree: true });
    return () => { io.disconnect(); mo.disconnect(); };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-x-0 top-0 z-50 flex justify-center px-3 pt-3 sm:pt-4">
      <motion.nav
        aria-label="Main"
        animate={reduce ? undefined : { scale: scrolled ? 0.94 : 1, y: hidden && !open ? -110 : 0 }}
        transition={{ type: "spring", stiffness: 260, damping: 28 }}
        className="glass glass-flat pointer-events-auto flex w-full items-center justify-between gap-3 rounded-full py-2 pl-2.5 pr-2.5 will-change-transform"
      >
        <a href="#home" className="flex items-center gap-2.5 rounded-full pr-2">
          <span className="glass glass-flat grid h-10 w-10 place-items-center rounded-full text-sm font-extrabold tracking-tight">US</span>
          <span className="hidden text-sm font-semibold sm:inline">{profile.name}</span>
        </a>

        <ul className="hidden items-center gap-0.5 lg:flex">
          {navLinks.map((l) => (
            <li key={l.id}>
              <a href={`#${l.id}`} className="relative block rounded-full px-3.5 py-2 text-sm font-medium text-[#3b4048]">
                {active === l.id && (
                  <motion.span
                    layoutId="nav-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="glass glass-flat absolute inset-0 rounded-full"
                  />
                )}
                <span className="relative">{l.label}</span>
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a href="#contact" className="btn btn-strong glass glass-hover !py-2 text-sm">Hire Me</a>
          <button type="button" aria-label="Menu" aria-expanded={open} onClick={() => setOpen((o) => !o)} className="glass glass-flat grid h-10 w-10 place-items-center rounded-full lg:hidden">
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </motion.nav>
      {open && (
        <ul className="glass glass-flat pointer-events-auto absolute left-3 right-3 top-[4.6rem] rounded-3xl p-2 lg:hidden">
          {navLinks.map((l) => (
            <li key={l.id}>
              <a href={`#${l.id}`} onClick={() => setOpen(false)} className="block rounded-full px-4 py-3 text-sm font-medium">{l.label}</a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
