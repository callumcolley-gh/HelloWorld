"use client";

import { motion, useInView } from "motion/react";
import { useRef, useSyncExternalStore, type ReactNode } from "react";
import { usePrefersReducedMotion } from "./usePrefersReducedMotion";

const ease = [0.22, 1, 0.36, 1] as const;
const hidden = { opacity: 0, y: 16 };
const shown = { opacity: 1, y: 0 };

function subscribe() {
  return () => {};
}

/** False during SSR and hydration; true after the client store updates. */
function useIsClient() {
  return useSyncExternalStore(subscribe, () => true, () => false);
}

type RevealProps = {
  children: ReactNode;
  className?: string;
  /** Seconds, used to stagger a few siblings. Keep this small. */
  delay?: number;
  /**
   * `enter` plays on mount (hero, page headers).
   * `scroll` plays when the block crosses into view.
   */
  when?: "enter" | "scroll";
};

/**
 * Subtle fade-up. Isolated so pages stay Server Components.
 * Reduced-motion users get the children with no animation wrapper styles.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  when = "scroll",
}: RevealProps) {
  const reduce = usePrefersReducedMotion();

  if (reduce) {
    return <div className={className}>{children}</div>;
  }

  if (when === "enter") {
    return (
      <motion.div
        data-reveal
        className={className}
        initial={hidden}
        animate={shown}
        transition={{ duration: 0.5, delay, ease }}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <ScrollReveal className={className} delay={delay}>
      {children}
    </ScrollReveal>
  );
}

function ScrollReveal({
  children,
  className,
  delay,
}: {
  children: ReactNode;
  className?: string;
  delay: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, {
    once: true,
    amount: 0.18,
    margin: "0px 0px -48px 0px",
  });
  const isClient = useIsClient();

  // Stay visible through SSR/hydration so content is never hidden without JS.
  // After mount, off-screen blocks hide instantly and fade up when they enter.
  const visible = !isClient || inView;

  return (
    <motion.div
      ref={ref}
      data-reveal
      className={className}
      initial={false}
      animate={visible ? shown : hidden}
      transition={visible ? { duration: 0.5, delay, ease } : { duration: 0 }}
    >
      {children}
    </motion.div>
  );
}
