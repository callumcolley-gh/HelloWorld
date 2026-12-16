"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { FruitSlice } from "@/components/work/FruitSlice";
import { usePrefersReducedMotion } from "@/components/motion/usePrefersReducedMotion";

function LockPageScroll() {
  useEffect(() => {
    const html = document.documentElement;
    const body = document.body;
    const prevHtml = html.style.overflow;
    const prevBody = body.style.overflow;
    const prevOverscroll = html.style.overscrollBehavior;
    html.style.overflow = "hidden";
    body.style.overflow = "hidden";
    html.style.overscrollBehavior = "none";
    body.classList.add("work-hold");
    return () => {
      html.style.overflow = prevHtml;
      body.style.overflow = prevBody;
      html.style.overscrollBehavior = prevOverscroll;
      body.classList.remove("work-hold");
    };
  }, []);
  return null;
}

/**
 * Full-viewport /work holding screen: uploading copy + Palmo-style hover slice.
 */
export function WorkPlayground() {
  const reduce = usePrefersReducedMotion();
  const [score, setScore] = useState(0);

  const copy = (
    <div className="pointer-events-none relative z-10 mx-auto max-w-lg px-6 text-center">
      <p className="text-h3 font-semibold text-foreground">
        I&apos;m uploading my work soon.
      </p>
      <p className="mt-3 text-lg text-muted">
        {reduce
          ? "Case studies are going up shortly. Check back in a bit."
          : "Case studies are going up shortly. Move your cursor to slice some fruit while you wait."}
      </p>
    </div>
  );

  return (
    <section
      className="relative h-[calc(100dvh-4.25rem)] overflow-hidden"
      role="status"
      aria-live="polite"
    >
      <LockPageScroll />
      {!reduce && <FruitSlice onScore={setScore} />}
      {reduce ? (
        <div className="flex h-full items-center justify-center">{copy}</div>
      ) : (
        <motion.div
          className="pointer-events-none flex h-full items-center justify-center"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          {copy}
        </motion.div>
      )}
      <div className="pointer-events-none absolute bottom-8 left-1/2 z-20 flex -translate-x-1/2 items-baseline gap-2 rounded-full border border-line bg-background/90 px-4 py-2 backdrop-blur-md">
        <span className="text-xs font-medium tracking-wider text-muted uppercase">
          Score
        </span>
        <span className="text-xl font-semibold tabular-nums text-foreground">
          {score}
        </span>
      </div>
    </section>
  );
}

/**
 * Homepage Selected work overlay — no game, just a holding message.
 */
export function ComingSoonOverlay() {
  const reduce = usePrefersReducedMotion();
  const copy = (
    <p className="text-h3 font-semibold text-foreground">Coming soon...</p>
  );

  return (
    <div
      className="absolute inset-0 z-30 flex items-center justify-center bg-background/55"
      role="status"
      aria-live="polite"
    >
      {reduce ? (
        copy
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        >
          {copy}
        </motion.div>
      )}
    </div>
  );
}
