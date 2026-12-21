import { Briefcase } from "lucide-react";
import { experience } from "@/lib-data/data";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function Experience() {
  return (
    <section id="experience" className="section-wrap">
      <SectionHeading eyebrow="Experience" title="Where I've worked" />
      <Reveal>
        <ol className="panel frost">
          {experience.map((e, i) => (
            <li key={e.title + e.company} className={`grid items-center gap-3 p-6 md:grid-cols-[13rem_1fr_auto] md:gap-8 md:px-10 md:py-7 ${i ? "panel-row" : ""}`}>
              <span className="tile frost w-fit px-4 py-1.5 text-sm font-semibold text-[#343943]">{e.period}</span>
              <div>
                <h3 className="text-xl font-bold text-[#20232a] md:text-2xl">{e.title}</h3>
                <p className="mt-1 font-medium text-[#555b66]">{e.company}</p>
              </div>
              <span className="hidden md:block" aria-hidden><span className="icon-dot frost"><Briefcase className="h-5 w-5" /></span></span>
            </li>
          ))}
        </ol>
      </Reveal>
    </section>
  );
}
