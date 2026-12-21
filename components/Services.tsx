import { Smartphone, Server, Globe, Palette } from "lucide-react";
import { services } from "@/lib-data/data";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const icons = { smartphone: Smartphone, server: Server, globe: Globe, palette: Palette } as const;

export default function Services() {
  return (
    <section id="services" className="section-wrap">
      <SectionHeading eyebrow="Services" title="What I can do for you" />
      <Reveal>
        <div className="panel frost grid sm:grid-cols-2 xl:grid-cols-4">
          {services.map((s, i) => {
            const I = icons[s.icon as keyof typeof icons];
            return (
              <div key={s.title} className={`p-7 md:p-8 ${i ? "panel-cell" : ""}`}>
                <span className="icon-dot frost mb-5 !h-14 !w-14"><I className="h-6 w-6" /></span>
                <h3 className="text-xl font-bold text-[#20232a]">{s.title}</h3>
                <p className="mt-2 leading-relaxed text-[#555b66]">{s.text}</p>
              </div>
            );
          })}
        </div>
      </Reveal>
    </section>
  );
}
