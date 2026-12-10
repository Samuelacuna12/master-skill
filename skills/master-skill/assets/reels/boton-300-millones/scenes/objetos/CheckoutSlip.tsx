import type { CSSProperties } from "react";
import { CE, cardShadow } from "../CeKit";

const SLIP_INK = "#372518";
const SLIP_LINE = "#b69177";
const SLIP_BRIGHT = "#fff3df";
const TEETH = "polygon(0 0, 100% 0, 100% 91%, 96% 100%, 92% 91%, 88% 100%, 84% 91%, 80% 100%, 76% 91%, 72% 100%, 68% 91%, 64% 100%, 60% 91%, 56% 100%, 52% 91%, 48% 100%, 44% 91%, 40% 100%, 36% 91%, 32% 100%, 28% 91%, 24% 100%, 20% 91%, 16% 100%, 12% 91%, 8% 100%, 4% 91%, 0 100%)";

export function CheckoutSlip({
  contents, pressing, sweep, style,
}: { contents: number; pressing: number; sweep: number; style: CSSProperties }) {
  return (
    <div style={{
      position: "absolute", left: -103, top: 611, width: 1286, height: 790,
      transformStyle: "preserve-3d", ...style,
    }}>
      <div style={{
        position: "absolute", inset: "16px 0 0", borderRadius: "40px 40px 14px 14px",
        background: `linear-gradient(150deg, #744b30, #bb8256 5%, ${CE.card} 26%, #6f4c3a 83%, #d69b72)`,
        border: "3px solid #f2b47d", boxShadow: cardShadow,
      }} />
      <div style={{
        position: "absolute", inset: "0 15px 91px", borderRadius: "35px 35px 0 0", clipPath: TEETH,
        background: `repeating-linear-gradient(0deg, #533c2110 0 1px, transparent 1px 5px), linear-gradient(161deg, ${SLIP_BRIGHT}, ${CE.paper} 66%, #d4a780)`,
        transform: `perspective(850px) rotateX(${pressing * 5}deg) translateZ(1px)`, transformOrigin: "bottom center",
      }}>
        <div style={{
          position: "absolute", top: 68, left: 251, right: 184, paddingBottom: 27,
          borderBottom: `2px dashed ${SLIP_LINE}`, color: SLIP_INK,
          display: "flex", alignItems: "center", justifyContent: "space-between",
        }}>
          <span style={{
            fontFamily: "Inter, system-ui, sans-serif", fontSize: 67, fontWeight: 900,
            letterSpacing: "-.058em", opacity: contents, transform: `translateY(${26 * (1 - contents)}px)`,
          }}>Carrito</span>
          <svg aria-hidden width="70" height="64" viewBox="0 0 70 64" fill="none">
            <path d="M5 7h10l11 40h32l8-31H18m12 13h25m-22 33h1m17 0h1"
              stroke={SLIP_INK} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <div style={{
          position: "absolute", top: 205, left: 156, height: 235, width: 906, borderRadius: 25,
          border: `3px solid ${SLIP_LINE}`, background: "#fdf5e8", overflow: "hidden",
          boxShadow: "inset 0 8px 23px #71503920",
        }}>
          <div style={{
            position: "absolute", top: 0, left: -420 + sweep * 1030, width: 470, height: "100%",
            background: "linear-gradient(109deg, transparent 18%, #ffe0c0aa 55%, transparent 91%)",
          }} />
          {[64, 118, 171].map((y, index) => (
            <div key={y} style={{
              position: "absolute", top: y, left: 37 + index * 12, width: 735 - index * 126, height: 3,
              background: SLIP_LINE, opacity: .28 + .41 * contents, transformOrigin: "left center",
              transform: `scaleX(${.35 + contents * .65})`,
            }} />
          ))}
        </div>
      </div>
      <div aria-hidden style={{
        position: "absolute", left: 174, right: 155, bottom: 37, height: 8, borderRadius: 7,
        background: CE.orange, boxShadow: `0 0 18px ${CE.orange}`, opacity: .55 + sweep * .38,
      }} />
    </div>
  );
}
