import { BrandMark } from "./Navbar";

const SOCIALS = [
  { label: "INSTAGRAM", href: "#top" },
  { label: "TIKTOK", href: "#top" },
  { label: "BEHANCE", href: "#top" },
];

export default function Footer() {
  return (
    <footer className="bg-[#0b0b0c] border-t border-white/[0.08] py-8 px-6 md:px-12">
      <div className="max-w-[1440px] mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <a href="#top" className="focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#ff521b] rounded-sm">
          <BrandMark />
        </a>

        <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-white/40 text-center">
          A FICTIONAL BRAND &nbsp;·&nbsp; PORTFOLIO CONCEPT &nbsp;·&nbsp; © 2026 FIRESTACK BURGER
        </p>

        <div className="flex items-center gap-8">
          {SOCIALS.map((s) => (
            <a
              key={s.label}
              href={s.href}
              className="font-mono text-[11px] uppercase tracking-[0.22em] text-white/55 hover:text-[#ff521b] transition-colors"
            >
              {s.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
