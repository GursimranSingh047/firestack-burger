import { useMemo, useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { MaskRevealLine } from "@/components/ui/MaskReveal";
import { IMAGES } from "@/config/assets";
import { CRAFT_INGREDIENTS } from "@/data/menuData";
import { isTouchDevice } from "@/lib/webgl";

export default function CraftSection() {
  const showcaseRef = useRef(null);
  const prefersReduced = useReducedMotion();
  const touch = useMemo(isTouchDevice, []);
  const allowHoverMotion = !prefersReduced && !touch;

  const { scrollYProgress } = useScroll({
    target: showcaseRef,
    offset: ["start end", "end start"],
  });

  const lettuceY = useTransform(scrollYProgress, [0, 1], prefersReduced ? [0, 0] : [45, -55]);
  const pattyY = useTransform(scrollYProgress, [0, 1], prefersReduced ? [0, 0] : [70, -40]);
  const cheeseY = useTransform(scrollYProgress, [0, 1], prefersReduced ? [0, 0] : [-30, 55]);
  const tomatoY = useTransform(scrollYProgress, [0, 1], prefersReduced ? [0, 0] : [55, -55]);
  const sauceY = useTransform(scrollYProgress, [0, 1], prefersReduced ? [0, 0] : [85, -35]);

  return (
    <section id="craft" className="relative bg-[#0b0b0c] border-t border-white/[0.08] overflow-x-clip">
      {/* Parallax Editorial Showcase */}
      <div
        ref={showcaseRef}
        className="relative max-w-[1440px] mx-auto px-5 sm:px-6 md:px-12 py-24 md:py-40 overflow-hidden"
      >
        {/* Top-left floating lettuce & patty */}
        <motion.img
          src={IMAGES.ingredients.lettuce}
          alt=""
          aria-hidden="true"
          style={{ y: lettuceY }}
          className="pointer-events-none select-none hidden sm:block absolute -left-8 top-8 w-36 md:w-52 object-contain mix-blend-lighten opacity-90"
        />
        <motion.img
          src={IMAGES.ingredients.patty}
          alt=""
          aria-hidden="true"
          style={{ y: pattyY }}
          className="pointer-events-none select-none hidden sm:block absolute left-2 md:left-10 top-32 w-36 md:w-52 object-contain mix-blend-lighten"
        />

        {/* Top-right floating cheese & tomatoes */}
        <motion.img
          src={IMAGES.ingredients.cheese}
          alt=""
          aria-hidden="true"
          style={{ y: cheeseY }}
          className="pointer-events-none select-none hidden sm:block absolute -right-4 top-6 w-36 md:w-48 object-contain mix-blend-lighten opacity-95"
        />
        <motion.img
          src={IMAGES.ingredients.tomato}
          alt=""
          aria-hidden="true"
          style={{ y: tomatoY }}
          className="pointer-events-none select-none hidden sm:block absolute right-2 md:right-8 top-36 w-36 md:w-52 object-contain mix-blend-lighten"
        />

        {/* Lower sauce swirl */}
        <motion.img
          src={IMAGES.ingredients.sauce}
          alt=""
          aria-hidden="true"
          style={{ y: sauceY }}
          className="pointer-events-none select-none hidden md:block absolute left-[20%] bottom-6 w-40 md:w-48 object-contain mix-blend-lighten opacity-90"
        />

        {/* Centered Manifesto Typography */}
        <div className="relative z-10 text-center max-w-[920px] mx-auto py-8">
          <p className="font-mono text-[11px] uppercase tracking-[0.26em] text-[#ff521b] mb-5">
            ( 02 ) THE CRAFT
          </p>
          <h2 className="font-display-tight font-black uppercase text-[clamp(2.5rem,6vw,5.4rem)] text-white">
            <MaskRevealLine>NOTHING RANDOM.</MaskRevealLine>
            <MaskRevealLine delay={0.08}>
              <span className="text-[#ff521b]">EVERYTHING</span>
            </MaskRevealLine>
            <MaskRevealLine delay={0.16}>INTENTIONAL.</MaskRevealLine>
          </h2>
        </div>
      </div>

      {/* 5-Column Ingredient Breakdown */}
      <div className="max-w-[1440px] mx-auto border-t border-white/[0.08]">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5">
          {CRAFT_INGREDIENTS.map((item, idx) => (
            <motion.div
              key={item.num}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              className="group border-b lg:border-b-0 lg:border-r last:border-r-0 border-white/[0.08] px-7 py-10 flex flex-col hover:bg-white/[0.02] transition-colors"
            >
              <div className="h-28 flex items-center justify-center mb-8">
                <motion.div
                  animate={prefersReduced ? undefined : { y: [0, -7, 0] }}
                  transition={
                    prefersReduced
                      ? undefined
                      : {
                          duration: 3.4 + idx * 0.35,
                          repeat: Infinity,
                          ease: "easeInOut",
                          delay: idx * 0.28,
                        }
                  }
                  className="mix-blend-lighten will-change-transform"
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    style={{
                      WebkitMaskImage: "radial-gradient(closest-side, #000 66%, transparent 100%)",
                      maskImage: "radial-gradient(closest-side, #000 66%, transparent 100%)",
                    }}
                    className={`max-h-24 w-auto object-contain transition-transform duration-500 ease-out ${
                      allowHoverMotion
                        ? idx % 2 === 0
                          ? "group-hover:scale-110 group-hover:rotate-3"
                          : "group-hover:scale-110 group-hover:-rotate-3"
                        : ""
                    }`}
                  />
                </motion.div>
              </div>

              <span className="font-mono text-[11px] text-[#ff521b] mb-3 tabular-nums">{item.num}</span>
              <h3 className="font-display font-extrabold uppercase text-[19px] leading-[1.08] text-white mb-4">
                {item.title}
              </h3>
              <p className="text-[14px] leading-relaxed text-white/65 text-pretty">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
