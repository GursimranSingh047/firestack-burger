import { useEffect, useRef, useState } from "react";
import { useScroll } from "framer-motion";
import { Flame } from "lucide-react";
import BurgerStage from "@/components/burger3d/BurgerStage";
import MagneticButton from "@/components/ui/MagneticButton";
import { MaskRevealLine } from "@/components/ui/MaskReveal";

export default function LastCallSection() {
  const sectionRef = useRef(null);
  const [exploded, setExploded] = useState(false);
  const [stageActive, setStageActive] = useState(false);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end end"],
  });

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setStageActive(entry.isIntersecting),
      { rootMargin: "400px 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="last-call"
      ref={sectionRef}
      className="relative min-h-[680px] h-[88vh] max-h-[860px] bg-[#0b0b0c] flex flex-col items-center justify-between pt-20 pb-14 px-6 overflow-hidden"
    >
      {/* Warm ember backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 62%, rgba(255, 82, 27, 0.22), rgba(255, 82, 27, 0.04) 42%, transparent 66%)",
        }}
      />

      {/* Interactive 3D burger stage */}
      <div className="absolute inset-0 z-10">
        <BurgerStage
          variant="cta"
          exploded={exploded}
          onToggle={() => setExploded((prev) => !prev)}
          scroll={scrollYProgress}
          active={stageActive}
          testId="last-call-burger-stage"
        />
      </div>

      {/* Heading */}
      <div className="relative z-10 text-center pointer-events-none">
        <p className="font-mono text-[11px] uppercase tracking-[0.26em] text-[#ff521b] mb-3">
          ( 05 ) LAST CALL
        </p>
        <h2 className="font-display-tight font-black uppercase text-[clamp(2.5rem,6vw,5.4rem)] text-white">
          <MaskRevealLine>READY FOR THE</MaskRevealLine>
          <MaskRevealLine delay={0.09}>
            <span className="text-[#ff521b]">FIRST BITE?</span>
          </MaskRevealLine>
        </h2>
      </div>

      {/* Bottom CTA */}
      <div className="relative z-20">
        <MagneticButton
          href="#menu"
          className="min-h-[48px] bg-[#ff521b] hover:bg-[#ff6a33] text-[#0b0b0c] font-mono text-[12px] font-bold uppercase tracking-[0.22em] px-8 py-4 transition-colors shadow-[0_14px_36px_rgba(0,0,0,0.55)]"
          innerClassName="inline-flex items-center gap-2.5"
        >
          <Flame className="w-4 h-4" />
          GET HUNGRY
        </MagneticButton>
      </div>
    </section>
  );
}
