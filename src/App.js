import { useEffect } from "react";
import Lenis from "lenis";
import Navbar from "@/components/Navbar";
import HeroAnatomySection from "@/components/HeroAnatomySection";
import MarqueeStrip from "@/components/MarqueeStrip";
import SignatureSeriesSection from "@/components/SignatureSeriesSection";
import CraftSection from "@/components/CraftSection";
import GrillSection from "@/components/GrillSection";
import EditionsSection from "@/components/EditionsSection";
import LastCallSection from "@/components/LastCallSection";
import Footer from "@/components/Footer";

export default function App() {
  useEffect(() => {
    const prefersReduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      lerp: 0.085,
      smoothWheel: true,
      wheelMultiplier: 0.95,
    });

    let rafId = 0;
    const raf = (time) => {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    };
    rafId = window.requestAnimationFrame(raf);

    const onAnchorClick = (e) => {
      const link = e.target.closest?.('a[href^="#"]');
      if (!link) return;
      const hash = link.getAttribute("href");
      if (!hash || hash === "#") return;
      const target = hash === "#top" ? 0 : document.querySelector(hash);
      if (target === null) return;
      e.preventDefault();
      lenis.scrollTo(target, { duration: 1.15 });
      if (window.history?.replaceState) {
        window.history.replaceState(null, "", hash);
      }
    };

    document.addEventListener("click", onAnchorClick);
    return () => {
      document.removeEventListener("click", onAnchorClick);
      window.cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#0b0b0c] text-white selection:bg-[#ff521b] selection:text-[#0b0b0c]">
      <Navbar />
      <main>
        <HeroAnatomySection />
        <MarqueeStrip />
        <SignatureSeriesSection />
        <CraftSection />
        <GrillSection />
        <EditionsSection />
        <LastCallSection />
      </main>
      <Footer />
    </div>
  );
}
