import type { Metadata } from "next";
import { Fraunces, Inter, Poppins } from "next/font/google";
import "./globals.css";

/**
 * Three typefaces, each with one job:
 *  - Fraunces → display headlines (editorial authority, restrained weight)
 *  - Inter    → body and long-form reading (clean, highly readable)
 *  - Poppins  → tracked uppercase eyebrows, section indices, metric labels
 *               (a professional geometric sans for the small label voice)
 */
const fraunces = Fraunces({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-display",
  axes: ["opsz"],
});

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sans",
});

const poppins = Poppins({
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600"],
  variable: "--font-label",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://netrarjun.com"),
  title: {
    default: "Netrarjun Infotech — Focused vision, the right technology",
    template: "%s · Netrarjun Infotech",
  },
  description:
    "Netrarjun Infotech implements Infor LN enterprise ERP and builds custom software for mid-market companies in construction, real estate, manufacturing, and heavy engineering.",
  keywords: [
    "Infor LN",
    "enterprise ERP implementation",
    "custom software",
    "construction ERP",
    "manufacturing ERP",
    "Netrarjun",
  ],
  openGraph: {
    title: "Netrarjun Infotech",
    description:
      "Focused vision. The right technology. Enterprise ERP and custom software for construction, real estate, manufacturing, and heavy engineering.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${inter.variable} ${poppins.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
