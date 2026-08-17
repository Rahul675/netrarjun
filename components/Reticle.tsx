"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";

/**
 * The site's signature element — used exactly once, in the hero.
 *
 * A thin-stroke precision reticle that animates from diffuse to converged on
 * load: outer rings tighten inward and a single navy aim-point resolves at the
 * center. This is Arjun's eye-of-the-bird, literalized with restraint — the
 * focused-vision thesis rendered as one quiet, intentional moment.
 *
 * Purely decorative, so it is hidden from assistive technology.
 */
export function Reticle({ className = "" }: { className?: string }) {
  const reduce = useReducedMotion();

  // Each ring contracts from a larger radius to its final one as it fades in.
  const ring = (finalR: number, fromR: number, delay: number): Variants => ({
    hidden: { opacity: 0, scale: reduce ? 1 : fromR / finalR },
    visible: {
      opacity: 0.9,
      scale: 1,
      transition: {
        duration: reduce ? 0 : 1.5,
        delay: reduce ? 0 : delay,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  });

  const stroke = "#3D5F85";

  return (
    <motion.svg
      className={className}
      viewBox="0 0 400 400"
      fill="none"
      aria-hidden
      initial="hidden"
      animate="visible"
    >
      {/* Concentric focus rings, contracting inward. */}
      <motion.circle
        cx="200"
        cy="200"
        r="184"
        stroke={stroke}
        strokeOpacity="0.18"
        strokeWidth="1"
        variants={ring(184, 230, 0.05)}
        style={{ originX: "200px", originY: "200px" }}
      />
      <motion.circle
        cx="200"
        cy="200"
        r="132"
        stroke={stroke}
        strokeOpacity="0.3"
        strokeWidth="1"
        variants={ring(132, 200, 0.18)}
        style={{ originX: "200px", originY: "200px" }}
      />
      <motion.circle
        cx="200"
        cy="200"
        r="80"
        stroke={stroke}
        strokeOpacity="0.5"
        strokeWidth="1.25"
        variants={ring(80, 150, 0.32)}
        style={{ originX: "200px", originY: "200px" }}
      />

      {/* Crosshair ticks — short, only at the cardinal points. */}
      <motion.g
        stroke={stroke}
        strokeOpacity="0.55"
        strokeWidth="1.25"
        variants={{
          hidden: { opacity: 0 },
          visible: {
            opacity: 1,
            transition: { duration: reduce ? 0 : 0.6, delay: reduce ? 0 : 0.6 },
          },
        }}
      >
        <line x1="200" y1="34" x2="200" y2="58" />
        <line x1="200" y1="342" x2="200" y2="366" />
        <line x1="34" y1="200" x2="58" y2="200" />
        <line x1="342" y1="200" x2="366" y2="200" />
      </motion.g>

      {/* The aim-point: the single thing in focus. */}
      <motion.circle
        cx="200"
        cy="200"
        r="5"
        fill="#2F4B6C"
        variants={{
          hidden: { opacity: 0, scale: 0 },
          visible: {
            opacity: 1,
            scale: 1,
            transition: {
              duration: reduce ? 0 : 0.5,
              delay: reduce ? 0 : 0.9,
              ease: [0.22, 1, 0.36, 1],
            },
          },
        }}
        style={{ originX: "200px", originY: "200px" }}
      />
    </motion.svg>
  );
}
