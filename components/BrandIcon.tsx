import { Plug, Palette } from "lucide-react";
import { brands } from "@/lib-data/brands";

// Official brand logo in its official brand color. Falls back to a Lucide icon for non-brand skills.
export default function BrandIcon({ name, className = "h-6 w-6", color }: { name: string; className?: string; color?: string }) {
  const b = brands[name];
  if (!b) {
    const Fallback = name === "UI/UX" ? Palette : Plug;
    return <Fallback className={className} aria-hidden />;
  }
  return (
    <svg viewBox="0 0 24 24" className={className} fill={color ?? b.color} aria-hidden>
      <path d={b.path} />
    </svg>
  );
}
