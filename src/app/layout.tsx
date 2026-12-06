import { ViewTransition } from "react";
import type { Metadata } from "next";
import { Figtree } from "next/font/google";
import "./globals.css";
import { MotionProviders } from "@/components/motion/MotionProviders";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppFab } from "@/components/layout/WhatsAppFab";

const figtree = Figtree({
  variable: "--font-figtree",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Bunna House — Café de spécialité & Boulangerie à Djibouti",
    template: "%s · Bunna House",
  },
  description:
    "Café de spécialité éthiopien torréfié à Djibouti et boulangerie d'inspiration française. Six maisons, une même passion depuis 2013.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr" className={figtree.variable}>
      <body className="min-h-screen bg-white text-ink">
        <MotionProviders>
          <Header />
          <ViewTransition default="page">
            <main>{children}</main>
          </ViewTransition>
          <Footer />
          <WhatsAppFab />
        </MotionProviders>
      </body>
    </html>
  );
}
