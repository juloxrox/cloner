import { useEffect } from "react";
import Nav from "@/sections/Nav";
import Hero from "@/sections/Hero";
import LogoMarquee from "@/sections/LogoMarquee";
import Problem from "@/sections/Problem";
import Solution from "@/sections/Solution";
import Features from "@/sections/Features";
import BeforeAfter from "@/sections/BeforeAfter";
import ROI from "@/sections/ROI";
import Timeline from "@/sections/Timeline";
import Showcase from "@/sections/Showcase";
import Testimonials from "@/sections/Testimonials";
import Pricing from "@/sections/Pricing";
import FAQ from "@/sections/FAQ";
import FinalCTA from "@/sections/FinalCTA";
import Footer from "@/sections/Footer";
import StickyMobileCTA from "@/sections/StickyMobileCTA";

export default function Landing() {
  useEffect(() => {
    document.documentElement.classList.add("dark");
  }, []);

  return (
    <div data-testid="landing-root" className="relative min-h-screen bg-ink-950 text-white overflow-hidden">
      {/* Ambient backdrop */}
      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute inset-0 mesh-gradient opacity-60" />
        <div className="absolute inset-0 bg-noise" />
        <div className="absolute -top-40 -left-40 w-[600px] h-[600px] rounded-full bg-electric-500/20 blur-[140px]" />
        <div className="absolute top-1/3 -right-40 w-[700px] h-[700px] rounded-full bg-violet-500/20 blur-[160px]" />
      </div>

      <Nav />
      <main>
        <Hero />
        <LogoMarquee />
        <Problem />
        <Solution />
        <Features />
        <BeforeAfter />
        <ROI />
        <Timeline />
        <Showcase />
        <Testimonials />
        <Pricing />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
      <StickyMobileCTA />
    </div>
  );
}
