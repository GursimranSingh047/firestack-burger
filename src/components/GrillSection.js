import { motion } from "framer-motion";
import { IMAGES } from "@/config/assets";
import { GRILL_STATS } from "@/data/menuData";

export default function GrillSection() {
  return (
    <section id="grill" className="relative bg-[#0b0b0c] py-16 md:py-24 px-4 md:px-8">
      <div className="relative max-w-[1440px] mx-auto overflow-hidden border border-white/[0.08] min-h-[540px] md:min-h-[640px] flex items-center">
        {/* Background sear & flame photo */}
        <img
          src={IMAGES.grillBg}
          alt="Smash burger patty searing on a flame-heated flat iron grill"
          loading="lazy"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />

        {/* Directional dark scrim for sharp text contrast */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0b0b0c] via-[#0b0b0c]/80 to-[#0b0b0c]/20"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0b0b0c]/85 via-transparent to-[#0b0b0c]/40"
        />

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="relative z-10 w-full px-7 py-16 md:px-16 md:py-20 max-w-[780px]"
        >
          <p className="font-mono text-[11px] uppercase tracking-[0.26em] text-[#ff521b] mb-5">
            ( 03 ) THE GRILL
          </p>

          <h2 className="font-display-tight font-black uppercase text-[clamp(3.2rem,7vw,6.2rem)] text-white">
            FLAME.
            <br />
            HEAT.
            <br />
            <span className="text-[#ff521b]">FLAVOR.</span>
          </h2>

          <p className="mt-6 text-[16px] md:text-[18px] text-white/80 text-pretty">
            Grilled hot. Served fresh. Made for the&nbsp;moment.
          </p>

          <div className="mt-12 pt-8 border-t border-white/15 flex flex-wrap gap-8 sm:gap-12 md:gap-16">
            {GRILL_STATS.map((stat) => (
              <div key={stat.label}>
                <div className="font-display font-black text-[34px] md:text-[42px] leading-none text-white tabular-nums">
                  {stat.value}
                </div>
                <div className="mt-2 font-mono text-[11px] uppercase tracking-[0.2em] text-white/70">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
