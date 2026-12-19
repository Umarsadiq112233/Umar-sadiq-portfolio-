import { skills } from "@/lib-data/data";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import Tilt from "./Tilt";
import TechStack3D from "./TechStack3D";
import BrandIcon from "./BrandIcon";

export default function Skills() {
  return (
    <section id="skills" className="w-full px-[clamp(1rem,4vw,4rem)] py-24">
      <SectionHeading eyebrow="Skills" title="Tools I build with" />
      <TechStack3D />
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5 2xl:grid-cols-6">
        {skills.map((s, i) => (
          <Reveal key={s} delay={(i % 6) * 0.05}>
            <Tilt max={10}>
              <div className="anim-float" style={{ animationDelay: `${-(i % 5) * 1.1}s` }}>
                <div className="glass glass-hover flex items-center gap-3 rounded-full py-3 pl-3 pr-5">
                  <span className="glass glass-flat grid h-11 w-11 shrink-0 place-items-center rounded-full">
                    <BrandIcon name={s} className="h-6 w-6" />
                  </span>
                  <span className="text-base font-semibold lg:text-lg">{s}</span>
                </div>
              </div>
            </Tilt>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
