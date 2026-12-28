"use client";

import type { ReactNode } from "react";
import { LazyMotion, MotionConfig } from "motion/react";

const loadFeatures = () => import("../animations/motion-features").then((mod) => mod.default);

/**
 * Motion, for the gallery's filterable grid only: template pages never download it. Respects the user's
 * reduced-motion preference; `strict` makes an accidental full `motion.*` import fail loudly.
 */
export function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <LazyMotion features={loadFeatures} strict>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  );
}
