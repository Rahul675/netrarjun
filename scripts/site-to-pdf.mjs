/**
 * Capture the running site into a single review PDF.
 *
 * The site is animation-heavy: content reveals on scroll (Framer Motion
 * `whileInView`) and one section is pinned to the scroll. To get a faithful
 * static capture we:
 *   1. emulate `prefers-reduced-motion: reduce` — which makes Reveal render its
 *      final state and un-pins the lifecycle timeline (fully revealed), and
 *   2. auto-scroll each page so every `whileInView` (once) fires and stays,
 * then screenshot each route full-height and stitch them into one PDF.
 *
 * Usage: node scripts/site-to-pdf.mjs [baseUrl]
 */
import { launch } from "puppeteer-core";
import { PDFDocument } from "pdf-lib";
import { writeFile } from "node:fs/promises";

const CHROME =
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const BASE = process.argv[2] || "http://localhost:3000";
const OUT = "netrarjun-website-review.pdf";

const ROUTES = [
  { path: "/", label: "Home" },
  { path: "/services/infor-ln", label: "Infor LN engagement" },
  { path: "/products/netram", label: "Netram" },
  { path: "/products/build-brain", label: "Build Brain" },
];

const VIEWPORT_WIDTH = 1440;
const SCALE = 2; // crisp (retina) capture
const PX_TO_PT = 0.75; // 1 CSS px = 0.75pt (96dpi → 72pt)
const MAX_PAGE_PT = 12000; // stay well under the 14400pt PDF page limit

async function autoScroll(page) {
  await page.evaluate(async () => {
    await new Promise((resolve) => {
      let y = 0;
      const step = Math.round(window.innerHeight * 0.85);
      const timer = setInterval(() => {
        window.scrollBy(0, step);
        y += step;
        if (y >= document.body.scrollHeight + window.innerHeight) {
          clearInterval(timer);
          window.scrollTo(0, 0);
          resolve();
        }
      }, 120);
    });
  });
}

async function main() {
  console.log(`Launching Chrome, capturing ${BASE} …`);
  const browser = await launch({
    executablePath: CHROME,
    headless: "new",
    args: ["--no-sandbox", "--force-color-profile=srgb"],
  });

  const pdf = await PDFDocument.create();

  for (const route of ROUTES) {
    const page = await browser.newPage();
    await page.setViewport({
      width: VIEWPORT_WIDTH,
      height: 900,
      deviceScaleFactor: SCALE,
    });
    // Reduced motion → final/static render, timeline un-pinned & fully revealed.
    await page.emulateMediaFeatures([
      { name: "prefers-reduced-motion", value: "reduce" },
    ]);

    const url = `${BASE}${route.path}`;
    process.stdout.write(`  • ${route.label} (${route.path}) … `);
    await page.goto(url, { waitUntil: "networkidle0", timeout: 60000 });
    await page.evaluate(() => document.fonts && document.fonts.ready);
    // Hide the Next.js dev-mode overlay/indicator so it isn't in the capture.
    await page.addStyleTag({
      content:
        "nextjs-portal,#__next-build-watcher,[data-nextjs-toast],[data-next-mark]{display:none!important}",
    });
    await autoScroll(page);
    await new Promise((r) => setTimeout(r, 600)); // settle

    const heightCss = await page.evaluate(
      () => document.documentElement.scrollHeight,
    );
    const shot = await page.screenshot({
      type: "jpeg",
      quality: 92,
      fullPage: true,
    });
    await page.close();

    const img = await pdf.embedJpg(shot);
    const wPt = VIEWPORT_WIDTH * PX_TO_PT;
    const hPt = heightCss * PX_TO_PT;

    // One page when it fits; otherwise slice into stacked pages via draw-offset.
    const slices = Math.max(1, Math.ceil(hPt / MAX_PAGE_PT));
    const sliceHpt = hPt / slices;
    for (let i = 0; i < slices; i++) {
      const p = pdf.addPage([wPt, sliceHpt]);
      p.drawImage(img, {
        x: 0,
        y: sliceHpt - hPt + i * sliceHpt,
        width: wPt,
        height: hPt,
      });
    }
    console.log(`captured (${Math.round(heightCss)}px tall → ${slices} page(s))`);
  }

  await browser.close();
  const bytes = await pdf.save();
  await writeFile(OUT, bytes);
  console.log(
    `\n✓ Wrote ${OUT} (${(bytes.length / 1024 / 1024).toFixed(1)} MB, ${pdf.getPageCount()} pages)`,
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
