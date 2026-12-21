import { profile } from "@/lib-data/data";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { MapPin, Mail, Phone } from "lucide-react";

export default function About() {
  const info = [
    { I: MapPin, l: "Location", v: profile.location },
    { I: Mail, l: "Email", v: profile.email },
    { I: Phone, l: "Phone", v: profile.phone },
  ];
  return (
    <section id="about" className="section-wrap">
      <SectionHeading eyebrow="About" title="Who am I?" />
      <Reveal>
        <div className="panel frost grid lg:grid-cols-[1.7fr_1fr]">
          <div className="p-7 md:p-10 lg:p-12">
            <p className="text-lg leading-relaxed text-[#20232a] lg:text-xl">{profile.bio1}</p>
            <p className="mt-5 leading-relaxed text-[#555b66] lg:text-lg">{profile.bio2}</p>
          </div>
          <ul className="panel-side flex flex-col justify-center gap-3 p-6 md:p-8 lg:p-10">
            {info.map(({ I, l, v }) => (
              <li key={l} className="tile frost flex items-center gap-4 px-4 py-3">
                <span className="icon-dot frost"><I className="h-5 w-5" /></span>
                <span className="min-w-0"><span className="block text-xs text-[#747b87]">{l}</span><span className="block break-all font-semibold text-[#20232a]">{v}</span></span>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </section>
  );
}
