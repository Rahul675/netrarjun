"use client";

import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
  useMotionValue,
  type MotionValue,
} from "framer-motion";

/**
 * The Infor LN implementation lifecycle as a scroll-linked phased timeline.
 *
 * The phases are sequential, so the layout makes the order the point — and the
 * motion makes the reader *travel* through it: as the section scrolls up
 * through the viewport, a progress value runs 0 → 1 and the connector fills
 * while each numbered phase lights up in turn (01 → 05). The connector is built
 * from per-node segments, so each segment fills across its own slice of the
 * progress and the endpoints stay pixel-accurate at any content height and at
 * either orientation — horizontal on desktop, vertical on mobile.
 *
 * Phases are always legible (inactive ones are dimmed, not hidden). Honours
 * prefers-reduced-motion by holding the timeline at its completed state.
 */
export function LifecyclePhases({
  phases,
  progress: external,
}: {
  phases: string[];
  /**
   * Optional externally-driven progress (0..1). When a pinning wrapper passes
   * this, the timeline scrubs off the pinned scroll. Otherwise it falls back
   * to its own scroll position as it passes through the viewport.
   */
  progress?: MotionValue<number>;
}) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);

  // Fallback progress when no external value is supplied: the timeline travels
  // from low in the viewport to the upper-middle as you scroll.
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.9", "end 0.35"],
  });

  // With reduced motion, hold the completed state instead of scrubbing.
  const settled = useMotionValue(1);
  const progress: MotionValue<number> = reduce
    ? settled
    : external ?? scrollYProgress;

  return (
    <div ref={ref} className="relative">
      <ol className="grid gap-10 md:grid-cols-5 md:gap-6">
        {phases.map((label, i) => (
          <PhaseItem
            key={label}
            label={label}
            index={i}
            count={phases.length}
            progress={progress}
          />
        ))}
      </ol>
    </div>
  );
}

function PhaseItem({
  label,
  index,
  count,
  progress,
}: {
  label: string;
  index: number;
  count: number;
  progress: MotionValue<number>;
}) {
  const number = String(index + 1).padStart(2, "0");
  const isLast = index === count - 1;

  // Where this node and the next sit along the 0..1 progress track.
  const at = count > 1 ? index / (count - 1) : 0;
  const next = count > 1 ? (index + 1) / (count - 1) : 1;

  // The node lights as progress reaches it; phase 01 is lit from the start.
  const litFrom = index === 0 ? -0.02 : at - 0.06;
  const lit = useTransform(progress, [litFrom, at], [0, 1], { clamp: true });
  const nodeScale = useTransform(lit, [0, 1], [0.5, 1]);
  // Inactive phases stay readable — dimmed, never hidden.
  const textOpacity = useTransform(lit, [0, 1], [0.5, 1]);

  // The connector to the next node fills across this segment's slice.
  const segFill = useTransform(progress, [at, next], [0, 1], { clamp: true });

  return (
    <li className="relative flex items-start gap-4 md:flex-col md:items-center md:gap-0 md:text-center">
      {/* Connector from this node to the next — a dim base with a navy fill
          that advances with scroll. Segment dimensions track the grid gaps
          (gap-10 = 2.5rem vertical, md:gap-6 = 1.5rem horizontal). */}
      {!isLast && (
        <>
          {/* Mobile: vertical */}
          <span
            aria-hidden
            className="pointer-events-none absolute left-[9px] top-[9px] w-px bg-cream/12 md:hidden"
            style={{ height: "calc(100% + 2.5rem)" }}
          />
          <motion.span
            aria-hidden
            className="pointer-events-none absolute left-[9px] top-[9px] w-px origin-top bg-navy-light md:hidden"
            style={{ height: "calc(100% + 2.5rem)", scaleY: segFill }}
          />
          {/* Desktop: horizontal */}
          <span
            aria-hidden
            className="pointer-events-none absolute left-1/2 top-[9px] hidden h-px bg-cream/12 md:block"
            style={{ width: "calc(100% + 1.5rem)" }}
          />
          <motion.span
            aria-hidden
            className="pointer-events-none absolute left-1/2 top-[9px] hidden h-px origin-left bg-navy-light md:block"
            style={{ width: "calc(100% + 1.5rem)", scaleX: segFill }}
          />
        </>
      )}

      {/* Node — the structural marker. The ink ring masks the line so it
          appears to connect node-to-node. A dim base dot sits under the lit
          navy dot, which resolves in as progress reaches this phase. */}
      <span
        aria-hidden
        className="relative z-10 flex h-[18px] w-[18px] shrink-0 items-center justify-center"
      >
        <span className="absolute h-[9px] w-[9px] rounded-full bg-cream/15 ring-4 ring-ink" />
        <motion.span
          className="relative h-[9px] w-[9px] rounded-full bg-navy ring-4 ring-ink"
          style={{ opacity: lit, scale: nodeScale }}
        />
      </span>

      {/* Number (navy accent, matching the industry-card numbering) above the
          terse phase label. Dimmed until this phase becomes active. */}
      <motion.div className="md:mt-5" style={{ opacity: textOpacity }}>
        <span className="block font-label text-eyebrow text-navy-light">
          {number}
        </span>
        <p className="mt-2 text-[1.02rem] leading-snug text-cream md:mx-auto md:max-w-[13rem]">
          {label}
        </p>
      </motion.div>
    </li>
  );
}
