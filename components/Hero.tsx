"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { hero } from "@/lib/content";
import { Container } from "./ui/Container";
import { CtaButton } from "./ui/CtaButton";
import { Reticle } from "./Reticle";

/**
 * Hero — the focused-vision thesis. The reticle resolves on load behind the
 * headline and drifts on a subtle parallax as the page scrolls. Everything
 * else is held quiet so the one signature moment carries the weight.
 */
export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  // Gentle parallax: the reticle and copy part slightly as you leave the hero.
  const reticleY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 120]);
  const reticleOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const copyY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -40]);

  // Word-by-word headline entrance.
  const container = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.16, delayChildren: 0.25 } },
  };
  const line = {
    hidden: { opacity: 0, y: reduce ? 0 : 28 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: reduce ? 0 : 0.85, ease: [0.22, 1, 0.36, 1] },
    },
  };

  return (
    <section
      id="top"
      ref={ref}
      className="relative isolate flex min-h-[100svh] items-center overflow-hidden bg-ink pt-28 pb-20"
    >
      {/* Soft radial lift behind the reticle — keeps the dark from going flat. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(58% 55% at 72% 42%, rgba(47,75,108,0.22) 0%, rgba(21,23,27,0) 70%)",
        }}
      />

      {/* Signature reticle — once, here only. */}
      <motion.div
        aria-hidden
        style={{ y: reticleY, opacity: reticleOpacity }}
        className="pointer-events-none absolute right-[-12%] top-1/2 -z-10 hidden w-[min(46rem,70vw)] -translate-y-1/2 md:block lg:right-[2%]"
      >
        <Reticle className="h-auto w-full" />
      </motion.div>

      <Container>
        <motion.div style={{ y: copyY }} className="max-w-3xl">
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="mb-8 font-label text-eyebrow uppercase text-cream-muted"
          >
            {hero.eyebrow}
          </motion.p>

          <motion.h1
            variants={container}
            initial="hidden"
            animate="visible"
            className="font-display text-display-xl font-[450] text-cream"
          >
            {hero.headline.map((part, i) => (
              <span key={i} className="block overflow-hidden">
                <motion.span variants={line} className="block">
                  {/* The second line carries the accent — the resolved target. */}
                  {i === hero.headline.length - 1 ? (
                    <span className="italic text-navy-light">{part}</span>
                  ) : (
                    part
                  )}
                </motion.span>
              </span>
            ))}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: reduce ? 0 : 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.95, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 max-w-xl text-body-lg text-cream-muted"
          >
            {hero.subhead}
          </motion.p>

          {/* Punchy closer — a confident kicker above the call to action. */}
          <motion.div
            initial={{ opacity: 0, y: reduce ? 0 : 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.1, ease: [0.22, 1, 0.36, 1] }}
            className="mt-7 flex items-center gap-3"
          >
            <span className="accent-rule" aria-hidden />
            <p className="font-label text-[0.95rem] font-medium tracking-tight text-cream">
              {hero.punchline}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: reduce ? 0 : 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.25, ease: [0.22, 1, 0.36, 1] }}
            className="mt-9"
          >
            <CtaButton href={hero.cta.href} variant="solid">
              {hero.cta.label}
            </CtaButton>
          </motion.div>
        </motion.div>
      </Container>

      {/* Scroll hint */}
      <div className="absolute inset-x-0 bottom-8 flex justify-center">
        <a
          href="#infor-ln"
          className="group flex flex-col items-center gap-2"
          aria-label={hero.scrollHint}
        >
          <span className="font-label text-[0.68rem] uppercase tracking-[0.2em] text-cream-muted transition-colors group-hover:text-cream">
            {hero.scrollHint}
          </span>
          <span className="h-8 w-px bg-gradient-to-b from-cream-muted/60 to-transparent motion-safe:animate-scroll-hint" />
        </a>
      </div>
    </section>
  );
}
