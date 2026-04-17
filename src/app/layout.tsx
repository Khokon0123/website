import type { Metadata } from "next";
import { playfair, inter } from "@/lib/fonts";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import CartDrawer from "@/components/layout/CartDrawer";
import SmoothScroll from "@/components/ui/SmoothScroll";

export const metadata: Metadata = {
  title: "KitKing — Premium Football Jerseys",
  description:
    "The premium destination for official and custom football jerseys. Shop Premier League, La Liga, and International kits from the world's greatest clubs.",
  keywords: "football jerseys, Premier League, La Liga, International, custom kits",
  openGraph: {
    title: "KitKing — Premium Football Jerseys",
    description:
      "Official kits from the world's greatest clubs. Premier League, La Liga, and International.",
    type: "website",
    siteName: "KitKing",
  },
  twitter: {
    card: "summary_large_image",
    title: "KitKing — Premium Football Jerseys",
    description:
      "Official kits from the world's greatest clubs. Premier League, La Liga, and International.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[var(--color-bg)] text-[var(--color-white)]">
        <a href="#main" className="skip-to-content">
          Skip to content
        </a>
        <SmoothScroll>
          <Navbar />
          <main id="main" className="flex-1">
            {children}
          </main>
          <Footer />
          <CartDrawer />
        </SmoothScroll>
      </body>
    </html>
  );
}
