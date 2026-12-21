import { principles } from "@/lib-data/data";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function Principles() {
  return (
    <section id="principles" className="section-wrap">
      <SectionHeading eyebrow="Principles" title="How I work" />
      <Reveal>
        <ol className="panel frost grid gap-3 p-4 sm:grid-cols-2 md:p-6 lg:grid-cols-3">
          {principles.map((p, i) => (
            <li key={p} className="tile frost flex items-center gap-4 p-5">
              <span className="icon-dot frost shrink-0 text-sm font-bold text-[#20232a]">{String(i + 1).padStart(2, "0")}</span>
              <span className="text-lg font-semibold leading-snug text-[#20232a]">{p}</span>
            </li>
          ))}
        </ol>
      </Reveal>
    </section>
  );
}
