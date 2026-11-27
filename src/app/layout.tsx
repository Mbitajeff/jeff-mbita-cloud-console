import type { Metadata } from "next";
import type { ReactNode } from "react";
import { site } from "@/lib/site";
import "@/lib/fonts";
import { themeInitScript } from "@/lib/theme";
import { TopRightWidget } from "@/components/TopRightWidget";
import "./globals.css";

export const metadata: Metadata = {
  title: `${site.name} | ${site.title}`,
  description: site.description,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body>
        <TopRightWidget />
        {children}
      </body>
    </html>
  );
}
