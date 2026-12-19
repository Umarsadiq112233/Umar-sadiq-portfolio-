"use client";
import { Mail } from "lucide-react";
import { profile } from "@/lib-data/data";
import BrandIcon from "./BrandIcon";
import Tilt from "./Tilt";

export const socials = [
  { name: "LinkedIn", href: profile.linkedin, icon: "LinkedIn", external: true },
  { name: "GitHub", href: profile.github, icon: "GitHub", external: true },
  { name: "WhatsApp", href: profile.whatsapp, icon: "WhatsApp", external: true },
  { name: "Email", href: `mailto:${profile.email}`, icon: "", external: false },
];

// Official icons in glossy glass circles. Same size everywhere; tilt + shine on hover.
export default function SocialLinks({ size = "h-12 w-12", className = "" }: { size?: string; className?: string }) {
  return (
    <ul className={`flex items-center gap-3 ${className}`}>
      {socials.map((s) => (
        <li key={s.name}>
          <Tilt max={14}>
            <a
              href={s.href}
              aria-label={s.name}
              title={s.name}
              {...(s.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className={`glass glass-hover grid ${size} place-items-center rounded-full`}
            >
              {s.icon ? <BrandIcon name={s.icon} className="h-5 w-5" /> : <Mail className="h-5 w-5 text-[#3b4048]" />}
            </a>
          </Tilt>
        </li>
      ))}
    </ul>
  );
}
