import { ImageResponse } from "next/og";
import { cloudCertificationCount } from "@/data/certifications";
import { site } from "@/lib/site";

/** The preview card shown when the site is shared on LinkedIn, Slack or X. */
export const alt = `${site.name}, ${site.title}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "radial-gradient(120% 90% at 50% 0%, #1a2a40 0%, #0f141a 60%)",
          color: "#f2f3f3",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <svg width="56" height="56" viewBox="0 0 24 24">
            <path d="M12 2l8.7 5v10L12 22l-8.7-5V7z" fill="#FF9900" />
            <path d="M8.5 9.5h7M8.5 12h7M8.5 14.5h4.5" stroke="#232F3E" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
          <div style={{ display: "flex", gap: 10, fontSize: 30, fontWeight: 700 }}>
            <span style={{ color: "#FF9900" }}>Jeff&apos;s</span>
            <span>Cloud Console</span>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ fontSize: 84, fontWeight: 800, letterSpacing: -2 }}>{site.name}</div>
          <div style={{ fontSize: 38, color: "#d5dbdb" }}>{`${site.title} · ${site.currentRole}`}</div>
          <div style={{ fontSize: 32, color: "#ffb84d" }}>{site.tagline}</div>
        </div>
        <div style={{ display: "flex", gap: 28, fontSize: 26, color: "#a9b2bc" }}>
          <span>AWS Solutions Architect - Professional</span>
          <span>·</span>
          <span>{cloudCertificationCount} cloud certifications</span>
          <span>·</span>
          <span>{site.location}</span>
        </div>
      </div>
    ),
    size,
  );
}
