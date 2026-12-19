import { principles } from "@/lib-data/data";
import Marquee from "./Marquee";
import SectionHeading from "./SectionHeading";

export default function Principles() {
  return (
    <section id="principles" className="w-full py-24">
      <SectionHeading eyebrow="Principles" title="How I work" />
      <Marquee label="Working principles" duration={55}>
        {principles.map((p, i) => (
          <figure key={p} className="glass glass-hover m-0 flex w-[min(80vw,24rem)] flex-col justify-between rounded-[2rem] p-7">
            <span className="glass glass-flat mb-5 grid h-10 w-10 place-items-center rounded-full text-sm font-bold">{i + 1}</span>
            <blockquote className="m-0 text-xl font-semibold leading-snug">{p}</blockquote>
          </figure>
        ))}
      </Marquee>
    </section>
  );
}
