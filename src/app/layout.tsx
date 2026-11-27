import type { Metadata } from "next";
import type { ReactNode } from "react";
import { site } from "@/lib/site";
import "@/lib/fonts";
import { themeInitScript } from "@/lib/theme";
import { AchievementToast } from "@/components/AchievementToast";
import { TopRightWidget } from "@/components/TopRightWidget";
import { VisitBeacon } from "@/components/VisitBeacon";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: `${site.name} | ${site.title}`,
  description: site.description,
  authors: [{ name: site.name, url: site.links.linkedin }],
  openGraph: {
    type: "website",
    siteName: site.name,
    title: `${site.name} | ${site.title}`,
    description: site.description,
    locale: "en_KE",
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <TopRightWidget />
        {children}
        <AchievementToast />
        <VisitBeacon />
      </body>
    </html>
  );
}
