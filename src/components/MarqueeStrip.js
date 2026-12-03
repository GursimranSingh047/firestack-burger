import { useState } from "react";

const ITEMS = [
  { text: "SMASHED TO ORDER", outline: false },
  { text: "CAST IRON SEAR", outline: true },
  { text: "ZERO COMPROMISE", outline: false },
  { text: "AGED CHEDDAR", outline: true },
  { text: "FLAME FORGED", outline: false },
  { text: "BRIOCHE GLAZED", outline: true },
];

function MarqueePass() {
  return (
    <div className="flex items-center shrink-0">
      {ITEMS.map((item, idx) => (
        <div key={idx} className="flex items-center">
          <span
            className={`font-display font-black uppercase tracking-[-0.02em] text-[clamp(2rem,4.2vw,3.5rem)] px-6 whitespace-nowrap ${
              item.outline ? "text-outline-white" : "text-white"
            }`}
          >
            {item.text}
          </span>
          <span className="text-[#ff521b] text-2xl select-none" aria-hidden="true">
            ✦
          </span>
        </div>
      ))}
    </div>
  );
}

export default function MarqueeStrip() {
  const [running, setRunning] = useState(true);

  return (
    <div
      className="marquee-wrapper relative border-y border-white/[0.08] bg-[#0b0b0c] py-6 overflow-hidden select-none"
      aria-label="Brand highlights ticker"
    >
      <div className="marquee-track" data-running={running ? "true" : "false"}>
        <MarqueePass />
        <MarqueePass />
      </div>

      <button
        type="button"
        onClick={() => setRunning((r) => !r)}
        aria-label={running ? "Pause ticker animation" : "Play ticker animation"}
        className="sr-only focus:not-sr-only focus:absolute focus:right-4 focus:top-2 focus:z-20 bg-[#141416] border border-white/25 px-3 py-1.5 font-mono text-[11px] uppercase tracking-widest text-white"
      >
        {running ? "Pause" : "Play"}
      </button>
    </div>
  );
}
