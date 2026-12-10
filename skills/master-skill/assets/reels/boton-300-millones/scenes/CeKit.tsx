// Shared look of the reels, taken from the reference reel (Hotspot 10X,
// assets/refs/estilo-hotspot/): near-black warm ground, one orange glow behind the stage, orange as the only accent,
// heavy italic numbers with a white-to-grey fill, real interfaces as light or dark cards with soft shadows.
// Read-only for builders: import from here, never edit it. Put everything else in your own <Component>*.tsx files.
import React from "react";

export const CE = {
  orange: "#FF7A1A", // the accent: the money that stays (ganancia), the caption marker, the glow
  orangeDeep: "#C2410C",
  orangeSoft: "rgba(255,122,26,0.22)",
  loss: "#F0443A", // the one colour of the invisible: money lost to a rejection. Only for loss.
  lossSoft: "rgba(240,68,58,0.22)",
  green: "#3DDC84", // only for a real interface's own green (a panel going "verde", WhatsApp)
  ink: "#FFFFFF",
  dim: "#8F857C",
  card: "#17130F",
  cardHi: "#211B16",
  hairline: "#2C241D",
  paper: "#F4EFE6", // receipts, guías, paper
  kraft: "#C89B6A", // cardboard boxes
  kraftDark: "#9C7246",
  bg: "#0C0A09",
};

/** Colombian pesos as written in Colombia: $100.000 */
export const cop = (n: number) => (n < 0 ? "−" : "") + "$" + Math.round(Math.abs(n)).toLocaleString("de-DE");

/** The big heavy italic number of the reference reel ("6 meses", "0/5"): white to warm grey, slight lean. */
export const bigNum = (size: number, color?: string): React.CSSProperties => ({
  fontFamily: "Inter, sans-serif",
  fontWeight: 700,
  fontStyle: "italic",
  fontSize: size,
  letterSpacing: -size * 0.04,
  lineHeight: 1,
  ...(color
    ? { color }
    : { background: "linear-gradient(180deg,#FFFFFF 0%,#E9E2DA 55%,#9C928A 100%)", WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent" }),
  fontVariantNumeric: "tabular-nums",
});

/** The warm glow behind the stage, as in the reference. Draw it first in every scene. `k` 0..1 strength, `y` centre. */
export const CeGlow: React.FC<{ k?: number; y?: number; color?: string }> = ({ k = 1, y = 980, color = "255,122,26" }) => (
  <div
    style={{
      position: "absolute",
      inset: 0,
      background: `radial-gradient(ellipse 720px 620px at 540px ${y}px, rgba(${color},${(0.16 * k).toFixed(3)}) 0%, rgba(${color},${(0.06 * k).toFixed(3)}) 45%, rgba(${color},0) 75%)`,
    }}
  />
);

/** Soft card shadow used by every interface card in the reference. */
export const cardShadow = "0 30px 80px rgba(0,0,0,0.55), 0 0 0 1px rgba(255,255,255,0.06)";
