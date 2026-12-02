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
