"use client";
import { useEffect, useRef, type ElementType } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Splits text into words and reveals them one by one when scrolled into view.
export default function WordReveal({ text, as: Tag = "h2", className = "" }: { text: string; as?: ElementType; className?: string }) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    gsap.registerPlugin(ScrollTrigger);
    const words = el.querySelectorAll<HTMLElement>("[data-w]");
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      gsap.set(words, { y: 0, yPercent: 0, opacity: 1 });
      return;
    }
    const tween = gsap.fromTo(words, { y: 0, yPercent: 110, opacity: 0 }, {
      y: 0, yPercent: 0, opacity: 1, duration: 0.9, ease: "power4.out", stagger: 0.12,
      scrollTrigger: { trigger: el, start: "top 88%", once: true },
    });
    return () => { tween.scrollTrigger?.kill(); tween.kill(); };
  }, []);

  return (
    <Tag ref={ref} className={className} aria-label={text}>
      {text.split(" ").map((w, i) => (
        <span key={i} className="mr-[0.25em] inline-block overflow-hidden pb-[0.12em] align-bottom" aria-hidden>
          <span data-w className="heading-gloss inline-block" style={{ transform: "translateY(110%)", opacity: 0 }}>{w}</span>
        </span>
      ))}
    </Tag>
  );
}
