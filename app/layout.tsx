import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";

import "./globals.css";

import { TranslateSafetyPatch } from "@/components/TranslateSafetyPatch";
import { ThemeProvider } from "@/components/ThemeProvider";
import GlobalParticlesProvider from "@/components/background/ParticlesProvider";
import GlobalParticles from "@/components/background/GlobalParticles";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Aliep Putro Octavian | Portfolio",
  description: "Personal Portfolio",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable}`}
      >
        <TranslateSafetyPatch />

        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
        >
          <GlobalParticlesProvider>
            <GlobalParticles />

            <div className="relative z-10 min-h-screen">
              {children}
            </div>
          </GlobalParticlesProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}