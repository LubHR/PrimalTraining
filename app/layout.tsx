import type { Metadata } from "next";
import { Montserrat, Outfit } from "next/font/google";
import "./globals.css";

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-heading",
  weight: ["600", "700", "800", "900"],
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "PrimalTraining | Train Hard. Live Better",
  description: "Premium athletic gym and fitness training facility. Guided by experts, dynamic open gym, results-driven programs, and a supportive tribe. Reserve your spot today!",
};

import { UnfoldTransitionProvider } from "@/components/TransitionContext";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${montserrat.variable} ${outfit.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col bg-white text-black font-sans">
        <UnfoldTransitionProvider>{children}</UnfoldTransitionProvider>
      </body>
    </html>
  );
}

