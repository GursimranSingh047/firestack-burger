import { useMemo, useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import { MaskRevealLine } from "@/components/ui/MaskReveal";
import { SIGNATURE_BURGERS } from "@/data/menuData";
import { isTouchDevice } from "@/lib/webgl";

const TILT_SPRING = { stiffness: 240, damping: 24, mass: 0.4 };

function SignatureCard({ burger, idx, interactive }) {
  const cardRef = useRef(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rawRx = useMotionValue(0);
  const rawRy = useMotionValue(0);
  const rotateX = useSpring(rawRx, TILT_SPRING);
  const rotateY = useSpring(rawRy, TILT_SPRING);

  const spotlightBorder = useMotionTemplate`radial-gradient(280px circle at ${mouseX}px ${mouseY}px, rgba(255, 82, 27, 0.72), transparent 65%)`;
  const spotlightGlow = useMotionTemplate`radial-gradient(260px circle at ${mouseX}px ${mouseY}px, rgba(255, 82, 27, 0.1), transparent 70%)`;

  const handleMove = (e) => {
    if (!interactive || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;
    mouseX.set(px);
    mouseY.set(py);

    const nx = (px / Math.max(1, rect.width)) * 2 - 1;
    const ny = (py / Math.max(1, rect.height)) * 2 - 1;
    rawRx.set(-ny * 5);
    rawRy.set(nx * 5);
  };

  const handleLeave = () => {
    rawRx.set(0);
    rawRy.set(0);
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay: idx * 0.08 }}
      style={interactive ? { perspective: 950 } : undefined}
      className="flex flex-col min-w-0"
    >
      <motion.div
        ref={cardRef}
        onPointerMove={handleMove}
        onPointerLeave={handleLeave}
        style={
          interactive
            ? { rotateX, rotateY, transformStyle: "preserve-3d" }
            : undefined
        }
        className="group relative p-px will-change-transform flex flex-col flex-1"
      >
        {/* Warm orange cursor-tracking spotlight border */}
        {interactive && (
          <motion.div
            aria-hidden="true"
            style={{ background: spotlightBorder }}
            className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          />
        )}

        <a
          href="#menu"
          className="relative z-10 flex flex-col flex-1 bg-[#0b0b0c] p-3 md:p-4 border border-white/[0.08] group-hover:border-transparent transition-colors"
        >
          {/* Subtle inner warm spotlight */}
          {interactive && (
            <motion.div
              aria-hidden="true"
              style={{ background: spotlightGlow }}
              className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            />
          )}

          <div className="relative aspect-square overflow-hidden bg-[#121214] border border-white/[0.08]">
            <img
              src={burger.image}
              alt={burger.title}
              loading="lazy"
              className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent"
            />
            <span
              aria-hidden="true"
              className="absolute bottom-3 right-4 font-display font-black text-[64px] md:text-[68px] leading-none text-white/[0.38] select-none tabular-nums"
            >
              {burger.num}
            </span>
          </div>

          <div className="relative z-10 pt-5 pb-4 border-b border-white/[0.1] flex flex-col flex-1">
            <div className="flex items-center justify-between font-mono text-[12px] tabular-nums">
              <span className="text-[#ff521b]">{burger.num} —</span>
              <span className="text-white/90">{burger.price}</span>
            </div>

            <div className="mt-3 flex items-center justify-between gap-4">
              <h3
                className={`font-display font-extrabold uppercase text-[24px] md:text-[28px] tracking-tight transition-colors ${
                  burger.featured
                    ? "text-[#ff521b]"
                    : "text-white group-hover:text-[#ff521b]"
                }`}
              >
                {burger.title}
              </h3>
              <span
                className={`w-10 h-10 shrink-0 flex items-center justify-center bg-[#ff521b] text-[#0b0b0c] transition-all duration-300 ${
                  burger.featured
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0"
                }`}
                aria-hidden="true"
              >
                <ArrowUpRight className="w-4 h-4" />
              </span>
            </div>

            <p className="mt-3 text-[14px] leading-relaxed text-white/65 text-pretty">
              {burger.description}
            </p>
          </div>
        </a>
      </motion.div>
    </motion.article>
  );
}

export default function SignatureSeriesSection() {
  const prefersReduced = useReducedMotion();
  const touch = useMemo(isTouchDevice, []);
  const interactive = !prefersReduced && !touch;

  return (
    <section id="burgers" className="relative bg-[#0b0b0c] py-20 md:py-32 px-5 sm:px-6 md:px-12 overflow-x-clip">
      <div className="max-w-[1440px] mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 md:gap-8">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.26em] text-[#ff521b] mb-4">
              ( 01 ) SIGNATURE SERIES
            </p>
            <h2 className="font-display-tight font-black uppercase text-[clamp(2.5rem,5.2vw,4.5rem)] text-white">
              <MaskRevealLine>THREE BURGERS.</MaskRevealLine>
              <MaskRevealLine delay={0.09}>
                <span className="text-[#ff521b]">NO FILLERS.</span>
              </MaskRevealLine>
            </h2>
          </div>

          <p className="text-[14px] md:text-[15px] leading-relaxed text-white/68 max-w-[360px] text-pretty">
            Each one engineered around a single idea, then refined on the flat iron until nothing
            more can be taken&nbsp;away.
          </p>
        </div>

        <div className="mt-12 md:mt-14 grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-7">
          {SIGNATURE_BURGERS.map((burger, idx) => (
            <SignatureCard
              key={burger.num}
              burger={burger}
              idx={idx}
              interactive={interactive}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
