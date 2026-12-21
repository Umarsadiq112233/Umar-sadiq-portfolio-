import Reveal from "./Reveal";
import WordReveal from "./WordReveal";

// Section order on the page, for the number shown in each header.
const ORDER = ["About", "Skills", "Projects", "Experience", "Services", "Principles", "Contact"];

// Full-width glass header bar: number, eyebrow and title, with a slow light sweep and a growing silver line.
export default function SectionHeading({ eyebrow, title }: { eyebrow: string; title: string }) {
  const n = ORDER.indexOf(eyebrow) + 1;
  return (
    <Reveal className="mb-5">
      <div className="section-head panel frost">
        <span className="sh-sheen" aria-hidden />
        {n > 0 && <span className="sh-index frost" aria-hidden>{String(n).padStart(2, "0")}</span>}
        <div className="min-w-0">
          <span className="sh-eyebrow"><i aria-hidden />{eyebrow}</span>
          <WordReveal text={title} className="text-2xl font-bold tracking-tight md:text-4xl" />
        </div>
        <span className="sh-line" aria-hidden />
      </div>
    </Reveal>
  );
}
