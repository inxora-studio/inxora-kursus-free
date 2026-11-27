import { ScrollMotion } from "@/components/layout/scroll-motion";
import type { ReactNode } from "react";
import { siteMetadata } from "@/lib/metadata";
import { siteConfig } from "@/config/site";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import "./globals.css";
import "./fieldbook.css";
export const metadata = siteMetadata;
export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang={siteConfig.locale}>
      <body>
        <a className="skip" href="#utama">
          Langsung ke konten
        </a>
        <Header />
        {children}
        <ScrollMotion />
        <Footer />
      </body>
    </html>
  );
}
