import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import { MaskRevealLine } from "@/components/ui/MaskReveal";
import { MENU_EDITIONS } from "@/data/menuData";

export default function EditionsSection() {
  return (
    <section id="menu" className="relative bg-[#0b0b0c] py-20 md:py-28 px-5 sm:px-6 md:px-12 overflow-x-clip">
      <div className="max-w-[1440px] mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.26em] text-[#ff521b] mb-3">
              ( 04 ) THE MENU
            </p>
            <h2 className="font-display-tight font-black uppercase text-[clamp(3rem,6vw,5.2rem)] text-[#ff521b]">
              <MaskRevealLine>EDITIONS.</MaskRevealLine>
            </h2>
          </div>

          <p className="text-[14px] md:text-[15px] leading-relaxed text-white/68 max-w-[340px] text-pretty">
            Five things we refuse to stop making. Prices inclusive of&nbsp;flame.
          </p>
        </div>

        <div className="border-t border-white/[0.1]">
          {MENU_EDITIONS.map((item, idx) => (
            <motion.div
              key={item.num}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className="group border-b border-white/[0.1] py-6 px-2 sm:px-3 md:px-6 grid grid-cols-[28px_76px_1fr] md:grid-cols-[48px_124px_1.15fr_1.4fr_100px_44px] items-center gap-3.5 sm:gap-4 md:gap-8 hover:bg-white/[0.025] hover:border-b-[#ff521b]/40 transition-colors"
            >
              <span className="font-mono text-[11px] text-[#ff521b] tabular-nums">{item.num}</span>

              <div className="w-[76px] h-[68px] sm:w-[84px] sm:h-[72px] md:w-[118px] md:h-[96px] overflow-hidden bg-[#121214] border border-white/[0.08] group-hover:border-[#ff521b]/45 transition-colors shrink-0">
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              <div className="min-w-0">
                <h3 className="font-display font-extrabold uppercase text-[20px] sm:text-[22px] md:text-[27px] leading-none text-white group-hover:text-[#ff521b] transition-colors">
                  {item.title}
                </h3>
                <p className="md:hidden mt-2 text-[13.5px] leading-relaxed text-white/65 text-pretty">
                  {item.description}
                </p>
                <div className="md:hidden mt-3 flex items-center justify-between gap-4">
                  <span className="font-mono text-[15px] text-white group-hover:text-[#ff521b] transition-colors tabular-nums">
                    {item.price}
                  </span>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="w-4 h-4 text-white/50 group-hover:text-[#ff521b] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                  />
                </div>
              </div>

              <p className="hidden md:block text-[14px] leading-relaxed text-white/65 group-hover:text-white/85 transition-colors text-pretty">
                {item.description}
              </p>

              <span className="hidden md:block font-mono text-[16px] text-white/95 group-hover:text-[#ff521b] text-right tabular-nums transition-colors">
                {item.price}
              </span>

              <div className="hidden md:flex justify-end">
                <span
                  aria-hidden="true"
                  className="w-9 h-9 border border-white/15 flex items-center justify-center text-white/55 group-hover:border-[#ff521b] group-hover:bg-[#ff521b] group-hover:text-[#0b0b0c] transition-all duration-300"
                >
                  <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
