import type { Variants } from "motion/react";

/** Page / section choreography used by every view. */
export const page: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
  exit: { opacity: 0, filter: "blur(14px)", scale: 0.985, transition: { duration: 0.35, ease: [0.4, 0, 0.2, 1] } },
};

export const item: Variants = {
  hidden: { opacity: 0, y: 26, scale: 0.965, filter: "blur(10px)" },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    filter: "blur(0px)",
    // spring for movement; filter must never overshoot (negative blur is invalid), so it gets its own tween
    transition: {
      default: { type: "spring", stiffness: 170, damping: 22, mass: 0.9 },
      filter: { type: "tween", duration: 0.55, ease: "easeOut" },
      opacity: { type: "tween", duration: 0.45, ease: "easeOut" },
    },
  },
};
