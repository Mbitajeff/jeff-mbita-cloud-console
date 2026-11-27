/**
 * Line icons as SVG path data, drawn on a 24x24 grid with a 1.8 to 2px stroke.
 * One shared set keeps every diagram, card and menu visually consistent.
 */
export const icons = {
  user: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21a8 8 0 0 1 16 0",
  cdn: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM3 12h18M12 3c2.5 2.5 3.5 5.5 3.5 9s-1 6.5-3.5 9c-2.5-2.5-3.5-5.5-3.5-9S9.5 5.5 12 3z",
  api: "M4 8h16M4 16h16M8 4v16M16 4v16",
  fn: "M7 20l6-16M13 12l4 8M5 4h4",
  db: "M12 3c4.4 0 8 1.3 8 3v12c0 1.7-3.6 3-8 3s-8-1.3-8-3V6c0-1.7 3.6-3 8-3zM4 6c0 1.7 3.6 3 8 3s8-1.3 8-3M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3",
  bell: "M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 20a2 2 0 0 0 4 0",
  bucket: "M4 6h16l-2 14H6zM4 6c0-1.7 3.6-3 8-3s8 1.3 8 3",
  git: "M6 3v12M18 9a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM6 21a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM18 9c0 6-12 3-12 9",
  scan: "M3 7V4h3M21 7V4h-3M3 17v3h3M21 17v3h-3M7 12h10",
  doc: "M6 3h8l4 4v14H6zM14 3v4h4M9 13h6M9 17h6",
  shield: "M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z",
  log: "M4 6h16M4 10h16M4 14h10M4 18h7",
  key: "M15 7a4 4 0 1 0-3.5 6L5 19.5V21h3v-2h2v-2h2l1-1A4 4 0 0 0 15 7z",
  budget: "M12 3v18M17 7H9.5a3 3 0 0 0 0 6h5a3 3 0 0 1 0 6H6",
  agent: "M5 9h14v10H5zM12 5v4M8 13h.01M16 13h.01M9 17h6",
  tool: "M14 6l4 4-8 8H6v-4zM13 7l4 4",
  chart: "M4 20V10M10 20V4M16 20v-8M22 20H2",
  build: "M4 7l8-4 8 4-8 4zM4 7v10l8 4 8-4V7",
  lb: "M12 4v6M5 20v-4h14v4M12 10l-7 6M12 10l7 6",
} as const;

export type IconName = keyof typeof icons;
