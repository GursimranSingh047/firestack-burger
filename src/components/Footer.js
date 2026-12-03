import { BrandMark } from "./Navbar";

const SOCIALS = [
  { label: "INSTAGRAM", href: "#top" },
  { label: "TIKTOK", href: "#top" },
  { label: "BEHANCE", href: "#top" },
];

export default function Footer() {
  return (
    <footer className="bg-[#0b0b0c] border-t border-white/[0.1] py-8 px-5 sm:px-6 md:px-12">
      <div className="max-w-[1440px] mx-auto flex flex-col md:flex-row items-center justify-between gap-5 md:gap-6">
        <a href="#top" className="min-h-[44px] flex items-center rounded-sm">
          <BrandMark />
        </a>

        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/65 text-center text-pretty">
          A FICTIONAL BRAND &nbsp;·&nbsp; PORTFOLIO CONCEPT &nbsp;·&nbsp; © 2026 FIRESTACK&nbsp;BURGER
        </p>

        <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-8">
          {SOCIALS.map((s) => (
            <a
              key={s.label}
              href={s.href}
              className="min-h-[44px] inline-flex items-center font-mono text-[11px] uppercase tracking-[0.22em] text-white/75 hover:text-[#ff521b] transition-colors"
            >
              {s.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
