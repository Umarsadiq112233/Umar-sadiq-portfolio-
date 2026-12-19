import dynamic from "next/dynamic";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";

// Below-the-fold sections are split into separate chunks and loaded lazily.
const Stats = dynamic(() => import("@/components/Stats"));
const LogoShowcase = dynamic(() => import("@/components/LogoShowcase"));
const Principles = dynamic(() => import("@/components/Principles"));
const Footer = dynamic(() => import("@/components/Footer"));
const About = dynamic(() => import("@/components/About"));
const Skills = dynamic(() => import("@/components/Skills"));
const Projects = dynamic(() => import("@/components/Projects"));
const Experience = dynamic(() => import("@/components/Experience"));
const Services = dynamic(() => import("@/components/Services"));
const Contact = dynamic(() => import("@/components/Contact"));

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Stats />
        <LogoShowcase />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Services />
        <Principles />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
