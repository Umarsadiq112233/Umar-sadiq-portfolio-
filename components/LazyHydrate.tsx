"use client";
import { Suspense, type ReactNode } from "react";

// Defers hydration of below-the-fold sections. The server-rendered HTML stays visible (and indexable);
// React only attaches the interactive JS once the visitor interacts, or after a short idle timeout.
// This keeps the initial main-thread work (and Total Blocking Time) small.
let gate: Promise<void> | null = null;
let open = false;

function getGate() {
  if (!gate) {
    gate = new Promise<void>((resolve) => {
      const events = ["scroll", "pointerdown", "pointermove", "keydown", "wheel", "touchstart"] as const;
      let timer = 0;
      const go = () => {
        if (open) return;
        open = true;
        clearTimeout(timer);
        events.forEach((e) => window.removeEventListener(e, go));
        resolve();
      };
      events.forEach((e) => window.addEventListener(e, go, { passive: true, once: true }));
      const arm = () => { timer = window.setTimeout(go, 5000); };
      if (document.readyState === "complete") arm(); else window.addEventListener("load", arm, { once: true });
    });
  }
  return gate;
}

function Gate({ children }: { children: ReactNode }) {
  if (typeof window !== "undefined" && !open) throw getGate();
  return <>{children}</>;
}

export default function LazyHydrate({ children }: { children: ReactNode }) {
  return (
    <Suspense fallback={null}>
      <Gate>{children}</Gate>
    </Suspense>
  );
}
