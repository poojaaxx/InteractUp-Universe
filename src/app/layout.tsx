import { AccountBridge } from "@/features/account/bridge";
import { siteOrigin } from "@/lib/security/site-origin";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import localFont from "next/font/local";
import { ExperienceProvider } from "@/components/navigation/experience-provider";
import { SiteHeader } from "@/components/navigation/site-header";
import "./globals.css";
import "./homepage.css";

const manrope = localFont({ src: "../assets/fonts/manrope-latin.woff2", variable: "--font-manrope", weight: "400 700", display: "swap", fallback: ["Arial"] });
const sourceSans = localFont({ src: "../assets/fonts/source-sans-3-latin.woff2", variable: "--font-source-sans", weight: "400 700", display: "swap", fallback: ["Arial"] });

export const metadata: Metadata = {
  metadataBase: new URL(siteOrigin()),
  title: "InteractUp Universe — Your potential. Beyond limits.",
  description: "Individual ambitions. Connected possibilities. Discover the InteractUp Universe redesign experience.",
  robots: { index: false, follow: false },
  openGraph: { title: "InteractUp Universe", description: "An independent competition redesign. Discover possibilities, find a direction and keep your growth connected.", type: "website", siteName: "InteractUp Universe — independent redesign" },
  twitter: { card: "summary_large_image", title: "InteractUp Universe — independent redesign" },
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" className={`${manrope.variable} ${sourceSans.variable}`}>
      <body>
        <a
          className="skip-link"
          href="#main-content"
        >
          Skip to main content
        </a>
        <ExperienceProvider>
          <AccountBridge configured={!!process.env.NEXT_PUBLIC_SUPABASE_URL && !!process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY} />
          <SiteHeader />
          {children}
        </ExperienceProvider>
      </body>
    </html>
  );
}
