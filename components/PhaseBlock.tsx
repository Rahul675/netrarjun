"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import type { PhaseDetail } from "@/lib/content";

const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * One expanded lifecycle phase on the Infor LN engagement page.
 *
 * The phase reveals as a single orchestrated sequence on scroll: the number
 * leads, then the title, then the three parts in turn — one consistent reveal
 * pattern, nothing decorative. The three parts are visually distinct, with
 * "The risk" given a navy-bordered panel so it reads as the honest, knowing
 * part. Honours prefers-reduced-motion by rendering the final state instantly.
 */
export function PhaseBlock({ phase }: { phase: PhaseDetail }) {
  const reduce = useReducedMotion();

  const container: Variants = {
    hidden: {},
    visible: {
      transition: { staggerChildren: reduce ? 0 : 0.09, delayChildren: 0 },
    },
  };

  const item: Variants = {
    hidden: { opacity: 0, y: reduce ? 0 : 18 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: reduce ? 0 : 0.6, ease: EASE },
    },
  };

  return (
    <motion.article
      variants={container}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "0px 0px -15% 0px" }}
      className="grid gap-x-14 gap-y-8 border-t border-cream/12 py-14 lg:grid-cols-12 lg:py-20"
    >
      {/* Number + title */}
      <div className="lg:col-span-4">
        <motion.span
          variants={item}
          className="block font-display text-[3.25rem] font-[450] leading-none tracking-tight text-navy-light"
        >
          {phase.number}
        </motion.span>
        <motion.h2
          variants={item}
          className="mt-4 font-display text-display-m font-[450] text-cream"
        >
          {phase.title}
        </motion.h2>
      </div>

      {/* The three parts */}
      <div className="space-y-7 lg:col-span-8">
        <motion.div variants={item}>
          <p className="font-label text-eyebrow uppercase text-cream-muted">
            What we do
          </p>
          <p className="mt-3 max-w-2xl text-[1.075rem] leading-relaxed text-cream/80">
            {phase.whatWeDo}
          </p>
        </motion.div>

        {/* The risk — distinct, navy-bordered panel. */}
        <motion.div
          variants={item}
          className="max-w-2xl rounded-xl border-l-2 border-navy-light bg-ink-soft/70 px-6 py-5"
        >
          <p className="font-label text-eyebrow uppercase text-navy-light">
            The risk
          </p>
          <p className="mt-3 text-[1.075rem] leading-relaxed text-cream">
            {phase.risk}
          </p>
        </motion.div>

        <motion.div variants={item}>
          <p className="font-label text-eyebrow uppercase text-cream-muted">
            How we de-risk it
          </p>
          <p className="mt-3 max-w-2xl text-[1.075rem] leading-relaxed text-cream/80">
            {phase.deRisk}
          </p>
        </motion.div>
      </div>
    </motion.article>
  );
}
