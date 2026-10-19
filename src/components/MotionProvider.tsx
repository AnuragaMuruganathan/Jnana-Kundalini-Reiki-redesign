"use client";

import { LazyMotion, MotionConfig } from "motion/react";

const load = () => import("@/lib/motionFeatures").then((m) => m.default);

/** Motion's animation features load after first paint; components use the slim `m` elements.
    reducedMotion="user" makes every Motion animation follow the visitor's reduce-motion setting. */
export default function MotionProvider({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <LazyMotion features={load} strict>
        {children}
      </LazyMotion>
    </MotionConfig>
  );
}
