import { stackLogos } from "@/lib-data/data";
import Marquee from "./Marquee";
import BrandIcon from "./BrandIcon";

export default function LogoShowcase() {
  return (
    <section aria-label="Technologies" className="w-full py-8">
      <Marquee label="Technologies I use" duration={36}>
        {stackLogos.map((n) => (
          <div key={n} className="glass glass-hover flex items-center gap-3 rounded-full py-3 pl-3 pr-7">
            <span className="glass glass-flat grid h-11 w-11 place-items-center rounded-full"><BrandIcon name={n} className="h-6 w-6" /></span>
            <span className="text-lg font-semibold">{n}</span>
          </div>
        ))}
      </Marquee>
    </section>
  );
}
