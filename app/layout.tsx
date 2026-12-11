import type { Metadata } from "next";
import "@fontsource-variable/manrope/wght.css";
import "@fontsource-variable/plus-jakarta-sans/wght.css";
import "lenis/dist/lenis.css";
import "./globals.css";
import { WhatsAppChat } from "./components/whatsapp-chat";

export const metadata: Metadata = {
  title: "P.C. Chemicals & Minerals | Industrial Raw Materials, Delhi",
  description:
    "Explore industrial chemicals and minerals from P.C. Chemicals & Minerals in Delhi, including barytes, silica, talc, titanium dioxide, magnesium carbonate and zinc stearate.",
  icons: { icon: "/images/icon.png" },
  openGraph: {
    title: "P.C. Chemicals & Minerals",
    description: "Industrial chemicals and minerals for manufacturing.",
    type: "website",
    images: [{ url: "https://www.pcchemicalsandminerals.com/img/banner/1.jpg" }],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-IN">
      <body>
        {children}
        <WhatsAppChat />
      </body>
    </html>
  );
}
