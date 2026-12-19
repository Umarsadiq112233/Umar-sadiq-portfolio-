import type { ReactNode } from "react";

// Infinite marquee (CSS transform only), pauses on hover.
export default function Marquee({ children, duration = 40, label }: { children: ReactNode; duration?: number; label: string }) {
  return (
    <div className="marquee overflow-hidden py-4" role="region" aria-label={label}
      style={{ maskImage: "linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent)", WebkitMaskImage: "linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent)" }}>
      <div className="marquee-track gap-4" style={{ animationDuration: `${duration}s` }}>
        <div className="flex shrink-0 gap-4 pr-4">{children}</div>
        <div className="flex shrink-0 gap-4 pr-4" aria-hidden>{children}</div>
      </div>
    </div>
  );
}
