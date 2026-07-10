import type { Metadata } from "next";
import "./globals.css";
import SessionProvider from "@/components/SessionProvider";
import RevealProvider from "@/components/RevealProvider";

export const metadata: Metadata = {
  title: "Axis Training Studio | Acıbadem",
  description: "Axis Training Studio Acıbadem — Kişisel antrenman, fonksiyonel fitness ve daha fazlası.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr" className="h-full">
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
