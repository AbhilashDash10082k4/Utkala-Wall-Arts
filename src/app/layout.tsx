import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";
import { SmoothScroll } from "@/components/site/smooth-scroll";
import { RevealProvider } from "@/components/site/reveal-provider";
import { SITE_URL } from "@/lib/site-data";

const display = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

const sans = Manrope({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Utkala Wall Arts | Interior Design in Bhubaneswar, Odisha",
    template: "%s | Utkala Wall Arts",
  },
  description:
    "Interior design in Bhubaneswar, Odisha — bespoke residential and commercial interiors, custom wall art, murals, 3D wall panels and turnkey execution.",
  keywords: [
    "interior design",
    "interior design in Bhubaneswar",
    "interior designer Bhubaneswar",
    "wall art Bhubaneswar",
    "3D wall panels Odisha",
    "custom murals Bhubaneswar",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    title: "Utkala Wall Arts | Interior Design in Bhubaneswar",
    description: "Thoughtful interior design, expressive walls and crafted details in Bhubaneswar, Odisha.",
    type: "website",
    locale: "en_IN",
    url: "/",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable}`}>
      <body>
        <SmoothScroll />
        <RevealProvider>{children}</RevealProvider>
      </body>
    </html>
  );
}
