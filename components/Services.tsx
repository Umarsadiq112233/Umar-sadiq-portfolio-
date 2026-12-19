import { Smartphone, Server, Globe, Palette } from "lucide-react";
import { services } from "@/lib-data/data";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import Tilt from "./Tilt";

const icons = { smartphone: Smartphone, server: Server, globe: Globe, palette: Palette } as const;

export default function Services() {
  return (
    <section id="services" className="w-full px-[clamp(1rem,4vw,4rem)] py-24">
      <SectionHeading eyebrow="Services" title="What I can do for you" />
      <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
        {services.map((s, i) => {
          const I = icons[s.icon as keyof typeof icons];
          return (
            <Reveal key={s.title} delay={(i % 2) * 0.1}>
              <Tilt max={7}>
                <div className="group glass glass-hover rounded-[2rem] p-7">
                  <span className="glass glass-flat mb-4 grid h-14 w-14 place-items-center rounded-2xl transition-transform duration-500 group-hover:-translate-y-1 group-hover:rotate-[-8deg] group-hover:scale-110"><I className="h-6 w-6 transition-transform duration-500 group-hover:scale-110" /></span>
                  <h3 className="text-xl font-bold">{s.title}</h3>
                  <p className="mt-2 text-[#565d69]">{s.text}</p>
                </div>
              </Tilt>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
