import { useEffect, useState } from "react";
import MagneticButton from "@/components/ui/MagneticButton";

const NAV_LINKS = [
  { num: "01", label: "BURGERS", href: "#burgers", id: "burgers" },
  { num: "02", label: "CRAFT", href: "#craft", id: "craft" },
  { num: "03", label: "GRILL", href: "#grill", id: "grill" },
  { num: "04", label: "MENU", href: "#menu", id: "menu" },
];

export function BrandMark() {
  return (
    <div className="flex items-center gap-3">
      <span className="w-9 h-9 rounded-md border border-[#ff521b]/80 bg-[#141416] flex items-center justify-center shrink-0">
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" aria-hidden="true">
          <path d="M5 10.5C5 7.4 8.1 5.5 12 5.5C15.9 5.5 19 7.4 19 10.5H5Z" fill="#ff521b" />
          <rect x="4" y="12.2" width="16" height="2.4" rx="1.2" fill="#ffffff" />
          <path d="M5.5 16.2H18.5C18.5 18 17 19.5 15 19.5H9C7 19.5 5.5 18 5.5 16.2Z" fill="#ff521b" />
        </svg>
      </span>
      <span className="font-display font-extrabold uppercase tracking-tight text-[17px] text-white">
        FIRESTACK <span className="text-[#ff521b]">BURGER</span>
      </span>
    </div>
  );
}

export default function Navbar() {
  const [activeId, setActiveId] = useState("burgers");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_LINKS.map((l) => document.getElementById(l.id)).filter(Boolean);
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target?.id) setActiveId(visible.target.id);
      },
      { rootMargin: "-35% 0px -45% 0px", threshold: [0.1, 0.3, 0.6] }
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 border-b ${
        scrolled
          ? "bg-[#0b0b0c]/85 backdrop-blur-md border-white/[0.08]"
          : "bg-gradient-to-b from-[#0b0b0c]/90 to-transparent border-white/[0.04]"
      }`}
    >
      <div className="max-w-[1440px] mx-auto h-[72px] px-6 md:px-12 flex items-center justify-between gap-6">
        <a href="#top" className="focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#ff521b] rounded-sm">
          <BrandMark />
        </a>

        <nav aria-label="Primary" className="hidden md:flex items-center gap-10">
          {NAV_LINKS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                className={`font-mono text-[11px] uppercase tracking-[0.22em] transition-colors ${
                  isActive ? "text-[#ff521b]" : "text-white/60 hover:text-white"
                }`}
              >
                <span className={isActive ? "text-[#ff521b]" : "text-white/40"}>{item.num}</span>{" "}
                {item.label}
              </a>
            );
          })}
        </nav>

        <MagneticButton
          href="#menu"
          strength={0.22}
          className="bg-[#ff521b] hover:bg-[#ff6a33] text-[#0b0b0c] font-mono text-[11px] font-bold uppercase tracking-[0.2em] px-5 py-3 transition-colors shrink-0"
        >
          GET HUNGRY
        </MagneticButton>
      </div>
    </header>
  );
}
