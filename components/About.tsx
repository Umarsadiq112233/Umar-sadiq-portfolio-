import { profile } from "@/lib-data/data";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import Tilt from "./Tilt";
import { MapPin, Mail, Phone } from "lucide-react";

export default function About() {
  const info = [
    { I: MapPin, l: "Location", v: profile.location },
    { I: Mail, l: "Email", v: profile.email },
    { I: Phone, l: "Phone", v: profile.phone },
  ];
  return (
    <section id="about" className="w-full px-[clamp(1rem,4vw,4rem)] py-24">
      <SectionHeading eyebrow="About" title="Who am I?" />
      <div className="grid gap-6 lg:grid-cols-[1.6fr_1fr]">
        <Reveal>
          <Tilt max={3} className="h-full">
            <div className="glass glass-hover h-full rounded-[2.5rem] p-8 md:p-12">
              <p className="text-lg leading-relaxed text-[#2a2e35] lg:text-xl">{profile.bio1}</p>
              <p className="mt-5 leading-relaxed text-[#565d69] lg:text-lg">{profile.bio2}</p>
            </div>
          </Tilt>
        </Reveal>
        <Reveal delay={0.1}>
          <Tilt max={4} className="h-full">
            <ul className="glass glass-hover flex h-full flex-col justify-center gap-5 rounded-[2.5rem] p-8">
              {info.map(({ I, l, v }) => (
                <li key={l} className="flex items-center gap-4">
                  <span className="glass glass-flat grid h-12 w-12 shrink-0 place-items-center rounded-full"><I className="h-5 w-5" /></span>
                  <span className="min-w-0"><span className="block text-xs text-[#565d69]">{l}</span><span className="block break-words font-semibold">{v}</span></span>
                </li>
              ))}
            </ul>
          </Tilt>
        </Reveal>
      </div>
    </section>
  );
}
