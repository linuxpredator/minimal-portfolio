"use client";

import { useEffect } from "react";
// @ts-ignore
import Lenis from "@studio-freight/lenis";
import { Header } from "./components/agency/Header";
import { VideoHero } from "./components/agency/VideoHero";
import { WorkGrid } from "./components/agency/WorkGrid";
import { PhilosophySection } from "./components/agency/PhilosophySection";
import { PartnersSection } from "./components/agency/PartnersSection";
import { CTASection } from "./components/agency/CTASection";
import { Footer } from "./components/agency/Footer";

export default function Home() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);
  }, []);

  return (
    <main className="min-h-screen bg-white">
      <Header />
      <VideoHero />
      <PhilosophySection />
      <WorkGrid />
      <PartnersSection />
      <CTASection />
      <Footer />
    </main>
  );
}
