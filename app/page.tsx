import dynamic from "next/dynamic";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import LazyHydrate from "@/components/LazyHydrate";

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
        <LazyHydrate><Stats /></LazyHydrate>
        <LazyHydrate><LogoShowcase /></LazyHydrate>
        <LazyHydrate><About /></LazyHydrate>
        <LazyHydrate><Skills /></LazyHydrate>
        <LazyHydrate><Projects /></LazyHydrate>
        <LazyHydrate><Experience /></LazyHydrate>
        <LazyHydrate><Services /></LazyHydrate>
        <LazyHydrate><Principles /></LazyHydrate>
        <LazyHydrate><Contact /></LazyHydrate>
      </main>
      <LazyHydrate><Footer /></LazyHydrate>
    </>
  );
}
