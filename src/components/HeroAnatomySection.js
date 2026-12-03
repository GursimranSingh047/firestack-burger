import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDownRight, MousePointerClick } from "lucide-react";
import BurgerStage from "@/components/burger3d/BurgerStage";
import MagneticButton from "@/components/ui/MagneticButton";
import { MaskRevealLine } from "@/components/ui/MaskReveal";
import { ANATOMY_LAYERS } from "@/data/menuData";

export default function HeroAnatomySection() {
  const containerRef = useRef(null);
  const [exploded, setExploded] = useState(false);
  const [stageActive, setStageActive] = useState(true);
  const [activeLayer, setActiveLayer] = useState(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const heroOpacity = useTransform(scrollYProgress, [0, 0.22, 0.42], [1, 1, 0]);
  const heroY = useTransform(scrollYProgress, [0, 0.42], [0, -48]);
  const scrollCueOpacity = useTransform(scrollYProgress, [0, 0.14], [1, 0]);
  const anatomyOpacity = useTransform(scrollYProgress, [0.35, 0.58, 1], [0, 1, 1]);
  const anatomyY = useTransform(scrollYProgress, [0.35, 0.6], [36, 0]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setStageActive(entry.isIntersecting),
      { rootMargin: "400px 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const toggleExplode = () => setExploded((prev) => !prev);

  return (
    <section
      id="top"
      ref={containerRef}
      className="relative min-h-[210vh] bg-[#0b0b0c]"
    >
      {/* Sticky full-viewport 3D stage shared across Hero -> Anatomy */}
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {/* Warm radial ember glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 68% 48%, rgba(255, 82, 27, 0.22), rgba(255, 82, 27, 0.05) 38%, transparent 64%)",
          }}
        />

        {/* Interactive 3D Burger */}
        <div className="absolute inset-0 z-10">
          <BurgerStage
            variant="hero"
            exploded={exploded}
            onToggle={toggleExplode}
            scroll={scrollYProgress}
            active={stageActive}
            activeLayer={activeLayer}
            testId="hero-burger-stage"
          />
        </div>

        {/* Hero Copy Overlay */}
        <motion.div
          style={{ opacity: heroOpacity, y: heroY }}
          className="pointer-events-none relative z-20 h-full max-w-[1440px] mx-auto px-5 sm:px-6 md:px-12 flex items-end md:items-center pb-24 md:pb-0"
        >
          <div className="pointer-events-auto max-w-[540px] pt-16">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] sm:tracking-[0.26em] text-[#ff521b] mb-3.5 md:mb-5 text-pretty">
              ( EST. 2026 ) FLAME-FORGED SMASH&nbsp;BURGERS
            </p>
            <h1 className="font-display-tight font-black uppercase text-[clamp(2.65rem,10.5vw,5.9rem)] text-white">
              <MaskRevealLine immediate delay={0.05}>
                BUILT TO
              </MaskRevealLine>
              <MaskRevealLine immediate delay={0.14}>
                BE <span className="text-[#ff521b]">CRAVED.</span>
              </MaskRevealLine>
            </h1>
            <p className="mt-4 md:mt-6 text-[15px] md:text-[18px] leading-[1.55] text-white/70 max-w-[330px] text-pretty">
              Big flavor. Real ingredients. Zero&nbsp;compromise.
            </p>

            <div className="mt-6 md:mt-9 flex flex-wrap items-center gap-4 md:gap-6">
              <MagneticButton
                href="#menu"
                className="min-h-[46px] bg-[#ff521b] hover:bg-[#ff6a33] text-[#0b0b0c] font-mono text-[11px] font-bold uppercase tracking-[0.2em] px-6 py-3.5 md:py-4 transition-colors"
                innerClassName="inline-flex items-center gap-3"
              >
                EXPLORE THE MENU
                <ArrowDownRight className="w-4 h-4" />
              </MagneticButton>

              <button
                type="button"
                onClick={toggleExplode}
                className="min-h-[44px] inline-flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.2em] text-white/65 hover:text-white transition-colors"
              >
                <MousePointerClick className="w-4 h-4 text-white/60" />
                DOUBLE TAP THE BURGER
              </button>
            </div>
          </div>
        </motion.div>

        {/* Bottom Scroll Indicator */}
        <motion.div
          style={{ opacity: scrollCueOpacity }}
          className="pointer-events-none absolute bottom-6 left-1/2 -translate-x-1/2 z-20 hidden md:flex flex-col items-center gap-2.5"
        >
          <span className="font-mono text-[11px] uppercase tracking-[0.28em] text-white/60">
            SCROLL
          </span>
          <span className="w-px h-9 bg-gradient-to-b from-[#ff521b] to-transparent" />
        </motion.div>

        {/* Bottom-Right Deconstruct / Rebuild Pill */}
        <button
          type="button"
          onClick={toggleExplode}
          data-testid="deconstruct-toggle-btn"
          className="min-h-[44px] absolute bottom-5 right-4 sm:right-6 md:bottom-8 md:right-12 z-30 border border-white/20 bg-[#0b0b0c]/85 backdrop-blur-md px-4 sm:px-5 py-2.5 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.18em] sm:tracking-[0.22em] text-white/90 hover:border-[#ff521b]/75 transition-colors"
        >
          <span className="w-2 h-2 rounded-full bg-[#ff521b]" aria-hidden="true" />
          {exploded ? "TAP TO REBUILD" : "DOUBLE TAP TO DECONSTRUCT"}
        </button>
      </div>

      {/* Second half of container: Anatomy Layer Breakdown on the right */}
      <div className="relative z-20 min-h-[105vh] max-w-[1440px] mx-auto px-5 sm:px-6 md:px-12 flex items-end md:items-center pb-14 md:pb-0 pointer-events-none">
        <motion.div
          style={{ opacity: anatomyOpacity, y: anatomyY }}
          className="pointer-events-auto w-full md:w-[46%] md:ml-auto pt-8 md:pt-12 bg-gradient-to-t from-[#0b0b0c] via-[#0b0b0c]/92 to-transparent md:bg-none px-4 py-5 -mx-4 md:p-0 md:mx-0"
        >
          <p className="font-mono text-[11px] uppercase tracking-[0.26em] text-[#ff521b] mb-3">
            ( ANATOMY )
          </p>
          <h2 className="font-display-tight font-black uppercase text-[clamp(2.2rem,4.5vw,4rem)] text-white">
            <MaskRevealLine>SEVEN LAYERS.</MaskRevealLine>
            <MaskRevealLine delay={0.09}>ONE OBSESSION.</MaskRevealLine>
          </h2>

          <ul
            className="mt-6 md:mt-8 border-t border-white/[0.1]"
            onMouseLeave={() => setActiveLayer(null)}
          >
            {ANATOMY_LAYERS.map((layer) => {
              const isFocused = activeLayer === layer.key;
              const isDimmed = activeLayer !== null && !isFocused;
              return (
                <li key={layer.num}>
                  <button
                    type="button"
                    onClick={toggleExplode}
                    onMouseEnter={() => setActiveLayer(layer.key)}
                    onFocus={() => setActiveLayer(layer.key)}
                    onBlur={() => setActiveLayer(null)}
                    data-layer-key={layer.key}
                    data-active={isFocused ? "true" : "false"}
                    className={`w-full min-h-[44px] flex items-center justify-between gap-4 py-3 md:py-3.5 px-2 -mx-2 border-b text-left transition-all duration-200 ${
                      isFocused
                        ? "border-[#ff521b]/70 bg-[#ff521b]/[0.06] opacity-100"
                        : isDimmed
                        ? "border-white/[0.1] opacity-40"
                        : "border-white/[0.1] hover:border-[#ff521b]/45 opacity-100"
                    }`}
                  >
                    <span className="flex items-center gap-4 sm:gap-5 min-w-0">
                      <span className="font-mono text-[11px] text-[#ff521b] tabular-nums shrink-0">
                        {layer.num}
                      </span>
                      <span
                        className={`font-display font-extrabold uppercase tracking-wide text-[15px] sm:text-[16px] transition-colors ${
                          isFocused ? "text-[#ff521b]" : "text-white"
                        }`}
                      >
                        {layer.name}
                      </span>
                    </span>
                    <span
                      className={`text-[12.5px] sm:text-[13px] text-right transition-colors ${
                        isFocused ? "text-white/95" : "text-white/65"
                      }`}
                    >
                      {layer.detail}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}
