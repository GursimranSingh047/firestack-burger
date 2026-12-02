import { useMemo, useRef } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import { isTouchDevice } from "@/lib/webgl";

const SPRING = { stiffness: 260, damping: 20, mass: 0.28 };

export default function MagneticButton({
  href,
  onClick,
  className = "",
  innerClassName = "inline-flex items-center gap-2.5",
  strength = 0.26,
  children,
  ...rest
}) {
  const ref = useRef(null);
  const prefersReduced = useReducedMotion();
  const touch = useMemo(isTouchDevice, []);
  const disabled = prefersReduced || touch;

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, SPRING);
  const y = useSpring(rawY, SPRING);
  const innerX = useTransform(x, (v) => v * 0.35);
  const innerY = useTransform(y, (v) => v * 0.35);

  const handleMove = (e) => {
    if (disabled || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    const maxPull = 9;
    rawX.set(Math.max(-maxPull, Math.min(maxPull, dx * strength)));
    rawY.set(Math.max(-maxPull, Math.min(maxPull, dy * strength)));
  };

  const handleLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  const Component = href ? motion.a : motion.button;

  return (
    <Component
      ref={ref}
      href={href}
      type={href ? undefined : "button"}
      onClick={onClick}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      style={disabled ? undefined : { x, y }}
      className={`inline-flex items-center justify-center will-change-transform ${className}`}
      {...rest}
    >
      <motion.span
        style={disabled ? undefined : { x: innerX, y: innerY }}
        className={`pointer-events-none ${innerClassName}`}
      >
        {children}
      </motion.span>
    </Component>
  );
}
