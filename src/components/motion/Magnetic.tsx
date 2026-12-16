"use client";

import { motion, useMotionValue, useSpring } from "motion/react";
import type { PointerEvent, ReactNode } from "react";
import { usePrefersReducedMotion } from "./usePrefersReducedMotion";

type MagneticProps = {
  children: ReactNode;
  className?: string;
};

/**
 * Slight cursor pull for primary CTAs. Disabled for reduced motion and
 * for non-mouse pointers so tap targets do not shift under a finger.
 */
export function Magnetic({ children, className }: MagneticProps) {
  const reduce = usePrefersReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 260, damping: 22, mass: 0.35 });
  const springY = useSpring(y, { stiffness: 260, damping: 22, mass: 0.35 });

  if (reduce) {
    return <span className={className}>{children}</span>;
  }

  function onPointerMove(event: PointerEvent<HTMLSpanElement>) {
    if (event.pointerType !== "mouse") return;
    const rect = event.currentTarget.getBoundingClientRect();
    x.set((event.clientX - (rect.left + rect.width / 2)) * 0.2);
    y.set((event.clientY - (rect.top + rect.height / 2)) * 0.2);
  }

  function onPointerLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.span
      className={className}
      style={{ x: springX, y: springY, display: "inline-flex" }}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
    >
      {children}
    </motion.span>
  );
}
