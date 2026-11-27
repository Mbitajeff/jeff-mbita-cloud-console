import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Jeff Mbita | Cloud Solutions Architect",
  description:
    "Cloud Solutions Architect and Data Analyst in Nairobi. From control systems to cloud systems.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
