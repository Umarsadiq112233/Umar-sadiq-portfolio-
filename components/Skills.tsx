import { skills } from "@/lib-data/data";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import TechBubbles from "./TechBubbles";
import BrandIcon from "./BrandIcon";

export default function Skills() {
  return (
    <section id="skills" className="section-wrap">
      <SectionHeading eyebrow="Skills" title="Tools I build with" />
      <TechBubbles />
      <Reveal>
        <div className="panel frost mt-5 p-5 md:p-7">
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5 2xl:grid-cols-6">
            {skills.map((s) => (
              <li key={s} className="tile frost flex items-center gap-3 px-3 py-2.5">
                <span className="icon-dot frost !h-9 !w-9"><BrandIcon name={s} className="h-5 w-5" /></span>
                <span className="truncate text-sm font-semibold text-[#20232a] md:text-base">{s}</span>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </section>
  );
}
