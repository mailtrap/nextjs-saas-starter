import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { SiteHeader } from "@/components/site-header";
import { getAppUrl } from "@/lib/utils";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], display: "swap" });

const description = "Blank-slate Next.js SaaS scaffolding with Mailtrap email layer";

export const metadata: Metadata = {
  metadataBase: new URL(getAppUrl()),
  title: {
    default: "Mailtrap SaaS Starter",
    template: "%s · Mailtrap SaaS Starter",
  },
  description,
  openGraph: {
    type: "website",
    siteName: "Mailtrap SaaS Starter",
    title: "Mailtrap SaaS Starter",
    description,
  },
  twitter: {
    card: "summary",
    title: "Mailtrap SaaS Starter",
    description,
  },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

/** Root HTML shell with site header and global styles. */
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <a
          href="#main"
          className="sr-only rounded-md bg-background px-4 py-2 text-sm font-medium focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:ring-2 focus:ring-primary"
        >
          Skip to content
        </a>
        <SiteHeader />
        <main id="main" tabIndex={-1} className="focus:outline-none">
          {children}
        </main>
      </body>
    </html>
  );
}
