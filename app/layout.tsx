import type { Metadata } from "next";
import { Geist } from "next/font/google";

import { AppShell } from "@/components/layout/app-shell";
import { Providers } from "@/components/providers";
import "./globals.css";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans"
});

export const metadata: Metadata = {
  title: "Indian Stock Fundamental Analyser + Personal Fund Manager",
  description:
    "Compliance-aware personal finance dashboard for Indian long-term investors.",
  applicationName: "Indian Stock Fundamental Analyser + Personal Fund Manager"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={geist.variable}>
        <Providers>
          <AppShell>{children}</AppShell>
        </Providers>
      </body>
    </html>
  );
}