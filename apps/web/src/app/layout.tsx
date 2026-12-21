import { Analytics } from "@vercel/analytics/next";
import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { ViewProvider } from "@/context/view-context";
import { SmoothScrollProvider } from "@/components/shared/smooth-scroll";
import { VisitorTracker } from "@/components/shared/visitor-tracker";

const serifFont = Cormorant_Garamond({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const sansFont = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Samritha S — Interactive Personal Archive & Portfolio",
  description: "A dual-persona interactive space: unscripted personal stories and engineered technical portfolio.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${serifFont.variable} ${sansFont.variable} font-sans antialiased`}
        suppressHydrationWarning
      >
        <SmoothScrollProvider>
          <ViewProvider>{children}</ViewProvider>
        </SmoothScrollProvider>
        <Analytics />
        <VisitorTracker />
      </body>
    </html>
  );
}
