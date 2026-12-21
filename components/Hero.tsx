import { ArrowRight, Mail } from "lucide-react";
import { profile } from "@/lib-data/data";
import HeroBackdrop from "./HeroBackdrop";
import HeroSequence from "./HeroSequence";

const stats = [
  { value: "4+", label: "Years Experience" },
  { value: "23+", label: "Projects" },
  { value: "iOS", label: "& Android" },
];

// Plain server-rendered markup: the text is visible on first paint and never waits for scripts or frames.
export default function Hero() {
  return (
    <section id="home" data-hero-track className="hero-track relative w-full">
      <div className="hero-stage flex min-h-svh flex-col lg:grid lg:grid-cols-[minmax(0,45fr)_minmax(0,55fr)] lg:grid-rows-[minmax(0,1fr)]">
        <HeroBackdrop />

        <div className="hero-copy relative z-10 flex flex-col items-center px-4 pt-24 text-center lg:items-start lg:justify-center lg:text-left">
          <p className="hero-badge frost">
            <span className="hero-dot" aria-hidden />
            Available for work
          </p>

          <div className="hero-card frost">
            <h1>
              <span>{profile.name}</span>
              <span className="sr-only"> - {profile.title}</span>
            </h1>
            <p>Full-Stack Software Engineer</p>
          </div>
          <span className="hero-rule" aria-hidden />

          <p className="hero-line">
            I build fast, beautiful mobile apps and web applications with Flutter, Next.js, Node.js, Firebase and Supabase.
          </p>

          <div className="hero-actions">
            <a href="#projects" className="hero-btn frost">View My Work <ArrowRight aria-hidden /></a>
            <a href="#contact" className="hero-btn frost">Contact Me <Mail aria-hidden /></a>
          </div>

          <dl className="hero-stats frost">
            {stats.map((s) => (
              <div key={s.label}>
                <dt>{s.label}</dt>
                <dd>{s.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <HeroSequence />
      </div>
    </section>
  );
}
