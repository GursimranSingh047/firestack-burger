import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import { SIGNATURE_BURGERS } from "@/data/menuData";

export default function SignatureSeriesSection() {
  return (
    <section id="burgers" className="relative bg-[#0b0b0c] py-24 md:py-32 px-6 md:px-12">
      <div className="max-w-[1440px] mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.26em] text-[#ff521b] mb-4">
              ( 01 ) SIGNATURE SERIES
            </p>
            <h2 className="font-display-tight font-black uppercase text-[clamp(2.6rem,5.2vw,4.5rem)] text-white">
              THREE BURGERS.
              <br />
              <span className="text-[#ff521b]">NO FILLERS.</span>
            </h2>
          </div>

          <p className="text-[14px] md:text-[15px] leading-relaxed text-white/55 max-w-[350px]">
            Each one engineered around a single idea, then refined on the flat iron until nothing
            more can be taken away.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-7">
          {SIGNATURE_BURGERS.map((burger, idx) => (
            <motion.article
              key={burger.num}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="group flex flex-col"
            >
              <a href="#menu" className="block">
                <div className="relative aspect-square overflow-hidden bg-[#121214] border border-white/[0.06]">
                  <img
                    src={burger.image}
                    alt={burger.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute bottom-3 right-4 font-display font-black text-[68px] leading-none text-white/[0.14] select-none"
                  >
                    {burger.num}
                  </span>
                </div>

                <div className="pt-5 pb-6 border-b border-white/[0.08] flex flex-col flex-1">
                  <div className="flex items-center justify-between font-mono text-[12px]">
                    <span className="text-[#ff521b]">{burger.num} —</span>
                    <span className="text-white/85">{burger.price}</span>
                  </div>

                  <div className="mt-3 flex items-center justify-between gap-4">
                    <h3
                      className={`font-display font-extrabold uppercase text-[26px] md:text-[28px] tracking-tight transition-colors ${
                        burger.featured
                          ? "text-[#ff521b]"
                          : "text-white group-hover:text-[#ff521b]"
                      }`}
                    >
                      {burger.title}
                    </h3>
                    <span
                      className={`w-10 h-10 flex items-center justify-center bg-[#ff521b] text-[#0b0b0c] transition-all duration-300 ${
                        burger.featured
                          ? "opacity-100 translate-y-0"
                          : "opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0"
                      }`}
                      aria-hidden="true"
                    >
                      <ArrowUpRight className="w-4 h-4" />
                    </span>
                  </div>

                  <p className="mt-3 text-[13.5px] leading-relaxed text-white/50">
                    {burger.description}
                  </p>
                </div>
              </a>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
