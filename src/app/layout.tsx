import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://utkalawallarts.com"),
  title: {
    default: "Utkala Wall Arts | Thoughtful Interiors & Wall Expressions",
    template: "%s | Utkala Wall Arts",
  },
  description:
    "Thoughtful interior design, wall art, murals, textured panels and custom decor in Bhubaneswar, Odisha. Tell us about your space and request a tailored quotation.",
  openGraph: {
    title: "Utkala Wall Arts",
    description: "Thoughtful interiors. Distinctive wall expressions.",
    type: "website",
    locale: "en_IN",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
