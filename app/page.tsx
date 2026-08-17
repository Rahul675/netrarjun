import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { InforLN } from "@/components/InforLN";
import { Cascade } from "@/components/Cascade";
import { Products } from "@/components/Products";
import { Proof } from "@/components/Proof";
import { WhoWeAre } from "@/components/WhoWeAre";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

/**
 * The single-page narrative spine, told in one uninterrupted scroll:
 *
 *   Hero (dark)        → focused vision, the promise
 *   Infor LN (dark)    → the pinnacle; authority cascades down from here
 *   Cascade (paper)    → the same expertise, right-sized — Custom Dev
 *   Products (paper)   → Netram & Build Brain, honestly in development
 *   Proof (paper)      → anonymized-but-specific work, clients, partner
 *   Company (dark)     → firm-level credibility, metric count-ups
 *   Contact (dark)     → book a discovery call; early-access capture
 *
 * Dark summit → warm middle → dark close: the descent itself carries the
 * right-sized-fit story.
 */
export default function HomePage() {
  return (
    <>
      {/* Accessibility: skip straight to content for keyboard / SR users. */}
      <a
        href="#infor-ln"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-navy focus:px-5 focus:py-2.5 focus:text-paper-raised"
      >
        Skip to content
      </a>

      <Nav />
      <main>
        <Hero />
        <InforLN />
        <Cascade />
        <Products />
        <Proof />
        <WhoWeAre />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
