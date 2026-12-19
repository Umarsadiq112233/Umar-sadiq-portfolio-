import Reveal from "./Reveal";
import WordReveal from "./WordReveal";

export default function SectionHeading({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div className="mb-10 text-center">
      <Reveal>
        <span className="glass glass-flat chip mb-4 text-xs uppercase tracking-widest text-[#565d69]">{eyebrow}</span>
      </Reveal>
      <WordReveal text={title} className="text-4xl font-bold tracking-tight md:text-5xl" />
    </div>
  );
}
