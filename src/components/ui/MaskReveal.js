import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1];

export function MaskRevealLine({
  children,
  delay = 0,
  immediate = false,
  className = "",
}) {
  const clipRef = useRef(null);
  const prefersReduced = useReducedMotion();
  const inView = useInView(clipRef, { once: true, amount: 0.1 });

  if (prefersReduced) {
    return <span className={`block ${className}`}>{children}</span>;
  }

  const visible = immediate || inView;

  return (
    <span
      ref={clipRef}
      className={`block overflow-hidden pb-[0.06em] -mb-[0.06em] ${className}`}
    >
      <motion.span
        className="block will-change-transform"
        initial={{ y: "105%", opacity: 0 }}
        animate={visible ? { y: "0%", opacity: 1 } : { y: "105%", opacity: 0 }}
        transition={{ duration: 0.72, delay, ease: EASE }}
      >
        {children}
      </motion.span>
    </span>
  );
}
