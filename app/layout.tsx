import type { Metadata } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
import "./globals.css";
import SessionProvider from "@/components/SessionProvider";
import RevealProvider from "@/components/RevealProvider";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Axis Training Studio | Acıbadem",
  description: "Axis Training Studio Acıbadem — Kişisel antrenman, fonksiyonel fitness ve daha fazlası.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr" className={`h-full ${spaceGrotesk.variable} ${inter.variable}`}>
      <body className="min-h-full flex flex-col">
        <SessionProvider>
          <RevealProvider>
            {children}
          </RevealProvider>
        </SessionProvider>
      </body>
    </html>
  );
}
