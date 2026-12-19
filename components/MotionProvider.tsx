"use client";
import { LazyMotion } from "framer-motion";
import type { ReactNode } from "react";

// Loads framer-motion's animation features after hydration instead of in the initial bundle.
const loadFeatures = () => import("./motion-features").then((m) => m.default);

export default function MotionProvider({ children }: { children: ReactNode }) {
  return <LazyMotion features={loadFeatures} strict>{children}</LazyMotion>;
}
