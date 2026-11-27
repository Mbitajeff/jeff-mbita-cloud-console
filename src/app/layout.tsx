import type { Metadata } from "next";
import type { ReactNode } from "react";
import { site } from "@/lib/site";
import "@/lib/fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: `${site.name} | ${site.title}`,
  description: site.description,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" data-theme="dark">
      <body>{children}</body>
    </html>
  );
}
