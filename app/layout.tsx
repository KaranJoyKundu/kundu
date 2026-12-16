import type { Metadata } from "next";
import "./globals.css";
import "./redesign.css";
import { Fx } from "@/components/fx";
import { SiteHeader, SiteFooter } from "@/components/site-chrome";

export const metadata: Metadata = {
  metadataBase: new URL("https://kundu.tech"),
  title: {
    default: "Kundu.tech — Engineering, built in public",
    template: "%s — Kundu.tech"
  },
  description: "A home for engineering projects, experiments, practical technology and the work behind them.",
  openGraph: {
    title: "Kundu.tech — Engineering, built in public",
    description: "Projects, experiments and practical engineering.",
    url: "https://kundu.tech",
    siteName: "Kundu.tech",
    type: "website"
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <Fx />
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
