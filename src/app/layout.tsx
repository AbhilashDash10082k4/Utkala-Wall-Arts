import type { Metadata } from "next";
import "./globals.css";
import { SmoothScroll } from "@/components/site/smooth-scroll";
import { RevealProvider } from "@/components/site/reveal-provider";

export const metadata: Metadata = {
  title: { default: "Utkala Wall Arts | Contemporary Interiors", template: "%s | Utkala Wall Arts" },
  description: "Interior design, wall art, murals, textured panels and custom decor in Odisha.",
  openGraph: {
    title: "Utkala Wall Arts",
    description: "Spaces with character. Details with intention.",
    type: "website",
    locale: "en_IN",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <SmoothScroll />
        <RevealProvider>{children}</RevealProvider>
      </body>
    </html>
  );
}
