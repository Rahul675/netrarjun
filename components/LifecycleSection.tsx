"use client";

import { type ReactNode, useRef } from "react";
import {
  useScroll,
  useTransform,
  useReducedMotion,
  useMotionValue,
} from "framer-motion";
import { LifecyclePhases } from "./LifecyclePhases";
import { CtaButton } from "./ui/CtaButton";

/**
 * Pinned "scrollytelling" scene for the Infor LN pinnacle.
 *
 * The whole view — the frozen content passed as `children` (the industries
 * grid) plus the lifecycle timeline — is held static in the viewport while the
 * reader scrolls, and during that pinned span the five phases reveal in order
 * (01 → 05). The reveal completes a beat before the pin releases, so the full
 * scene is shown before the next section scrolls up.
 *
 * The scene is centered in the area below the fixed nav so it never collides
 * with it. The pin is a progressive enhancement: with prefers-reduced-motion we
 * drop the track and render the completed scene in normal flow.
 */
export function LifecycleSection({
  eyebrow,
  phases,
  linkHref,
  linkLabel,
  children,
}: {
  eyebrow: string;
  phases: string[];
  linkHref: string;
  linkLabel: string;
  /** Frozen content shown above the timeline within the pin (the cards). */
  children: ReactNode;
}) {
  const reduce = useReducedMotion();
  const trackRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  });
  // Small lead-in while the scene settles, reveal across the middle, then hold
  // the completed state before the pin releases.
  const reveal = useTransform(scrollYProgress, [0.12, 0.82], [0, 1], {
    clamp: true,
  });
  const settled = useMotionValue(1);

  const scene = (
    <>
      {children}
      <div className="mt-14">
        <p className="font-label text-eyebrow uppercase text-cream-muted">
          {eyebrow}
        </p>
        <div className="mt-10">
          <LifecyclePhases
            phases={phases}
            progress={reduce ? settled : reveal}
          />
        </div>
        <div className="mt-10">
          <CtaButton href={linkHref} variant="link">
            {linkLabel}
          </CtaButton>
        </div>
      </div>
    </>
  );

  // Reduced motion: no pin, completed state, normal flow.
  if (reduce) {
    return <div className="mt-16">{scene}</div>;
  }

  return (
    // The track gives the pin its scroll length; the sticky scene freezes the
    // whole view (cards + timeline) centered below the nav while the phases
    // reveal, then releases to the next section.
    <div ref={trackRef} className="relative mt-16 h-[190vh]">
      <div className="sticky top-[4.5rem] flex min-h-[calc(100vh-4.5rem)] flex-col justify-center py-8">
        {scene}
      </div>
    </div>
  );
}
