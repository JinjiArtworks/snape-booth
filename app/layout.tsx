import type { Metadata, Viewport } from "next";
import { League_Spartan, Manrope, Instrument_Serif } from "next/font/google";
import "./globals.css";

// League Spartan echoes the geometric SNAPE.BOOTH wordmark. Instrument Serif
// italic is the "reflection": one soft, expressive word set against the heavy
// sans, the way the mirror room softens a hard black box. Manrope for reading.
const display = League_Spartan({ subsets: ["latin"], weight: ["500", "700", "800"], variable: "--f-display" });
const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["italic", "normal"], variable: "--f-serif" });
const body = Manrope({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--f-body" });

export const metadata: Metadata = {
  title: "Snape Booth · 300° Mirror Photo Booth in Bandung",
  description:
    "A 300° mirror room photo booth with chrome props, unlimited prints and instant soft files via QR. For weddings, graduations, brand activations and private celebrations in Bandung.",
  openGraph: {
    title: "Snape Booth · Step inside the mirror room",
    description: "More than just a photobooth. It's an experience.",
    images: ["/img/chrome-solo.webp"],
    type: "website",
  },
};

export const viewport: Viewport = { themeColor: "#0a0a0a" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${serif.variable} ${body.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
