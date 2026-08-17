"use client";

import { useState } from "react";
import type { Org } from "@/lib/content";

/**
 * Renders a client / partner mark.
 *
 * If a logo path is provided AND the file loads, it's shown in a neutral card
 * so logos with differing aspect ratios and baked-in backgrounds sit evenly.
 * If there's no logo — or the file is missing/broken — it gracefully falls
 * back to the organization name set in the display face. This keeps the site
 * presentable before the real logo files are dropped into /public/clients.
 *
 * For the cleanest result, supply transparent-background PNGs or SVGs.
 */
export function ClientMark({ org }: { org: Org }) {
  const [showLogo, setShowLogo] = useState(Boolean(org.logo));

  const nameMark = (
    <span className="font-display text-[1.4rem] font-[450] leading-tight tracking-tight text-ink-text">
      {org.name}
    </span>
  );

  if (org.logo && showLogo) {
    return (
      <div className="flex h-24 items-center justify-center rounded-xl border border-ink-text/10 bg-white px-6 py-5">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={org.logo}
          alt={org.name}
          loading="lazy"
          onError={() => setShowLogo(false)}
          className="max-h-14 w-auto max-w-full object-contain"
        />
      </div>
    );
  }

  return nameMark;
}
