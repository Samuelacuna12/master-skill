import React from "react";
import { CE, cardShadow } from "../CeKit";
import { ProductBox } from "./CheckoutCart";

const MID_BROWN = "#674B3E";
const CREAM = "#FFF2DE";
const DARK = "#352218";
const SLOT_TOP = 562;
const SHELL = `linear-gradient(148deg, ${CREAM}, #E5C8AD 47%, #AC7A52)`;
const UI_FONT = "Inter, sans-serif";

type CoinProps = {
  id: string;
  turn: number;
  roll: number;
  scale: number;
  style?: React.CSSProperties;
};

const MILLING = Array.from({ length: 28 }, (_, index) => index * 360 / 28);

export function Moneda({ id, turn, roll, scale, style }: CoinProps) {
  const metal = `${id}-metal`;
  const ring = `${id}-ring`;
  return (
    <svg viewBox="0 0 300 300" width="300" height="300" style={{
      overflow: "visible", transformOrigin: "center top",
      transform: `perspective(920px) rotateY(${turn}deg) rotate(${roll}deg) scale(${scale})`,
      filter: "drop-shadow(0 26px 27px rgba(26,10,4,.55))", ...style,
    }}>
      <defs>
        <linearGradient id={metal} x2=".68" y2="1">
          <stop stopColor="#FFD5A4" /><stop offset=".27" stopColor="#E19551" />
          <stop offset=".53" stopColor="#FFC67C" /><stop offset="1" stopColor="#A44817" />
        </linearGradient>
        <linearGradient id={ring} x2=".7" y2="1">
          <stop stopColor="#FFF1D1" /><stop offset=".49" stopColor="#853913" />
          <stop offset="1" stopColor="#FFC875" />
        </linearGradient>
      </defs>
      <circle cx="150" cy="159" r="140" fill="#8B3919" stroke="#E3883B" strokeWidth="6" />
      <circle cx="150" cy="148" r="139" fill={`url(#${metal})`} stroke={`url(#${ring})`} strokeWidth="7" />
      <circle cx="150" cy="148" r="106" fill="none" stroke={`url(#${ring})`} strokeWidth="5" />
      <circle cx="150" cy="148" r="91" fill="none" stroke="#FFF1D1" strokeWidth="2" opacity=".66" />
      {MILLING.map((tick) => <path key={tick} d="M 150 20 V 33" stroke="#98552C" strokeWidth="2.5"
        transform={`rotate(${tick} 150 148)`} />)}
      <path d="M 95 171 L 95 125 L 150 95 L 204 125 V 171 L 150 201 Z M 95 125 L 150 154 L 204 125 M 150 154 V 201"
        fill="none" stroke="#853913" strokeWidth="8" strokeLinejoin="round" style={{ filter: "drop-shadow(0 2px 0 #FFE1A3)" }} />
    </svg>
  );
}

export type PoseAnuncio = {
  scale: number;
  x: number;
  y: number;
  yaw: number;
  glow: number;
  pulse: number;
};

export function Anuncio({ scale, x, y, yaw, glow, pulse }: PoseAnuncio) {
  return (
    <div style={{ position: "absolute", width: 695, height: 734, left: x - 347.5, top: y,
      transform: `perspective(1500px) rotateY(${yaw}deg) scale(${scale})`, transformOrigin: "center center",
      borderRadius: 52, border: `4px solid ${CREAM}`, overflow: "hidden", background: SHELL,
      boxShadow: `inset 0 0 0 8px #E9CEB391, 0 11px 0 #66432C, ${cardShadow}` }}>
      <div style={{ position: "absolute", left: 40, top: 46, width: 614, height: 97, borderRadius: 24,
        display: "flex", alignItems: "center", gap: 22, boxSizing: "border-box", paddingLeft: 23,
        background: "#F3E5D5", boxShadow: "0 3px 10px #60351E22, inset 0 0 0 2px #E2C5AC" }}>
        <svg width="52" height="52" viewBox="0 0 52 52" aria-hidden="true">
          <rect width="52" height="52" rx="13" fill={DARK} />
          <path d="M 10 12 H 42 V 40 H 10 Z M 16 31 L 23 24 L 29 30 L 35 21 L 39 27" fill="none"
            stroke={CE.paper} strokeWidth="3" strokeLinejoin="round" />
        </svg>
        <span style={{ fontFamily: UI_FONT, fontSize: 48, lineHeight: 1, color: DARK, fontWeight: 760, letterSpacing: "-.045em" }}>Anuncio</span>
        <div style={{ position: "absolute", right: 28, display: "flex", gap: 8 }}>
          {[0, 1, 2].map((dot) => <i key={dot} style={{ width: 7, height: 7, borderRadius: 7, background: MID_BROWN }} />)}
        </div>
      </div>
      <div style={{ position: "absolute", left: 40, top: 159, width: 614, height: 356, borderRadius: 24,
        display: "grid", placeItems: "center", background: "radial-gradient(ellipse at 58% 45%, #D99E66, #AF7A52 56%, #734735)",
        boxShadow: "inset 0 0 0 2px #FFF0D68C, inset 0 -10px 18px #55302231", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, transform: `translateX(${(pulse - .5) * 760}px) skewX(-24deg)`,
          background: "linear-gradient(90deg, transparent 20%, #FFE2B838 53%, transparent 83%)" }} />
        <div style={{ position: "absolute", width: 338, height: 38, top: 293, borderRadius: "50%",
          background: "#50271599", filter: "blur(14px)" }} />
        <ProductBox style={{ width: 365, height: 309,
          transform: `translateY(${-17 + Math.sin(pulse * Math.PI) * -16}px) rotate(${-4 + pulse * 5}deg)` }} />
      </div>
      <div style={{ position: "absolute", top: SLOT_TOP, left: 78, right: 78, height: 31, borderRadius: 12,
        background: "linear-gradient(180deg,#221411,#543323 72%,#7B4D31)",
        border: "2px solid #4C2918", boxShadow: `0 6px 0 #FFDDAD81, 0 0 ${40 * glow}px #FF7A1A` }}>
        <div style={{ position: "absolute", height: 3, bottom: 3, left: 17, right: 17,
          opacity: glow, background: "linear-gradient(90deg, transparent, #FFF0C4, transparent)" }} />
      </div>
      <div style={{ position: "absolute", left: 130, top: 636, width: 368, display: "grid", gap: 13 }}>
        <div style={{ height: 11, width: "100%", background: "#825B45A5", borderRadius: 10 }} />
        <div style={{ height: 8, width: "62%", background: "#825B455F", borderRadius: 10 }} />
      </div>
    </div>
  );
}
